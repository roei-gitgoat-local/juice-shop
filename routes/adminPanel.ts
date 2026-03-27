import { type Request, type Response, type NextFunction } from 'express'
import { verifyAdmin } from '../lib/adminAuth'

export function adminPanel () {
  return async (req: Request, res: Response, next: NextFunction) => {
    try {
      const token = req.headers.authorization?.replace('Bearer ', '') || ''
      const admin = verifyAdmin(token)
      if (!admin) {
        res.status(403).json({ error: 'Admin access required' })
        return
      }
      // Return sensitive admin data
      const users = await req.app.locals.db?.query('SELECT id, email, role, lastLogin FROM Users')
      res.json({ status: 'success', users })
    } catch (error) {
      next(error)
    }
  }
}
