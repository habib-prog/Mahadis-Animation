import { Outlet } from 'react-router-dom'
import Navbar from './navbar'

function Layout() {
  return (
    <div className="mx-auto min-h-screen w-full max-w-[1440px] overflow-x-hidden bg-[#0f1014] text-white">
      <Navbar />
      <main className="pt-20">
        <Outlet />
      </main>
    </div>
  )
}

export default Layout
