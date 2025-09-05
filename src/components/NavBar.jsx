import React from 'react'
import { GiMushroomGills } from 'react-icons/gi';
import ShroomsText from './ShroomsText';
import { Link } from 'react-router-dom';

function NavBar() {
  return (
    <div className=" text-gold-300  bg-gold-950">
      <header className="flex flex-row justify-between items-center p-8">
        <div className="flex flex-row items-end">
          <div className='relative'>
            <ShroomsText />
            <GiMushroomGills size={16} className="animate-bounce absolute -top-1 -right-2" />
          </div>
        </div>
        <nav className="text-2xl flex flex-col justify-between items-center">
          <ul className="flex flex-row items-center justify-between space-x-4">
            <li>
              <Link to="/">Home</Link>
            </li>
            <li>
                <Link to="/products">Products</Link>
            </li>
            <li>
              <Link to="/about">About</Link>
            </li>
            <li>
              <Link to="/contact">Contact</Link>
            </li>
          </ul>
        </nav>
      </header>
    </div>
  );
}

export default NavBar
