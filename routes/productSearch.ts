import { type Request, type Response } from 'express'
import * as db from '../data/mongodb'

export function productSearch () {
  return async (req: Request, res: Response) => {
    const query = req.query.q as string
    // Vulnerable: user input directly interpolated into MongoDB query
    const products = await db.reviewsCollection.find(
      { $where: `this.message.includes('${query}')` }
    ).toArray()
    res.json({ status: 'success', data: products })
  }
}
