import { useState } from 'react'
import { Link } from 'react-router-dom'
import { CategoryLinks, NavLinks } from '../Constants/Navlinks'

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)
  const [categoriesOpen, setCategoriesOpen] = useState(false)

  function closeMenu() {
    setMenuOpen(false)
    setCategoriesOpen(false)
  }

  return (
    <header className="sticky top-0 z-50 border-b border-[#18352f]/10 bg-[#f7f6f1]/95 text-[#18352f] shadow-sm backdrop-blur">
      <div className="flex max-w-7xl flex-wrap items-center justify-between gap-4 px-4 py-3 sm:px-8">
        <div className="flex items-center">
          <Link to="/" onClick={closeMenu} className="text-2xl font-bold tracking-tight">
            Journey<span className="text-[#738536]">map</span>
          </Link>
        </div>

        <nav className="hidden items-center gap-6 text-sm font-semibold lg:flex" aria-label="Main navigation">
          {NavLinks.map((link) => (
            <div key={link.label}>
              <Link to={link.href} className="transition hover:text-[#738536]">
                {link.label}
              </Link>
            </div>
          ))}

          <div className="relative">
            <button
              type="button"
              onClick={() => setCategoriesOpen(!categoriesOpen)}
              aria-expanded={categoriesOpen}
              className="flex items-center gap-2 transition hover:text-[#738536]"
            >
              Category
              <span aria-hidden="true" className="text-xs">▼</span>
            </button>
            {categoriesOpen && (
              <div className="absolute left-0 top-full mt-3 min-w-40 rounded-xl border border-slate-200 bg-white p-2 text-sm shadow-lg">
                {CategoryLinks.map((category) => (
                  <div key={category.label}>
                    <Link
                      to={category.href}
                      onClick={() => setCategoriesOpen(false)}
                      className="block rounded-lg px-3 py-2.5 hover:bg-[#edf1df]"
                    >
                      {category.label}
                    </Link>
                  </div>
                ))}
              </div>
            )}
          </div>
        </nav>

        <div className="hidden items-center gap-3 xl:flex">
          <div className="flex items-center rounded-full border border-[#18352f]/15 bg-white px-4 py-2">
            <label htmlFor="desktop-search" className="sr-only">Search</label>
            <input
              id="desktop-search"
              type="search"
              placeholder="Search trips..."
              className="w-40 bg-transparent text-sm outline-none placeholder:text-slate-500"
            />
            <span aria-hidden="true" className="text-lg">⌕</span>
          </div>
          <Link
            to="/login"
            className="rounded-full bg-[#18352f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#31584d]"
          >
            Login
          </Link>
        </div>

        <div className="flex items-center gap-3 xl:hidden">
          <Link
            to="/login"
            className="hidden rounded-full bg-[#18352f] px-5 py-2.5 text-sm font-bold text-white transition hover:bg-[#31584d] sm:inline-flex xl:hidden"
          >
            Login
          </Link>
          <button
            type="button"
            onClick={() => setMenuOpen(!menuOpen)}
            aria-label={menuOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={menuOpen}
            className="flex h-10 w-10 items-center justify-center rounded-full border border-[#18352f]/20 text-xl lg:hidden"
          >
            {menuOpen ? '×' : '☰'}
          </button>
        </div>

        {menuOpen && (
          <div className="w-full border-t border-[#18352f]/10 pt-4 lg:hidden">
            <nav className="flex flex-col gap-1" aria-label="Mobile navigation">
              {NavLinks.map((link) => (
                <div key={link.label}>
                  <Link
                    to={link.href}
                    onClick={closeMenu}
                    className="block rounded-lg px-3 py-2.5 font-semibold hover:bg-[#edf1df]"
                  >
                    {link.label}
                  </Link>
                </div>
              ))}
              <div>
                <button
                  type="button"
                  onClick={() => setCategoriesOpen(!categoriesOpen)}
                  aria-expanded={categoriesOpen}
                  className="flex w-full items-center justify-between rounded-lg px-3 py-2.5 text-left font-semibold hover:bg-[#edf1df]"
                >
                  Category
                  <span aria-hidden="true" className="text-xs">▼</span>
                </button>
                {categoriesOpen && (
                  <div className="ml-3 border-l border-[#18352f]/15 pl-3">
                    {CategoryLinks.map((category) => (
                      <div key={category.label}>
                        <Link
                          to={category.href}
                          onClick={closeMenu}
                          className="block rounded-lg px-3 py-2.5 text-sm hover:bg-[#edf1df]"
                        >
                          {category.label}
                        </Link>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </nav>

            <div className="mt-4 flex items-center rounded-full border border-[#18352f]/15 bg-white px-4 py-2">
              <label htmlFor="mobile-search" className="sr-only">Search</label>
              <input
                id="mobile-search"
                type="search"
                placeholder="Search trips..."
                className="w-full bg-transparent text-sm outline-none placeholder:text-slate-500"
              />
              <span aria-hidden="true" className="text-lg">⌕</span>
            </div>
            <Link
              to="/login"
              onClick={closeMenu}
              className="mt-3 w-full rounded-full bg-[#18352f] px-5 py-2.5 text-sm font-bold text-white sm:hidden"
            >
              Login
            </Link>
          </div>
        )}
      </div>
    </header>
  )
}

export default Navbar