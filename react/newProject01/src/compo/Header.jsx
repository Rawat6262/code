import React from 'react';
import { NavLink } from 'react-router-dom';

function Header() {
  return (
    <nav className="flex justify-between items-center p-4 bg-gray-800 text-white">
      <div className="text-xl font-bold">
        <NavLink to="/fitness">ProFitness</NavLink>
      </div>
      <ul className="flex space-x-6">
        <li>
          <NavLink to="/" className={({isActive})=>`hover:text-yellow-400 ${isActive ? 'text-orange-700':'text-white'}  text-2xl`}>Home</NavLink>
        </li>
        <li>
          <NavLink to="/about" className="hover:text-yellow-400">About Us</NavLink>
        </li>
        <li>
          <NavLink to="/classies" className="hover:text-yellow-400">Classes</NavLink>
        </li>
        <li>
          <NavLink to="/trainers" className="hover:text-yellow-400">Trainers</NavLink>
        </li>
        <li>
          <NavLink to="/contect" className="hover:text-yellow-400">Contact</NavLink>
        </li>
      </ul>
      <div className="flex space-x-4">
        <NavLink to="/signup" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Sign Up</NavLink>
        <NavLink to="/login" className="bg-yellow-500 text-white py-2 px-4 rounded hover:bg-yellow-600">Login</NavLink>
      </div>
    </nav>
  );
};

export default Header;
