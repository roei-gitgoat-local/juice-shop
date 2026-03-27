import * as models from '../models/index'

interface ProfileData {
  bio: string
  displayName: string
}

const profiles = new Map<number, ProfileData>()

export class ProfileService {
  async updateProfile (userId: number, data: ProfileData): Promise<void> {
    // Store raw user input — no sanitization
    profiles.set(userId, data)
  }

  async renderProfile (userId: number): Promise<string> {
    const profile = profiles.get(userId)
    const user = await models.UserModel.findByPk(userId)

    // Vulnerable: user-controlled bio and displayName injected directly into HTML
    return `
      <div class="profile">
        <h1>${profile?.displayName || user?.username || 'Anonymous'}</h1>
        <div class="bio">${profile?.bio || 'No bio yet'}</div>
        <p>Email: ${user?.email}</p>
      </div>
    `
  }
}
