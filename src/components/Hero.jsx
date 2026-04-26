import React from 'react'
import video from '../assets/video.png'
import fast from '../assets/rek.png'
import burger from '../assets/burger.png'
import senvich from '../assets/senvich.png'
import mor from '../assets/jiniekan.png'
import kotekansan from '../assets/sharbat.png'
import behruz from '../assets/salad.png'
import bohodir from '../assets/saladekan.png'
import bank from '../assets/tuxumsalad.png'
import cook from '../assets/cook.png'
import soat from '../assets/soat.png'
import ger from '../assets/ger.png'
import savt from '../assets/savat.png'
import sovga from '../assets/sovga.png'


const Hero = () => {
  return (
    <div>
    <section>
    <div className='container mx-auto px-4'>
    <h1 className='mt-50 text-[50px] font-bold'>Dive into Delights <br/> <span>Of Delectable <span className='text-green-500'>Food</span></span></h1>
    <p className='text-[20px] mt-10'>Where Each Plate Weaves a Story of Culinary <br/> <span>Mastery and Passionate Craftsmanship</span></p>
    <div className='mt-20 '>
    <button className='bg-green-400 w-45 rounded-full h-15 font-bold text-white'>Order Now</button>
    <button className='ml-10 font-bold'>Watch Video</button>
    <button className='ml-10'>
    <img src={video} alt="" />
    </button>
    </div>
    <div className='ml-220 mt-[-510px] bg-green-400 rounded-full'>
    <img src={fast} alt="" />
    </div>
    </div>
    </section>
    <section>
    <p className='text-pink-700 font-bold text-[20px] text-center'>Customer Favorites</p>
    <h2 className='text-[60px] font-bold text-center'>Popular Categories</h2>
    <div className='flex container mx-auto px-4 gap-10 mt-10'>
    
    <div className="">
    <div className='shadow-2xl shadow-gray-500/70 p-6 w-[326px] h-[326px] flex flex-col rounded-2xl'>
    <img className='w-[139px] h-[109px] bg-green-200 rounded-full ml-15 mt-10' src={burger} alt="" />
    <p className='ml-15 text-[30px] font-bold'>Main Dish</p>
    <p className='ml-20 text-[20px]'>(86 dishes)</p>
    </div>
    </div>  <div className="">
    <div className='shadow-2xl shadow-gray-500/70 p-6 w-[326px] h-[326px] flex flex-col rounded-2xl'>
    <img className='w-[139px] h-[109px] bg-green-200 rounded-full ml-15 mt-10' src={senvich} alt="" />
    <p className='ml-15 text-[30px] font-bold'>Break Fast</p>
    <p className='ml-20 text-[20px]'>(12 break fast)</p>
    </div>
    </div>  <div className="">
    <div className='shadow-2xl shadow-gray-500/70 p-6 w-[326px] h-[326px] flex flex-col rounded-2xl'>
    <img className='w-[139px] h-[109px] bg-green-200 rounded-full ml-15 mt-10' src={mor} alt="" />
    <p className='ml-15 text-[30px] font-bold'>Dessert</p>
    <p className='ml-20 text-[20px]'>(48 dessert)</p>
    </div>
    </div>  <div className="">
    <div className='shadow-2xl shadow-gray-500/70 p-6 w-[326px] h-[326px] flex flex-col rounded-2xl'>
    <img className='w-[139px] h-[109px] bg-green-200 rounded-full ml-15 mt-10' src={kotekansan} alt="" />
    <p className='ml-15 text-[30px] font-bold'>Browse All</p>
    <p className='ml-20 text-[20px]'>(255 Items)</p>
    </div>
    </div>
    </div>
    </section>
    <section>
    <div className='container mx-auto px-4'>
    <p className='text-pink-700 font-bold text-[30px]'>Special Dishes</p>
    <h3 className='text-[70px] font-bold mt-20'>Standout Dishes <br/> From Our Menu</h3><div class="flex flex-wrap justify-center gap-8  p-10 min-h-screen items-center">
    
    <div className="relative bg-white p-6 rounded-[35px] shadow-xl w-80 mt-[-200px]">
    <div className="absolute top-0 right-0 bg-[#39d353] w-14 h-14 rounded-tr-[35px] rounded-bl-[20px] flex items-center justify-center">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
    </div>
    <img src={behruz} className="w-50 h-50 mx-auto rounded-full object-cover mb-4" />
    <h3 className="text-xl font-bold text-gray-900">Fattoush salad</h3>
    <p className="text-gray-400 text-sm mb-6">Description of the item</p>
    <div className="flex justify-between items-center">
    <span className="text-xl font-bold text-gray-900"><span class="text-red-400">$</span>24.00</span>
    <span className="flex items-center text-gray-700 font-semibold text-sm">⭐ 4.9</span>
    </div>
    </div>
    
    <div className="relative bg-white p-6 rounded-[35px] shadow-xl w-80 mt-[-200px]">
    <div className="absolute top-0 right-0 bg-[#39d353] w-14 h-14 rounded-tr-[35px] rounded-bl-[20px] flex items-center justify-center">
    <svg xmlns="http://www.w3.org/2000/svg" className="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
    </div>
    <img src={bohodir} className="w-50 h-50 mx-auto rounded-full object-cover mb-4" />
    
    <h3 className="text-xl font-bold text-gray-900">Vegetable salad</h3>
    <p className="text-gray-400 text-sm mb-6">Description of the item</p>
    <div className="flex justify-between items-center">
    <span className="text-xl font-bold text-gray-900"><span class="text-red-400">$</span>26.00</span>
    <span className="flex items-center text-gray-700 font-semibold text-sm">⭐ 4.6</span>
    </div>
    </div>
    
    <div className="relative bg-white p-6 rounded-[35px] shadow-xl w-80 mt-[-200px]">
    <div className="absolute top-0 right-0 bg-[#39d353] w-14 h-14 rounded-tr-[35px] rounded-bl-[20px] flex items-center justify-center">
    <svg xmlns="http://www.w3.org/2000/svg" class="h-6 w-6 text-white" fill="none" viewBox="0 0 24 24" stroke="currentColor">
    <path stroke-linecap="round" stroke-linejoin="round" stroke-width="2" d="M4.318 6.318a4.5 4.5 0 000 6.364L12 20.364l7.682-7.682a4.5 4.5 0 00-6.364-6.364L12 7.636l-1.318-1.318a4.5 4.5 0 00-6.364 0z" />
    </svg>
    </div>
    <img src={bank} className="w-50 h-50 mx-auto rounded-full object-cover mb-4" />
    
    <h3 class="text-xl font-bold text-gray-900">Egg vegi salad</h3>
    <p class="text-gray-400 text-sm mb-6">Description of the item</p>
    <div class="flex justify-between items-center">
    <span class="text-xl font-bold text-gray-900"><span class="text-red-400">$</span>23.00</span>
    <span class="flex items-center text-gray-700 font-semibold text-sm">⭐ 4.5</span>
    </div>
    </div>
    
    </div>
    </div>
    </section>
    <section className="max-w-7xl mx-auto px-6 py-16 flex flex-col md:flex-row items-center gap-12 font-sans">
    
    <div className="relative w-full md:w-1/2 flex justify-center">
    <div className="absolute bottom-0 w-[85%] h-[75%] bg-[#54ea64] rounded-t-full -z-10"></div>
    
    <img 
    src={cook} 
    alt="Chef" 
    className="relative z-10 w-full max-w-md object-contain"
    />
    
    
    </div>
    
    <div className="w-full md:w-1/2">
    <h4 className="text-[#FF6868] uppercase tracking-[0.2em] font-bold text-sm mb-4">
    Testimonials
    </h4>
    <h2 className="text-4xl md:text-5xl font-black text-gray-900 leading-tight mb-6">
    What Our Customers <br /> Say About Us
    </h2>
    <p className="text-gray-500 text-lg leading-relaxed mb-8 max-w-lg">
    "I had the pleasure of dining at Foodi last night, and 
    I'm still raving about the experience! The attention to 
    detail in presentation and service was impeccable"
    </p>
    
    <div className="flex items-center gap-5">
    
    
    <div>
    <h5 className="font-bold text-gray-800 text-lg">Customer Feedback</h5>
    <div className="flex items-center gap-2 mt-0.5">
    <span className="text-yellow-400 font-bold text-lg">★ 4.9</span>
    <span className="text-gray-400 font-medium">(18.6k Reviews)</span>
    </div>
    </div>
    </div>
    </div>
    
    </section>
<section>
      <section>
    <div className='container mx-auto px-4'>
      <p className='text-pink-400 mt-30 font-bold '>Our Story & Services</p>
    <h1 className=' text-[50px] font-bold'>Our Culinary Journey <br /> And Services</h1>
    <p className='text-[20px] mt-10'>Rooted in passion, we curate unforgettable dining <br /> experiences and offer exceptional services, <br /> blending culinary artistry with warm hospitality.</p>
    <div className='mt-20 '>
    <button className='bg-green-400 w-45 rounded-full h-15 font-bold text-white'>Explore</button>

    </div>
    <div className='ml-220 mt-[-510px] bg-green-400 rounded-full '>
    <div className="bg-white min-h-screen flex items-center justify-center p-5">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-10 max-w-4xl w-full">
        
        <div className="bg-white p-10 rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <div className="mb-6">
        <img src={ger} alt="" className="w-14 h-14 object-contain mb-6"/>
        
          </div>
          <h3 className="text-[#54ea64] font-black text-xl tracking-widest mb-4">CATERING</h3>
          <p className="text-[#80d193] font-medium text-[16px] leading-relaxed">
            Delight your guests with our flavors and presentation
          </p>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <div className="mb-6">
        <img src={soat} alt="" className="w-14 h-14 object-contain mb-6"/>
          </div>
          <h3 className="text-[#54ea64] font-black text-xl tracking-widest mb-4">FAST DELIVERY</h3>
          <p className="text-[#80d193] font-medium text-[16px] leading-relaxed">
            We deliver your order promptly to your door
          </p>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <div className="mb-6">
        <img src={savt} alt="" className="w-14 h-14 object-contain mb-6"/>

          </div>
          <h3 className="text-[#54ea64] font-black text-xl tracking-widest mb-4">ONLINE ORDERING</h3>
          <p className="text-[#80d193] font-medium text-[16px] leading-relaxed">
            Explore menu & order with ease using our Online Ordering
          </p>
        </div>

        <div className="bg-white p-10 rounded-[40px] shadow-[0_15px_40px_rgba(0,0,0,0.08)] flex flex-col items-center text-center transition-all duration-300 hover:shadow-[0_20px_50px_rgba(0,0,0,0.12)]">
          <div className="mb-6">
        <img src={sovga} alt="" className="w-14 h-14 object-contain mb-6"/>

          </div>
          <h3 className="text-[#54ea64] font-black text-xl tracking-widest mb-4">GIFT CARDS</h3>
          <p className="text-[#80d193] font-medium text-[16px] leading-relaxed">
            Give the gift of exceptional dining with Foodi Gift Cards
          </p>
        </div>

      </div>
    </div>
    </div>
    </div>
    </section>
    
</section>

    </div>
  )
}

export default Hero