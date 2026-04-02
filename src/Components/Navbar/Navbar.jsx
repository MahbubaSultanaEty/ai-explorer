import React from 'react';
import { TiThMenu } from 'react-icons/ti';
import logo from "../../assets/logo.png"

const Navbar = () => {
    return (
        <div className="navbar bg-base-100 shadow-sm">
  <div className="navbar-start">
    <div className="dropdown">
      <div tabIndex={0} role="button" className="btn btn-ghost lg:hidden">
     <TiThMenu></TiThMenu>
      </div>
      <ul
        tabIndex="-1"
        className="menu menu-sm dropdown-content bg-base-100 rounded-box z-1 mt-3 w-52 p-2 shadow">
        <li><a href=''>Home</a></li>
        <li><a href="">Services</a></li>
        <li><a href="">Blogs</a></li>
        <li><a href="">Contact</a></li>
      </ul>
    </div>
    <img className='h-8' src={logo} alt="" />
                
  </div>
  <div className="navbar-center hidden lg:flex">
    <ul className="menu menu-horizontal px-1">
      <li><a href=''>Home</a></li>
        <li><a href="">Services</a></li>
        <li><a href="">Blogs</a></li>
        <li><a href="">Contact</a></li>
    </ul>
  </div>
  <div className="navbar-end">
    <a className="btn bg-red-500">Get In Touch</a>
  </div>
</div>
    );
};

export default Navbar;