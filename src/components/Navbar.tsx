import Image from 'next/image';
import Link from 'next/link';
import React from 'react';
import Navlinks from './NavLinks';
import Navbarclientbutton from './Navbarclientbutton';

const Navbar = () => {

    const Navlink=<>
    <li>
        <Navlinks href={'/'}> workouts </Navlinks>
    </li>


    <li>
        <Navlinks href={'/my_plan'}>My plan</Navlinks>
    </li>
    </>

    return (
        <div className="navbar min-h-30 bg-base-100  shadow-sm container mx-auto">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
        <svg aria-label="Menu" xmlns="http://www.w3.org/2000/svg" className="h-5 w-5" fill="none" viewBox="0 0 24 24" stroke="currentColor"> <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h8m-8 6h16" /> </svg>
      </div>
      <ul
        tabIndex={-1}
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        {/* <li><a>Item 1</a></li>
        <li>
          <a>Parent</a>
          <ul className="p-2">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </li>
        <li><a>Item 3</a></li> */}
         {Navlink}
      </ul>
    </div>
    <div className='flex gap-5'>
         <Image  src="/assets/logo.png"
      alt="Fit Log logo"
       width={20} 
       height={20}
        />

        <p className='font-bold '>FITLOGO</p>
    </div>
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      {/* <li><a>Item 1</a></li>
      <li>
        <details>
          <summary>Parent</summary>
          <ul className="p-2 bg-base-100 w-40 z-1">
            <li><a>Submenu 1</a></li>
            <li><a>Submenu 2</a></li>
          </ul>
        </details>
      </li>
      <li><a>Item 3</a></li> */}

      {Navlink}

    </ul>
  </div>
  <div className="navbar-end">
    {/* <a className="btn">Button</a> */}
    {/* <Link className='btn cursor-pointer' href={'/my_plan'}><button></button>plan(0)</Link>
    <Link  className='btn cursor-pointer' href={'/my_plan'}><button></button>save(0)</Link> */}

    <Navbarclientbutton/>
  </div>
</div>
    );
};

export default Navbar;