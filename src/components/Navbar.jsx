import React from 'react'
import logo from "../assets/logo.png"
import Shoes from "../assets/Shoes.png"
import amozon from "../assets/amozon.png"
import flipkart from "../assets/flipkart.png"

const Navbar = () => {
  return (
    <>
    <div className='pl-[100px] pr-[100px]'>
        <nav className='flex items-center justify-between border-b-[1px] border-gray-300 '>
            <div>
                <img src={logo} alt="" className='w-[100px]' />
            </div>
            <ul className='flex items-center gap-4 text-xl cursor-pointer'>
                <li className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-black hover:after:w-full after:transition-all after:duration-300">Home</li>
                <li className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-black hover:after:w-full after:transition-all after:duration-300">About</li>
                <li className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-black hover:after:w-full after:transition-all after:duration-300">Service</li>
                <li className="relative text-black after:content-[''] after:absolute after:left-0 after:-bottom-1 after:w-0 after:h-[2px] after:bg-black hover:after:w-full after:transition-all after:duration-300">Contect</li>
            </ul>
            <button  className="bg-red-500 text-white px-4 py-2 rounded-lg cursor-pointer  hover:scale-110">Login</button>
        </nav>
    <div className='flex mt-[80px]'>
        <div className='flex flex-col items-start justify-center gap-[15px]'>
            <h1 className='text-[70px] leading-[60px] w-[700px] font-medium tracking-tight'>Lorem ipsum dolor sit amet consectetur.</h1>
            <p className='text-gray-800 w-[600px] leading-a[20px] text-[18px]'>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nemo velit obcaecati porro blanditiis provident. Quibusdam voluptatem autem eveniet impedit adipisci.</p>
            <div className='flex gap-[10px]'>
                <button  className="bg-blue-500 text-white px-4 py-2 rounded-lg cursor-pointer">Sing Up</button>
                <button  className="bg-transparent border-2 border-black text-black px-5 py-2 rounded-lg cursor-pointer hover:bg-black  hover:text-white">Explore</button>
            </div>
            <p className='text-[16px]'>also shop in</p>
            <div className='flex gap-[18px]'>
                <img src={amozon} alt=""  className='w-[50px] h-[50px] cursor-pointer'/>
                <img src={flipkart} alt="flipkart"  className='w-[50px] h-[50px] cursor-pointer'/>
            </div>
        </div>
        <div>
            <img src={Shoes} alt=""  className='w-[400px]'/>
        </div>
    </div>

    </div>

    
    </>
  )
}
export default Navbar;