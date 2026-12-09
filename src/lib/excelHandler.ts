import * as XLSX from 'xlsx'
import fs from 'fs'
import path from 'path'
import {
  BUDGET_LABEL_MAP,
  SERVICE_LABEL_MAP,
  type ContactFormData,
} from '@/schemas/contact'

export interface RecordedInquiryRow {
  'Reference ID': string
  'Submission Date (UTC)': string
  'Submission Date (Local)': string
  'Client Name': string
  'Email': string
  'Phone / WhatsApp': string
  'Services Requested': string
  'Currency': string
  'Budget Tier': string
  'Project Context': string
  'Project Notes': string
  'Status': string
}

const COLUMN_WIDTHS = [
  { wch: 22 }, // Reference ID
  { wch: 22 }, // Submission Date (UTC)
  { wch: 24 }, // Submission Date (Local)
  { wch: 24 }, // Client Name
  { wch: 28 }, // Email
  { wch: 22 }, // Phone / WhatsApp
  { wch: 42 }, // Services Requested
  { wch: 10 }, // Currency
  { wch: 24 }, // Budget Tier
  { wch: 20 }, // Project Context
  { wch: 50 }, // Project Notes
  { wch: 16 }, // Status
]

/**
 * Sequential queue to prevent concurrent file access on disk
 */
let fileWriteQueue: Promise<void> = Promise.resolve()

/**
 * Returns the absolute path to the inquiries Excel spreadsheet
 */
export function getExcelFilePath(): string {
  if (process.env.EXCEL_INQUIRIES_PATH) {
    return path.resolve(process.env.EXCEL_INQUIRIES_PATH)
  }
  return path.join(process.cwd(), 'data', 'inquiries.xlsx')
}

/**
 * Returns the absolute path to the backup CSV file
 */
export function getCsvFilePath(): string {
  const excelPath = getExcelFilePath()
  return path.join(path.dirname(excelPath), 'inquiries.csv')
}

/**
 * Converts form data and metadata into a clean, formatted Excel row
 */
export function formatInquiryRow(
  data: ContactFormData,
  referenceId: string,
  timestamp?: string,
): RecordedInquiryRow {
  const dateObj = timestamp ? new Date(timestamp) : new Date()
  const servicesFormatted = data.services
    .map((s) => SERVICE_LABEL_MAP[s] || s)
    .join(', ')

  return {
    'Reference ID': referenceId,
    'Submission Date (UTC)': dateObj.toUTCString(),
    'Submission Date (Local)': dateObj.toLocaleString('en-US', {
      dateStyle: 'medium',
      timeStyle: 'medium',
    }),
    'Client Name': data.fullName || '',
    'Email': data.email || '',
    'Phone / WhatsApp': data.phone || '',
    'Services Requested': servicesFormatted,
    'Currency': data.currency || 'INR',
    'Budget Tier': BUDGET_LABEL_MAP[data.budget || 'not-decided'] || data.budget || 'Not decided yet',
    'Project Context': data.projectContext || 'Direct Inquiry',
    'Project Notes': data.projectOverview || '',
    'Status': 'NEW / UNREAD',
  }
}

/**
 * Dispatches inquiry data to Google Sheets / Office 365 Webhook if configured
 */
export async function dispatchWebhookSync(
  row: RecordedInquiryRow,
  rawPayload: ContactFormData,
): Promise<{ dispatched: boolean; note?: string }> {
  const webhookUrl =
    process.env.GOOGLE_SHEETS_WEBHOOK_URL ||
    process.env.EXCEL_WEBHOOK_URL ||
    process.env.ZAPIER_INQUIRY_WEBHOOK_URL ||
    process.env.MAKE_INQUIRY_WEBHOOK_URL

  if (!webhookUrl) {
    return { dispatched: false, note: 'No webhook URL configured in environment variables.' }
  }

  try {
    const res = await fetch(webhookUrl, {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({
        ...row,
        raw: rawPayload,
      }),
      redirect: 'follow',
    })

    // If redirected to Google sign-in page, warn user about deployment permissions
    if (res.url && res.url.includes('accounts.google.com')) {
      console.warn(
        '[G8G Webhook] Google Sheets Web App redirected to Google Sign-In. In Google Apps Script, ensure "Who has access" is set to "Anyone" (not "Only myself").',
      )
      return {
        dispatched: false,
        note: 'Google Apps Script requires "Who has access" set to "Anyone".',
      }
    }

    if (!res.ok && res.status !== 302) {
      console.warn(`[Excel Webhook] Endpoint returned status ${res.status}`)
      return { dispatched: false, note: `HTTP ${res.status}` }
    }

    console.info('[G8G AUTOMATION] Successfully synced inquiry to Google Sheets Webhook!')
    return { dispatched: true }
  } catch (err) {
    console.error('[Excel Webhook Error]', err)
    return { dispatched: false, note: String(err) }
  }
}

