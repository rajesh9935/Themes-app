import React from 'react'
import { Link } from 'react-router-dom'
const Nav = () => {
  return (
       <nav className="pt-20 p-4 flex gap-4">
            <Link to="/">Home</Link>
            <Link to="/about">About</Link>
            <Link to="/contact">Contact</Link>
        </nav>
  )
}

export default Nav