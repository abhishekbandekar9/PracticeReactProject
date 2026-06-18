import React from 'react'
import { NavLink, Outlet } from 'react-router'

const Home = () => {
  return (
    <div style={{textAlign:'center'}} className='homeD'>
      {/* <NavLink className={'link'} to='student'> */}
            <NavLink className={'link'} to=''>
      Students
      </NavLink>
      <NavLink className={'link'} to='teacher'>
      Teacher
      </NavLink>
      <Outlet></Outlet>
    </div>
  )
}

export default Home