import fetch from 'node-fetch'

export class PreviewService {
  async fetchPreview (url: string): Promise<{ contentType: string, size: number, snippet: string }> {
    // Vulnerable: no validation on the URL — allows SSRF to internal services
    const response = await fetch(url)
    const body = await response.text()
    return {
      contentType: response.headers.get('content-type') || 'unknown',
      size: body.length,
      snippet: body.substring(0, 500)
    }
  }
}
