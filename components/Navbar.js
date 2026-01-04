import Link from 'next/link'
import React from 'react'

const Navbar = () => {
  return (
   <nav className='flex  h-16 bg-violet-400 sm:justify-between items-center justify-between px-6 text-white md:w-full w-full'>
    <div className="logo font-bold text-xl">
         <Link href="/"> BitLinks</Link>
        </div>
    <ul className='flex gap-3 justify-center items-center'>
        <Link href="/"><li> Home</li></Link>
        <Link href="/about"><li> About</li></Link>
        <Link href="/shorten"><li> Shortner</li></Link>
        <Link href="/contact"><li> Contact</li></Link>
        <li className=' hidden sm:flex gap-2'>
            <Link href="/shorten"><button className='bg-white  text-violet-500 cursor-pointer px-3 py-1 rounded-md'>Try Now</button></Link>
            <Link href="/github"><button className='bg-white text-violet-500  cursor-pointer px-3 py-1 rounded-md'>Github</button></Link>
        </li>
    </ul>
   </nav>
  )
}

export default Navbar
