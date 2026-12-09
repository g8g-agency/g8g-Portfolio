import Mux from '@mux/mux-node'

export class MuxConfigError extends Error {
  constructor(message: string) {
    super(message)
    this.name = 'MuxConfigError'
  }
}

export function isMuxConfigured(): boolean {
  return Boolean(process.env.MUX_TOKEN_ID?.trim() && process.env.MUX_TOKEN_SECRET?.trim())
}

export function getMuxClient(): Mux {
  const tokenId = process.env.MUX_TOKEN_ID?.trim()
  const tokenSecret = process.env.MUX_TOKEN_SECRET?.trim()

  if (!tokenId || !tokenSecret) {
    throw new MuxConfigError('Mux API credentials (MUX_TOKEN_ID and MUX_TOKEN_SECRET) are not configured.')
  }

  return new Mux({
    tokenId,
    tokenSecret,
  })
}

export function getMuxWebhookSecret(): string {
  const webhookSecret = process.env.MUX_WEBHOOK_SECRET?.trim()
  if (!webhookSecret) {
    throw new MuxConfigError('MUX_WEBHOOK_SECRET is not configured.')
  }
  return webhookSecret
}
