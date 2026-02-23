import React from 'react'
import Link from 'next/link'

const Navbar = () => {
  return (
    <nav className='h-20 bg-purple-700 flex items-center justify-between px-5 '>
        <div className="logo font-bold text-2xl">
            <Link href= '/'>BitLinks</Link> 
        </div>
        <ul className='flex gap-6 items-center'>
            <Link href = "/"><li>Home</li></Link>
            <Link href = "/about"><li>About</li></Link>
            <Link href = "/shorten"><li>Shorten</li></Link>
            <Link href = "/contact"><li>Contact Us</li></Link>
            <li className=' md:flex gap-5'>
                <Link href = "/shorten"><button className='bg-purple-500 p-3 rounded-xl shadow-lg py-1 font-bold'>Try Now</button></Link>
                <Link href = "/github"><button className='bg-purple-500 p-3 rounded-xl shadow-lg py-1 font-bold'>GitHub</button></Link>
            </li>
        </ul>
    </nav>
  )
}

export default Navbar
