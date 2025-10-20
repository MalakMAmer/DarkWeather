import React from 'react'
import { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';

function WeatherCards({ city, windSpeed, day, condition, icon ,dgree, delay}) {

  useEffect(() => {
      AOS.init({ duration: 1000, once: true }); // animation duration + only runs once
    }, []);

     if (!city || !condition) {
    return (
      <div className="text-white text-center flex justify-center items-center">
        <p>Loading...</p>
      </div>
    );
  }

  return (
    <div className='relative w-70 lg:w-90 h-100 bg-gradient-to-r from-[var(--gray-cyan-dark)]/20 to-[var(--gray-cyan)]/30 flex justify-start items-end p-5 md:p-12 rounded-4xl' data-aos="fade-up" data-aos-delay={delay}>
      <img
        src={icon}
        alt={`${condition} icon`}
        className='absolute -top-3/12 -right-2/8 w-70 drop-shadow-[0_0_20px_rgba(255,255,255,0.2)] p-4 lg:p-0' 
      />
      <div className='flex flex-col justify-start items-start space-y-4'>
        <h3 className='text-5xl text-blue-100 flex flex-wrap justify-start items-start'>
          <span className='pb-1'>{city}</span>
          <span className=' text-blue-100/70 pl-1 font-thin'>
            {dgree}℃
          </span>
        </h3>
        <p className='text-lg text-blue-100/80'>Wind speed: {windSpeed} km/h</p>
        <p className='text-lg text-blue-100/80'>{day}: <span className=''>19:19</span></p>
        <p className='text-lg text-blue-100/80'>{condition}</p>
      </div>
      
    </div>
  )
}

export default WeatherCards

