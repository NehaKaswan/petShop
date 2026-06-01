import React from 'react'
import logo from '../assets/logo.png'
import { MessagesSquare } from 'lucide-react'
import { Link } from 'react-router-dom'

function Navbar() {
  return (
    <div className='bg-black text-white flex justify-between items-center mb-5'>
      <img src={logo} alt="" className='w-28 h-14 p-2 m-4' />
      <div className='flex gap-12 text-xl'>
        <Link to='/' > Home</Link>
        <Link to='about'>About</Link>
        <Link to='Adoption'>Adoption</Link>
        <Link to='Contact'>Contact Us</Link>
      </div>
      <div className='flex justify-between items-center'>
        <i className='m-2 text-amber-700'><MessagesSquare /></i>
        <p>Free Conslutant</p>
        <p>+919889897657</p>
        <Link to='Adopted' className='bg-amber-700 border-none outline-none rounded-2xl m-4 p-5 text-xl'>Adopt here</Link>
      </div>
    </div>
  )
}

export default Navbar