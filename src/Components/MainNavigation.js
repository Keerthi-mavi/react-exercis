import React from 'react'
import { NavLink } from 'react-router-dom'

const MainNavigation = () => {
  return (
    <header className='header'>
        <nav>
            <ul className='list'>
                <li> <NavLink to='/' className="navLink" >RenderingList</NavLink></li>
                <li> <NavLink to='/counter' className="navLink">Counter</NavLink></li>
                <li> <NavLink to='/form' className="navLink">Form</NavLink></li>
            </ul>
        </nav>
    </header>
  )
}

export default MainNavigation