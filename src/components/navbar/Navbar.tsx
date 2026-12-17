'use client'

import logo from '@/assets/images/logo-conexusit.png'
import { Icon } from '@iconify/react'
import Image from 'next/image'
import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

export type NavItem = {
  label: string
  href: string
  newTab?: boolean
}

const navItems: NavItem[] = [
  { label: 'Producto', href: '/home#features' },
  { label: 'Casos de uso', href: '/home#usecase' },
  { label: 'Integraciones', href: '/home#integraciones' },
  { label: 'Documentación', href: '/docs', newTab: true },
]

const Navbar = () => {
  const pathname = usePathname()
  const [currentHash, setCurrentHash] = useState('')

  useEffect(() => {
    const handleHashChange = () => {
      setCurrentHash(window.location.hash)
    }
    window.addEventListener('hashchange', handleHashChange)
    return () => window.removeEventListener('hashchange', handleHashChange)
  }, [])

  const closeMenu = () => {
    if (document.getElementById('mobile-menu') && window.HSOverlay) {
      window.HSOverlay.close('#mobile-menu')
    }
  }

  useEffect(() => {
    if (!window.location.hash) {
      window.scrollTo(0, 0)
    }
    if (document.getElementById('mobile-menu') && window.HSOverlay) {
      window.HSOverlay.close('#mobile-menu')
    }
  }, [pathname])

  useEffect(() => {
    const handleScroll = () => {
      const stickyNav = document.querySelector('.nav-sticky')
      if (stickyNav) {
        const scTop = window.pageYOffset || document.documentElement.scrollTop
        if (scTop >= 100) {
          stickyNav.classList.add('nav-sticky-on')
        } else {
          stickyNav.classList.remove('nav-sticky-on')
        }
      }
    }
    window.addEventListener('scroll', handleScroll)
    handleScroll()
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  useEffect(() => {
    const normalizedPathname = pathname === '/' ? '/home' : pathname
    if (normalizedPathname !== '/home') return

    const handleScrollSpy = () => {
      const sections = ['features', 'usecase', 'integraciones', 'smart-assist']
      const scrollPosition = window.scrollY + window.innerHeight / 3

      if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 50) {
        setCurrentHash('#smart-assist')
        return
      }

      if (window.scrollY < 100) {
        setCurrentHash('')
        return
      }

      let currentActive = ''
      for (const id of sections) {
        const el = document.getElementById(id)
        if (el) {
          const top = el.offsetTop
          const bottom = top + el.offsetHeight
          if (scrollPosition >= top && scrollPosition < bottom) {
            currentActive = `#${id}`
          }
        }
      }

      if (currentActive) {
        setCurrentHash(currentActive)
      }
    }

    window.addEventListener('scroll', handleScrollSpy)
    handleScrollSpy()
    return () => window.removeEventListener('scroll', handleScrollSpy)
  }, [pathname])

  const checkActive = (href: string) => {
    const [basePath, hash] = href.split('#')
    const normalizedPathname = pathname === '/' ? '/home' : pathname
    const normalizedBasePath = basePath === '/' ? '/home' : basePath

    if (normalizedPathname !== normalizedBasePath) return false
    if (hash) {
      return currentHash === `#${hash}`
    }
    return !currentHash
  }

  return (
    <header>
      <div className="nav-sticky navbar fixed inset-x-0 top-0 z-120 w-full">
        <div className="container py-3.5 md:py-5 lg:py-7.5">
          <div className="flex w-full items-center justify-between rounded-lg bg-white md:rounded-2xl lg:justify-center lg:bg-transparent">
            <div className="flex min-w-[175px] rounded-[20px] bg-white px-3 py-1.5 md:py-4 lg:p-4 lg:shadow-lg">
              <Link href="/" onClick={() => setCurrentHash('')}>
                <Image src={logo} alt="Conexus-IT" className="h-7.5 w-auto md:h-8" preload />
              </Link>
            </div>

            <div className="hidden h-2.5 w-full transition-all duration-500 ease-in-out in-[.nav-sticky-on]:w-2.5 lg:flex"></div>

            <div className="flex items-center justify-between">
              <div className="hidden rounded-[20px] bg-white p-1.5 whitespace-nowrap lg:block lg:shadow-lg">
                <ul id="navbar" className="flex items-center">
                  {navItems.map((item, index) => {
                    const isActive = checkActive(item.href)
                    const openInNewTab = item.href.startsWith('http') || item.newTab
                    const className = `flex items-center justify-center rounded-2xl px-7 py-4 text-sm font-medium transition-all ${isActive ? 'bg-default-200 text-default-800' : 'text-default-700 hover:bg-default-200 hover:text-default-800'}`

                    return (
                      <li key={index}>
                        {openInNewTab ? (
                          <a href={item.href} target="_blank" rel="noopener noreferrer" className={className}>
                            {item.label}
                          </a>
                        ) : (
                          <Link
                            href={item.href}
                            onClick={() => {
                              const hash = item.href.split('#')[1]
                              setCurrentHash(hash ? `#${hash}` : '')
                            }}
                            className={className}
                          >
                            {item.label}
                          </Link>
                        )}
                      </li>
                    )
                  })}

                </ul>
              </div>
            </div>

            <div className="hidden h-2.5 w-full transition-all duration-500 ease-in-out in-[.nav-sticky-on]:w-2.5 lg:flex"></div>

            <div className="flex items-center gap-1.25 rounded-[20px] bg-white p-1.5 shadow-lg lg:shadow-lg">
              <a href="https://app.conexusit.com/auth" target="_blank" rel="noopener noreferrer" aria-label="Iniciar sesión" className="bg-default-200 group relative flex size-8.75 items-center justify-center overflow-hidden rounded-lg transition-all duration-300 md:h-12.5 md:w-12.5 md:rounded-2xl">
                <div className="relative flex items-center justify-center overflow-hidden">
                  <Icon icon="tabler:user-circle" className="size-4.5 transition-transform duration-300 group-hover:-translate-y-6 md:size-6" />
                  <Icon icon="tabler:user-circle" className="absolute size-4.5 translate-y-6 transition-transform duration-300 group-hover:translate-y-0 md:size-6" />
                </div>
              </a>

              <a
                href="https://wa.link/jmr94d"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="Hablar con ventas"
                className="bg-default-200 group relative flex size-8.75 items-center justify-center overflow-hidden rounded-lg transition-all duration-300 md:h-12.5 md:w-12.5 md:rounded-2xl"
              >
                <div className="relative flex items-center justify-center overflow-hidden">
                  <Icon icon="tabler:brand-whatsapp" className="size-4.5 transition-transform duration-300 group-hover:-translate-y-6 md:size-6" />
                  <Icon icon="tabler:brand-whatsapp" className="absolute size-4.5 translate-y-6 transition-transform duration-300 group-hover:translate-y-0 md:size-6" />
                </div>
              </a>

              <div className="flex items-center lg:hidden">
                <button
                  type="button"
                  aria-haspopup="dialog"
                  aria-expanded="false"
                  aria-controls="mobile-menu"
                  aria-label="Abrir menú"
                  data-hs-overlay="#mobile-menu"
                  className="bg-default-200 flex size-8.75 items-center justify-center overflow-hidden rounded-lg transition-all duration-300 md:h-12.5 md:w-12.5 md:rounded-2xl"
                >
                  <Icon icon="tabler:align-right" className="size-6" />
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      <div
        id="mobile-menu"
        className="hs-overlay hs-overlay-open:translate-y-0 md:hs-overlay-open:top-24 hs-overlay-open:top-18 hs-overlay-open:opacity-100 fixed inset-x-0 top-0 z-110 mx-4 hidden h-50 -translate-y-full transform overflow-hidden rounded-lg bg-white opacity-0 shadow-xl transition-all duration-300 [--body-scroll:true] md:mx-5"
        role="dialog"
        tabIndex={-1}
        aria-labelledby="mobile-menu-label"
      >
        <div className="flex max-h-50 flex-col overflow-y-auto p-3">
          {navItems.map((item, index) => {
            const openInNewTab = item.href.startsWith('http') || item.newTab
            const className = 'group text-default-600 hover:text-primary flex items-center p-1.5 text-base font-medium transition-all'

            return openInNewTab ? (
              <a key={index} href={item.href} target="_blank" rel="noopener noreferrer" onClick={closeMenu} className={className}>
                {item.label}
              </a>
            ) : (
              <Link
                key={index}
                href={item.href}
                onClick={() => {
                  const hash = item.href.split('#')[1]
                  setCurrentHash(hash ? `#${hash}` : '')
                  closeMenu()
                }}
                className={className}
              >
                {item.label}
              </Link>
            )
          })}
        </div>
      </div>
    </header>
  )
}

export default Navbar
