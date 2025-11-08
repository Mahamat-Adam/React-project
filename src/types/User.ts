// TypeScript interface describing the User object from the API
// This models only the fields we use in the demo. The API returns more fields,
// but keeping this focused makes the demo simple and clear for an interview.
export interface User {
  id: number
  name: string
  username: string
  email: string
  phone?: string
  website?: string
  // address and company are available on the API; keep them optional for brevity
  address?: {
    street?: string
    suite?: string
    city?: string
    zipcode?: string
  }
  company?: {
    name?: string
    catchPhrase?: string
  }
}
