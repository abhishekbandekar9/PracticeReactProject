import React from 'react'
import { useSelector } from 'react-redux'
import { Link, NavLink } from 'react-router'

const HeaderN = () => {
    const seletorV=useSelector((state)=> state.cart2.cartItem)
  return (
   <>
   
<header className="header">
    <div className="logo">MyStore</div>

    <nav className="nav">
        <NavLink  to={"/"}>Home</NavLink>
        {/* <a href="#">Shop</a>
        <a href="#">About</a>
        <a href="#">Contact</a> */}
    </nav>

    <div className="cart">
        <Link to="/cart">
        <span className="cart-icon">🛒</span>
        <span className="cart-count">{seletorV.length}</span>
        </Link>
    </div>
</header>
   </>
  )
}

export default HeaderN