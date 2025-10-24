import React from 'react'
import Addtocart from './Addtocart'

const Header = () => {
  return (
    <div>
              <header className="site-header">
    <div className="container">
      <div className="left-section">
        <a href="#" className="logo">
          <svg width="38" height="38" viewBox="0 0 24 24" fill="none">
            <rect x="1" y="1" width="22" height="22" rx="6" fill="#2563eb"></rect>
            
          </svg>
          <div>
            <div className="brand">MyStore</div>
            <div className="tag">Shop & Chill</div>
          </div>
        </a>

        <nav>
          <a href="#">Home</a>
          <a href="#">Products</a>
          <a href="#">About</a>
          <a href="#">Contact</a>
        </nav>
        <Addtocart/>
      </div>
    </div>
  </header>
    </div>
  )
}

export default Header