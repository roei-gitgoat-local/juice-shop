import { type Request, type Response, type NextFunction } from 'express'
import { PreviewService } from '../lib/previewService'

const previewService = new PreviewService()

export function productPreview () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const imageUrl = req.query.url as string
      if (!imageUrl) {
        res.status(400).json({ error: 'Missing url parameter' })
        return
      }
      // Pass user-supplied URL to the preview service
      const preview = await previewService.fetchPreview(imageUrl)
      res.json({ status: 'success', data: preview })
    } catch (error) {
      next(error)
    }
  }
}
