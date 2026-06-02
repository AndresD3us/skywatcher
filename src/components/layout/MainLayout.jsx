import { Outlet } from 'react-router-dom'
import Navbar from './Navbar.jsx'

export default function MainLayout() {
  return (
    <div className="min-h-dvh flex flex-col bg-sky-950 bg-atmosphere-night">
      <Navbar />
      <main className="flex-1">
        <Outlet />
      </main>
    </div>
  )
}