/**
 * Automates recording inquiry into the Excel spreadsheet (and CSV backup) on disk
 */
export async function recordInquiryToExcel(
  data: ContactFormData,
  referenceId: string,
  timestamp?: string,
): Promise<{ success: boolean; filePath: string; totalRecords: number; error?: string }> {
  const row = formatInquiryRow(data, referenceId, timestamp)
  const excelPath = getExcelFilePath()
  const csvPath = getCsvFilePath()

  // Run asynchronously through the sequential write queue
  return new Promise((resolve) => {
    fileWriteQueue = fileWriteQueue
      .then(async () => {
        try {
          const dir = path.dirname(excelPath)
          if (!fs.existsSync(dir)) {
            fs.mkdirSync(dir, { recursive: true })
          }

          let existingRows: RecordedInquiryRow[] = []

          if (fs.existsSync(excelPath)) {
            try {
              const fileBuffer = fs.readFileSync(excelPath)
              const existingWb = XLSX.read(fileBuffer, { type: 'buffer' })
              const sheetName = existingWb.SheetNames[0] || 'Inquiries'
              const existingWs = existingWb.Sheets[sheetName]
              if (existingWs) {
                existingRows = XLSX.utils.sheet_to_json<RecordedInquiryRow>(existingWs)
              }
            } catch (readErr) {
              console.warn('[ExcelHandler] Could not parse existing workbook, initializing fresh:', readErr)
            }
          }

          // Append new inquiry row
          const updatedRows = [...existingRows, row]

          // Build workbook with formatted columns
          const wb = XLSX.utils.book_new()
          const ws = XLSX.utils.json_to_sheet(updatedRows)
          ws['!cols'] = COLUMN_WIDTHS

          XLSX.utils.book_append_sheet(wb, ws, 'Inquiries')
          const outputBuffer = XLSX.write(wb, { bookType: 'xlsx', type: 'buffer' })
          fs.writeFileSync(excelPath, outputBuffer)

          // Parallel CSV export for portable viewing / terminal inspection
          try {
            const csvContent = XLSX.utils.sheet_to_csv(ws)
            fs.writeFileSync(csvPath, csvContent, 'utf-8')
          } catch (csvErr) {
            console.warn('[ExcelHandler] CSV backup write non-fatal warning:', csvErr)
          }

          // Trigger optional Google Sheets / Webhook in the background
          dispatchWebhookSync(row, data).catch((e) =>
            console.warn('[Excel Webhook Non-fatal Error]:', e),
          )

          console.info(
            `[G8G AUTOMATION] Successfully updated Excel spreadsheet (${updatedRows.length} total inquiries) -> ${excelPath}`,
          )

          resolve({
            success: true,
            filePath: excelPath,
            totalRecords: updatedRows.length,
          })
        } catch (err: unknown) {
          const errorMessage = err instanceof Error ? err.message : String(err)
          console.error('[G8G AUTOMATION ERROR] Failed to update Excel spreadsheet:', errorMessage)
          resolve({
            success: false,
            filePath: excelPath,
            totalRecords: 0,
            error: errorMessage,
          })
        }
      })
      .catch((queueErr) => {
        console.error('[ExcelHandler Queue Error]', queueErr)
        resolve({
          success: false,
          filePath: excelPath,
          totalRecords: 0,
          error: String(queueErr),
        })
      })
  })
}
