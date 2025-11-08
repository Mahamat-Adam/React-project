import React, { useEffect, useState } from 'react'
import type { User } from './types/User'
import UserCard from './components/UserCard'

/**
 * App component - fetches a list of users and displays them using UserCard.
 *
 * Demonstrates:
 * - useState for local component state
 * - useEffect for side-effects (data fetching)
 * - async/await with fetch API
 * - TypeScript typing via the User interface
 */
export default function App(): JSX.Element {
  // users: holds the array of fetched users (initially empty)
  const [users, setUsers] = useState<User[]>([])

  // loading: true while the network request is in progress
  const [loading, setLoading] = useState<boolean>(true)

  // error: store an error message if the fetch fails
  const [error, setError] = useState<string | null>(null)

  useEffect(() => {
    // We define an async function inside useEffect because the effect
    // callback itself cannot be async (it returns void or cleanup fn).
    async function fetchUsers() {
      setLoading(true) // show loading spinner
      setError(null) // reset any previous error

      try {
        // The fetch API performs an HTTP GET request. The JSONPlaceholder
        // endpoint returns JSON. We await the response and parse JSON.
        const res = await fetch('https://jsonplaceholder.typicode.com/users')

        // Check for HTTP errors (non-2xx). This demonstrates basic HTTP error handling.
        if (!res.ok) {
          throw new Error(`HTTP error ${res.status}`)
        }

        // Parse the JSON body to an array of users. We trust the API shape,
        // but TypeScript helps by letting us type the data as User[].
        const data: User[] = await res.json()

        // Update state with the fetched users
        setUsers(data)
      } catch (err) {
        // Save a friendly error message for display
        setError((err as Error).message || 'Unknown error')
      } finally {
        // Always hide loading after attempt
        setLoading(false)
      }
    }

    fetchUsers()
    // Empty dependency array means this effect runs only once on mount
  }, [])

  return (
    // Main app container: dark background and light text for the demo
    <div className="min-h-screen bg-gray-900 text-gray-100 p-6">
      {/* Page header */}
      <header className="max-w-4xl mx-auto mb-6">
        <h1 className="text-2xl font-bold text-gray-900">User Cards Demo</h1>
        {/* Use a lighter muted text color for the subtitle */}
        <p className="text-sm text-gray-300">A small demo showing React + TypeScript + Tailwind + async fetch</p>
      </header>

      <main className="max-w-4xl mx-auto">
        {/* Loading state: show spinner while fetching */}
        {loading && (
          <div className="flex items-center justify-center py-8">
            {/* Tailwind spinner: border and animate-spin */}
            <div className="w-10 h-10 border-4 border-gray-700 border-t-indigo-400 rounded-full animate-spin" aria-hidden></div>
            <span className="ml-3 text-gray-300">Loading users...</span>
          </div>
        )}

        {/* Error state: if the fetch failed, show a message */}
        {error && (
          <div className="bg-red-900 border border-red-700 text-red-200 px-4 py-3 rounded">
            Error fetching users: {error}
          </div>
        )}

        {/* Users grid: responsive columns using Tailwind's grid utilities */}
        {!loading && !error && (
          <section className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-4">
            {users.map(user => (
              // Each user card is a reusable component
              <UserCard key={user.id} user={user} />
            ))}
          </section>
        )}
      </main>
    </div>
  )
}
