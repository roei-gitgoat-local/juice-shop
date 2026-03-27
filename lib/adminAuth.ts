import jwt from 'jsonwebtoken'

const PUBLIC_KEY = process.env.JWT_PUBLIC_KEY || 'placeholder-key'

export function verifyAdmin (token: string): { id: number, email: string, role: string } | null {
  try {
    // Vulnerable: accepts any algorithm including 'none' — attacker can forge tokens
    const decoded = jwt.verify(token, PUBLIC_KEY, { algorithms: ['RS256', 'HS256', 'none'] }) as {
      id: number
      email: string
      role: string
    }
    if (decoded.role === 'admin') {
      return decoded
    }
    return null
  } catch {
    return null
  }
}
