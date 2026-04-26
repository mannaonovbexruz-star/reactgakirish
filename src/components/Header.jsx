import React from 'react'
import img from '../assets/foodd.png'
import lupa from '../assets/lupa.png'
import phone from '../assets/phone.png'

const Header = () => {
  return (
    <div className=' '>

        <header>
            <div className='container mx-auto px-4 flex mt-10'>
                 <img src={img} alt="" />
                <ul className='flex gap-10 items-center ml-60'>
                  <li className='text-green-500'>Home</li>
                  <select className='text-center' name="" id="">
                     <option value="">Menu</option>
                  </select>
                    <select name="" id="">
                     <option value="">Services</option>
                  </select>
                  <li>Offers</li>
                </ul>
              <div className='flex items-center ml-150'>
                  <img className='' src={lupa} alt="" />
                <button className='bg-green-500 flex items-center w-50 h-10 justify-center rounded-full text-white gap-5'>
                  <img className='w-5 h-5' src={phone} alt="" />
                   Contact
                </button>
              </div>
            </div>
        </header>

    </div>
  )
}
export default Header