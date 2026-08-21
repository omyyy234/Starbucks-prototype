import { useState, useEffect } from 'react'

function Navbar() {
  const [scrolled, setScrolled] = useState(false)
  const [menuOpen, setMenuOpen] = useState(false)

  useEffect(() => {
    function handleScroll() {
      if (window.scrollY > 40) {
        setScrolled(true)
      } else {
        setScrolled(false)
      }
    }
    window.addEventListener('scroll', handleScroll)
    return () => window.removeEventListener('scroll', handleScroll)
  }, [])

  return (
    <nav className={scrolled ? 'navbar navbar-scrolled' : 'navbar'}>
      <div className="nav-inner">
        <a href="#top" className="logo">
          <span className="logo-circle">SB</span>
          starbucks
        </a>

        <ul className={menuOpen ? 'nav-links show' : 'nav-links'}>
          <li><a href="#menu">Menu</a></li>
          <li><a href="#rewards">Rewards</a></li>
          <li><a href="#story">Our Story</a></li>
          <li><a href="#footer">Find a Store</a></li>
        </ul>

        <div className="nav-actions">
          <button className="btn btn-outline">Sign In</button>
          <button className="btn btn-filled">Join Now</button>
        </div>

        {/* mobile hamburger, dont judge the css lol */}
        <button className="hamburger" onClick={() => setMenuOpen(!menuOpen)}>
          <span></span>
          <span></span>
          <span></span>
        </button>
      </div>
    </nav>
  )
}

export default Navbar
