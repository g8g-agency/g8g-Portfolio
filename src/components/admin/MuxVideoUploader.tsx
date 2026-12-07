'use client'

import React, { useState, useRef, useEffect, useCallback } from 'react'
import { useRouter } from 'next/navigation'
import { useDocumentInfo, useFormFields } from '@payloadcms/ui'
import { createUpload, type UpChunk } from '@mux/upchunk'
import { VideoPlayer } from '@/components/video/VideoPlayer'

const ALLOWED_TYPES = new Set([
  'video/mp4',
  'video/quicktime',
  'video/webm',
  'video/x-matroska',
])
const MAX_FILE_SIZE = 5 * 1024 * 1024 * 1024 // 5 GB

type VideoLifecycleStatus = 'draft' | 'uploading' | 'processing' | 'ready' | 'errored'

export const MuxVideoUploader: React.FC = () => {
  const router = useRouter()
  const { id: documentId } = useDocumentInfo()
  const titleField = useFormFields(([fields]) => fields.title)
  const descriptionField = useFormFields(([fields]) => fields.description)
  const altField = useFormFields(([fields]) => fields.alt)
  const statusField = useFormFields(([fields]) => fields.status)
  const playbackIdField = useFormFields(([fields]) => fields.muxPlaybackId)
  const thumbnailUrlField = useFormFields(([fields]) => fields.thumbnailUrl)
  const errorMessageField = useFormFields(([fields]) => fields.errorMessage)

  const [selectedFile, setSelectedFile] = useState<File | null>(null)
  const [localStatus, setLocalStatus] = useState<VideoLifecycleStatus | null>(null)
  const [progress, setProgress] = useState<number>(0)
  const [isPaused, setIsPaused] = useState<boolean>(false)
  const [isSubmitting, setIsSubmitting] = useState<boolean>(false)
  const [uiError, setUiError] = useState<string | null>(null)
  const [livePlaybackId, setLivePlaybackId] = useState<string | null>(null)
  const [liveThumbnailUrl, setLiveThumbnailUrl] = useState<string | null>(null)

  const upchunkRef = useRef<UpChunk | null>(null)
  const fileInputRef = useRef<HTMLInputElement | null>(null)

  const effectiveStatus = (localStatus ||
    (statusField?.value as VideoLifecycleStatus) ||
    'draft') as VideoLifecycleStatus
  const effectivePlaybackId =
    livePlaybackId || (playbackIdField?.value as string | undefined) || undefined
  const effectiveThumbnail =
    liveThumbnailUrl || (thumbnailUrlField?.value as string | undefined) || undefined
  const effectiveError =
    uiError || (errorMessageField?.value as string | undefined) || null

  const titleValue = typeof titleField?.value === 'string' ? titleField.value.trim() : ''
  const descriptionValue =
    typeof descriptionField?.value === 'string' ? descriptionField.value : undefined
  const altValue = typeof altField?.value === 'string' ? altField.value : undefined

  // Poll Payload while Mux is processing so the admin UI updates automatically on webhook completion.
  useEffect(() => {
    if (!documentId || effectiveStatus !== 'processing') return

    const timer = setInterval(async () => {
      try {
        const res = await fetch(`/api/videos/${documentId}`, {
          credentials: 'include',
          cache: 'no-store',
        })
        if (!res.ok) return
        const doc = (await res.json()) as {
          status?: VideoLifecycleStatus
          muxPlaybackId?: string
          thumbnailUrl?: string
          errorMessage?: string
        }
        if (doc.status === 'ready') {
          setLocalStatus('ready')
          if (doc.muxPlaybackId) setLivePlaybackId(doc.muxPlaybackId)
          if (doc.thumbnailUrl) setLiveThumbnailUrl(doc.thumbnailUrl)
          router.refresh()
        } else if (doc.status === 'errored') {
          setLocalStatus('errored')
          setUiError(doc.errorMessage || 'Mux processing failed.')
          router.refresh()
        }
      } catch {
        // Ignore transient polling errors
      }
    }, 4000)

    return () => clearInterval(timer)
  }, [documentId, effectiveStatus, router])

  const handleFileChange = (e: React.ChangeEvent<HTMLInputElement>) => {
    setUiError(null)
    const file = e.target.files?.[0] || null
    if (!file) {
      setSelectedFile(null)
      return
    }

    if (!ALLOWED_TYPES.has(file.type)) {
      setUiError('Unsupported video type. Please select MP4, MOV, WebM, or MKV.')
      setSelectedFile(null)
      return
    }

    if (file.size > MAX_FILE_SIZE) {
      setUiError('File exceeds the 5 GB maximum upload limit.')
      setSelectedFile(null)
      return
    }

    setSelectedFile(file)
  }

  const startUpload = useCallback(async () => {
    if (isSubmitting || effectiveStatus === 'uploading') return
    if (!selectedFile) {
      setUiError('Please select a video file first.')
      return
    }
    if (!titleValue) {
      setUiError('Please enter a video Title before uploading.')
      return
    }

    setIsSubmitting(true)
    setUiError(null)
    setProgress(0)
    setIsPaused(false)

    try {
      const response = await fetch('/api/mux/upload-url', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        credentials: 'include',
        body: JSON.stringify({
          ...(documentId ? { videoId: documentId } : {}),
          title: titleValue,
          description: descriptionValue,
          alt: altValue,
          fileName: selectedFile.name,
          fileSize: selectedFile.size,
          mimeType: selectedFile.type,
        }),
      })

      const data = (await response.json()) as {
        videoId?: string | number
        uploadUrl?: string
        error?: string
      }

      if (!response.ok || !data.uploadUrl || !data.videoId) {
        setLocalStatus('errored')
        setUiError(data.error || 'Could not initialize Mux upload URL.')
        setIsSubmitting(false)
        return
      }

      const activeVideoId = data.videoId
      setLocalStatus('uploading')

      const upload = createUpload({
        endpoint: data.uploadUrl,
        file: selectedFile,
        chunkSize: 5120,
      })

      upchunkRef.current = upload

      upload.on('progress', (evt) => {
        const pct = typeof evt.detail === 'number' ? Math.round(evt.detail) : 0
        setProgress(pct)
      })

      upload.on('error', (evt) => {
        setLocalStatus('errored')
        setUiError(evt.detail?.message || 'Direct upload to Mux failed. You can safely retry.')
        setIsSubmitting(false)
      })

      upload.on('success', async () => {
        setProgress(100)
        setLocalStatus('processing')
        setIsSubmitting(false)

        try {
          await fetch('/api/mux/upload-status', {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            credentials: 'include',
            body: JSON.stringify({ videoId: activeVideoId }),
          })
        } catch {
          // Webhook will still finalize status even if client status ping fails
        }

        if (!documentId && activeVideoId) {
          router.replace(`/admin/collections/videos/${activeVideoId}`)
        } else {
          router.refresh()
        }
      })
    } catch {
      setLocalStatus('errored')
      setUiError('Network error while starting video upload.')
      setIsSubmitting(false)
    }
  }, [
    altValue,
    descriptionValue,
    documentId,
    effectiveStatus,
    isSubmitting,
    router,
    selectedFile,
    titleValue,
  ])

  const handlePauseResume = () => {
    if (!upchunkRef.current) return
    if (isPaused) {
      upchunkRef.current.resume()
      setIsPaused(false)
    } else {
      upchunkRef.current.pause()
      setIsPaused(true)
    }
  }

  const handleAbort = () => {
    if (upchunkRef.current) {
      upchunkRef.current.abort()
      upchunkRef.current = null
    }
    setIsSubmitting(false)
    setIsPaused(false)
    setProgress(0)
    setLocalStatus('errored')
    setUiError('Upload cancelled.')
  }

  return (
    <div
      style={{
        border: '1px solid var(--theme-elevation-150)',
        borderRadius: '8px',
        padding: '16px',
        marginBottom: '20px',
        background: 'var(--theme-elevation-50)',
      }}
    >
      <div
        style={{
          display: 'flex',
          alignItems: 'center',
          justifyContent: 'space-between',
          marginBottom: '12px',
        }}
      >
        <strong style={{ fontSize: '14px' }}>Mux Direct Video Upload</strong>
        <span
          style={{
            fontSize: '12px',
            fontWeight: 600,
            textTransform: 'uppercase',
            padding: '2px 8px',
            borderRadius: '999px',
            background:
              effectiveStatus === 'ready'
                ? '#14532d'
                : effectiveStatus === 'errored'
                ? '#7f1d1d'
                : effectiveStatus === 'processing' || effectiveStatus === 'uploading'
                ? '#713f12'
                : 'var(--theme-elevation-200)',
            color: '#fff',
          }}
        >
          {effectiveStatus}
        </span>
      </div>

      {effectiveStatus === 'ready' && effectivePlaybackId && (
        <div style={{ marginBottom: '16px' }}>
          <VideoPlayer
            playbackId={effectivePlaybackId}
            poster={effectiveThumbnail}
            title={titleValue || 'Video Preview'}
            autoPlay={false}
            muted={true}
            showBadge={true}
          />
        </div>
      )}

      {effectiveStatus === 'processing' && (
        <p style={{ fontSize: '13px', marginBottom: '12px', opacity: 0.85 }}>
          Upload complete. Mux is transcoding this video — status will update to{' '}
          <strong>ready</strong> automatically once the signed webhook arrives.
        </p>
      )}

      {effectiveStatus !== 'ready' && effectiveStatus !== 'processing' && (
        <div style={{ display: 'flex', flexDirection: 'column', gap: '10px' }}>
          <input
            ref={fileInputRef}
            type="file"
            accept="video/mp4,video/quicktime,video/webm,video/x-matroska"
            onChange={handleFileChange}
            disabled={isSubmitting || effectiveStatus === 'uploading'}
          />

          {selectedFile && (
            <div style={{ fontSize: '12px', opacity: 0.8 }}>
              Selected: {selectedFile.name} ({(selectedFile.size / (1024 * 1024)).toFixed(1)} MB)
            </div>
          )}

          {effectiveStatus === 'uploading' && (
            <div>
              <div
                style={{
                  width: '100%',
                  height: '8px',
                  borderRadius: '4px',
                  background: 'var(--theme-elevation-200)',
                  overflow: 'hidden',
                  marginBottom: '6px',
                }}
              >
                <div
                  style={{
                    width: `${progress}%`,
                    height: '100%',
                    background: '#FF2E79',
                    transition: 'width 0.2s ease',
                  }}
                />
              </div>
              <div style={{ fontSize: '12px' }}>Uploading directly to Mux: {progress}%</div>
            </div>
          )}

          <div style={{ display: 'flex', gap: '8px', flexWrap: 'wrap' }}>
            <button
              type="button"
              onClick={startUpload}
              disabled={!selectedFile || isSubmitting || effectiveStatus === 'uploading'}
              style={{
                padding: '8px 14px',
                borderRadius: '6px',
                border: 'none',
                background: '#111111',
                color: '#ffffff',
                cursor: !selectedFile || isSubmitting ? 'not-allowed' : 'pointer',
                opacity: !selectedFile || isSubmitting ? 0.5 : 1,
              }}
            >
              {effectiveStatus === 'errored' ? 'Retry Upload' : 'Upload to Mux'}
            </button>

            {effectiveStatus === 'uploading' && (
              <>
                <button
                  type="button"
                  onClick={handlePauseResume}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid var(--theme-elevation-300)',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  {isPaused ? 'Resume' : 'Pause'}
                </button>
                <button
                  type="button"
                  onClick={handleAbort}
                  style={{
                    padding: '8px 12px',
                    borderRadius: '6px',
                    border: '1px solid #ef4444',
                    color: '#ef4444',
                    background: 'transparent',
                    cursor: 'pointer',
                  }}
                >
                  Cancel
                </button>
              </>
            )}
          </div>
        </div>
      )}

      {effectiveError && (
        <div
          role="alert"
          style={{
            marginTop: '10px',
            padding: '8px 12px',
            borderRadius: '6px',
            background: 'rgba(239, 68, 68, 0.12)',
            color: '#ef4444',
            fontSize: '13px',
          }}
        >
          {effectiveError}
        </div>
      )}
    </div>
  )
}
