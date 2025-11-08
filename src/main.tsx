import React from 'react'
import { createRoot } from 'react-dom/client'
import App from './App'
import './index.css'

// The entry point: we render the App component into the #root element
// createRoot comes from react-dom/client and is the modern API for React 18+
const container = document.getElementById('root')!
const root = createRoot(container)

root.render(
  // React.StrictMode helps find potential problems in an app during development
  <React.StrictMode>
    <App />
  </React.StrictMode>
)
