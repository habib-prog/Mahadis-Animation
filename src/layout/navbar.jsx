import { useEffect, useState } from 'react'
import { IoCloseOutline, IoMenuOutline, IoPlay } from 'react-icons/io5'
import { NavLink, useLocation } from 'react-router-dom'

const navItems = [
  { label: 'Home', to: '/' },
  { label: 'Service', to: '/service' },
  { label: 'Portfolio', to: '/portfolio' },
  { label: 'About Us', to: '/about' },
  { label: 'Resource', to: '/resource' },
  { label: 'Blog', to: '/blog' },
]

function Navbar() {
  const [isOpen, setIsOpen] = useState(false)
  const location = useLocation()

  useEffect(() => {
    setIsOpen(false)
  }, [location.pathname])

  return (
    <header className="fixed top-0 left-1/2 z-50 w-full max-w-[1440px] -translate-x-1/2 border-b border-black/5 bg-[#f8f8f8]">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-5 md:px-10">
        <div className="flex items-center gap-3">
          <div className="grid h-10 w-10 place-items-center rounded-lg bg-gradient-to-br from-[#ffb546] via-[#ff6a32] to-[#df2e2e]">
            <IoPlay className="h-5 w-5 text-white" aria-hidden="true" />
          </div>
          <div className="leading-none text-[#1f2128]">
            <h1 className="text-[18px] font-extrabold md:text-[22px]">Mahdi&apos;s</h1>
            <p className="text-[14px] font-light md:text-[18px]">Animation</p>
          </div>
        </div>

        <nav className="hidden items-center gap-8 xl:flex">
          {navItems.map((item) => (
            <NavLink
              key={item.to}
              to={item.to}
              className={({ isActive }) =>
                `cursor-pointer text-[16px] font-medium transition ${
                  isActive ? 'text-[#1c1f26]' : 'text-[#9aa0aa] hover:text-[#454a54]'
                }`
              }
            >
              {item.label}
            </NavLink>
          ))}
        </nav>

        <button
          type="button"
          className="hidden cursor-pointer rounded-full bg-gradient-to-r from-[#ffa63d] to-[#e43333] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(236,73,38,0.35)] xl:inline-flex"
        >
          Contact Us
        </button>

        <button
          type="button"
          aria-label="Toggle menu"
          aria-expanded={isOpen}
          onClick={() => setIsOpen((prev) => !prev)}
          className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-md border border-[#d5d8df] text-[#1f2128] xl:hidden"
        >
          {isOpen ? <IoCloseOutline className="h-5 w-5" /> : <IoMenuOutline className="h-5 w-5" />}
        </button>
      </div>

      {isOpen ? (
        <div className="border-t border-black/10 bg-[#f8f8f8] px-5 py-4 xl:hidden">
          <nav className="flex flex-col gap-3">
            {navItems.map((item) => (
              <NavLink
                key={item.to}
                to={item.to}
                className={({ isActive }) =>
                  `cursor-pointer rounded-md px-3 py-2 text-sm font-medium transition ${
                    isActive ? 'bg-[#eceef2] text-[#1c1f26]' : 'text-[#6f7682] hover:bg-[#eceef2]'
                  }`
                }
              >
                {item.label}
              </NavLink>
            ))}
          </nav>
          <button
            type="button"
            className="mt-4 w-full cursor-pointer rounded-full bg-gradient-to-r from-[#ffa63d] to-[#e43333] px-5 py-2.5 text-[15px] font-semibold text-white shadow-[0_10px_24px_rgba(236,73,38,0.35)]"
          >
            Contact Us
          </button>
        </div>
      ) : null}
    </header>
  )
}

export default Navbar
