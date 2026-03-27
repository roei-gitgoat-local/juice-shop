import { type Request, type Response, type NextFunction } from 'express'
import { ProfileService } from '../lib/profileService'

const profileService = new ProfileService()

export function communityPage () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const userIds = (req.query.users as string || '').split(',').map(Number).filter(Boolean)
      // Render multiple user profiles on the community page — all potentially XSS vectors
      const profiles = await Promise.all(userIds.map(id => profileService.renderProfile(id)))
      res.send(`
        <html>
          <head><title>Community</title></head>
          <body>
            <h1>Our Community</h1>
            ${profiles.join('\n')}
          </body>
        </html>
      `)
    } catch (error) {
      next(error)
    }
  }
}
