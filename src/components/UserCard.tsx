import React from 'react'
import type { User } from '../types/User'

// Props for the UserCard component: a single user object
type Props = {
  user: User
}

/**
 * UserCard - presentational component that displays basic user info.
 * This is intentionally simple and well-commented for demo purposes.
 *
 * Tailwind notes in JSX below explain what key utility classes do.
 */
export default function UserCard({ user }: Props) {
  return (
    // Outer card container for dark theme: use dark-gray background, subtle border,
    // rounded corners, and a shadow. Hover slightly increases the shadow.
    // Tailwind classes:
    // - bg-gray-800: card background (dark gray)
    // - border border-gray-700: subtle border to separate from page background
    // - rounded-lg: rounded corners
    // - shadow-md: base card shadow
    // - p-4: padding inside the card
    <article className="bg-gray-800 border border-gray-700 rounded-lg shadow-md p-4 hover:shadow-lg transition-shadow">
      {/* Name - prominent */}
      <h3 className="text-lg font-semibold text-white mb-1">{user.name}</h3>

      {/* Username and email - smaller, muted text */}
      <p className="text-sm text-gray-300">@{user.username} • {user.email}</p>

      {/* Optional extra info */}
      <div className="mt-3 text-sm text-gray-200 space-y-1">
        {user.phone && <div>Phone: <span className="font-mono text-gray-100">{user.phone}</span></div>}
        {user.website && (
          <div>
            Website: <a className="text-indigo-300 hover:underline" href={`http://${user.website}`} target="_blank" rel="noreferrer">{user.website}</a>
          </div>
        )}
        {user.company?.name && <div>Company: {user.company.name}</div>}
      </div>
    </article>
  )
}
