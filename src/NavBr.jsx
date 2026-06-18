import React from "react";
import { Link, NavLink, Outlet } from "react-router";
import './header.css'
const NavBr = () => {
  return (
    <>
    <div className="header">
      {/* <Link to="/">Home</Link>
<br/>
<Link to="/about">About</Link> */}

      <div>
        <Link className="link">Logo</Link>
      </div>

      <div>
        <ul>
          <li>
            <NavLink className={({isActive})=> isActive?'customLink':'link'} to="/">
              Home
            </NavLink>
          </li>
          <li>
            <NavLink  className={({isActive})=> isActive?'customLink':'link'} to="/about">
              About
            </NavLink>
          </li>
        </ul>
      </div>
    </div>
    {/* for child render */}
    <Outlet></Outlet> 
</>
  );
};

export default NavBr;
