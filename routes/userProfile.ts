import { type Request, type Response, type NextFunction } from 'express'
import * as security from '../lib/insecurity'
import { ProfileService } from '../lib/profileService'

const profileService = new ProfileService()

export function userProfile () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const loggedInUser = security.authenticatedUsers.get(req.headers?.authorization?.replace('Bearer ', ''))
      if (!loggedInUser?.data?.id) {
        res.status(401).json({ error: 'Unauthorized' })
        return
      }

      if (req.method === 'PUT') {
        // Store user-supplied bio — no sanitization
        const bio = req.body.bio as string
        const displayName = req.body.displayName as string
        await profileService.updateProfile(loggedInUser.data.id, { bio, displayName })
        res.json({ status: 'success' })
      } else {
        // Render profile page with stored data
        const html = await profileService.renderProfile(loggedInUser.data.id)
        res.send(html)
      }
    } catch (error) {
      next(error)
    }
  }
}
