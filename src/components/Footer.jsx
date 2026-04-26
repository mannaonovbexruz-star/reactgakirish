import React from 'react';
import food from '../assets/foodd.png';

const Footer = () => {
  return (
    <footer className="bg-white pt-20 pb-10 px-6 max-w-7xl mx-auto font-sans">
      <div className="grid grid-cols-1 md:grid-cols-4 gap-12 mb-16">
        

        <div className="flex flex-col gap-6">
          <div className="flex items-center gap-2">
          <img src={food} alt="" />
          </div>
          <p className="text-gray-500 text-lg leading-relaxed max-w-[250px]">
            Savor the artistry where every dish is a culinary masterpiece
          </p>
        </div>


        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-6">Useful links</h4>
          <ul className="flex flex-col gap-4 text-gray-600 text-lg">
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">About us</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Events</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Blogs</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">FAQ</a></li>
          </ul>
        </div>


        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-6">Main Menu</h4>
          <ul className="flex flex-col gap-4 text-gray-600 text-lg">
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Home</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Offers</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Menus</a></li>
            <li><a href="/" className="hover:text-[#54ea64] transition-colors">Reservation</a></li>
          </ul>
        </div>


        <div>
          <h4 className="text-xl font-bold text-gray-900 mb-6">Contact Us</h4>
          <ul className="flex flex-col gap-4 text-gray-600 text-lg">
            <li><a href="mailto:example@email.com" className="hover:text-[#54ea64]">example@email.com</a></li>
            <li><a href="tel:+64958248966" className="hover:text-[#54ea64]">+64 958 248 966</a></li>
            <li><a href="/" className="hover:text-[#54ea64]">Social media</a></li>
          </ul>
        </div>

      </div>

    
      <div className="flex flex-col md:flex-row justify-between items-center pt-8 gap-8 border-t border-gray-100">
        <div className="flex gap-4">
        
          <div className="w-12 h-12 bg-[#54ea64] rounded-full flex items-center justify-center text-white cursor-pointer hover:opacity-80 transition-all">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M24 12.073c0-6.627-5.373-12-12-12s-12 5.373-12 12c0 5.99 4.388 10.954 10.125 11.854v-8.385H7.078v-3.47h3.047V9.43c0-3.007 1.792-4.669 4.533-4.669 1.312 0 2.686.235 2.686.235v2.953H15.83c-1.491 0-1.956.925-1.956 1.874v2.25h3.328l-.532 3.47h-2.796v8.385C19.612 23.027 24 18.062 24 12.073z"/>
            </svg>
          </div>
          
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-gray-700 cursor-pointer hover:bg-green-100 transition-all">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.266.069 1.645.069 4.849 0 3.205-.012 3.584-.069 4.849-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07-3.204 0-3.584-.012-4.849-.07-3.26-.149-4.771-1.699-4.919-4.92-.058-1.265-.07-1.644-.07-4.849 0-3.204.013-3.583.07-4.849.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.069 4.849-.069z"/>
            </svg>
          </div>
          
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-gray-700 cursor-pointer hover:bg-green-100 transition-all">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M23.953 4.57a10 10 0 01-2.825.775 4.958 4.958 0 002.163-2.723c-.951.555-2.005.959-3.127 1.184a4.92 4.92 0 00-8.384 4.482C7.69 8.095 4.067 6.13 1.64 3.162a4.822 4.822 0 00-.666 2.475c0 1.71.87 3.213 2.188 4.096a4.904 4.904 0 01-2.228-.616v.06a4.923 4.923 0 003.946 4.84 4.996 4.996 0 01-2.212.085 4.936 4.936 0 004.604 3.417 9.867 9.867 0 01-6.102 2.105c-.39 0-.779-.023-1.17-.067a13.995 13.995 0 007.557 2.209c9.053 0 13.998-7.496 13.998-13.985 0-.21 0-.42-.015-.63A9.935 9.935 0 0024 4.59z"/>
            </svg>
          </div>
         
          <div className="w-12 h-12 bg-green-50 rounded-full flex items-center justify-center text-gray-700 cursor-pointer hover:bg-green-100 transition-all">
            <svg className="w-6 h-6" fill="currentColor" viewBox="0 0 24 24">
              <path d="M19.615 3.184c-3.604-.246-11.631-.245-15.23 0-3.897.266-4.356 2.62-4.385 8.816.029 6.185.484 8.549 4.385 8.816 3.6.245 11.626.246 15.23 0 3.897-.266 4.356-2.62 4.385-8.816-.029-6.185-.484-8.549-4.385-8.816zm-10.615 12.816v-8l8 3.993-8 4.007z"/>
            </svg>
          </div>
        </div>
        
        <p className="text-gray-600 text-lg">
          Copyright © 2023 Dscode | All rights reserved
        </p>
      </div>
    </footer>
  );
};

export default Footer;