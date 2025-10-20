import React from 'react'
import Nav from '../components/Nav'
import { SiAppstore, SiGoogleplay } from "react-icons/si";
import mobile from "../assets/mobile.png"

import { useEffect } from 'react'
import AOS from 'aos';
import 'aos/dist/aos.css';
import Footer from '../components/Footer';

function Download() {

    useEffect(() => {
        AOS.init({ duration: 1000, once: true }); // animation duration + only runs once
      }, []);

  return (

    <>
        <div className='bg-[var(--primary-bg)] h-screen relative pt-40 sm:pt-40 p-30'>
            <Nav />
            <div id='content' className='flex justify-center items-center h-full space-y-10' data-aos="fade-up" data-aos-delay="200">
                <div id='rightSide' className='flex flex-col space-y-5'>
                    <h1 className='py-5 text-4xl md:text-5xl font-bold leading-tight flex flex-col'>
                    <span className='text-[var(--accent-cyan)]'>Download</span> our mopile App Now!
                </h1>
                    <p>Our app is now available on Play store and apple store, You Can download it from here</p>
                    <div id='storesButtons' className='flex flex-col lg:flex-row gap-2 lg:gap-0 justify-start lg:items-center lg:space-x-4'>
                        <button className=' bg-[var(--accent-cyan)] transition-all text-white p-5 py-3 rounded-lg font-semibold shadow-md hover:bg-[var(--accent-cyan)]/80 hover:shadow-cyan-400/10 hover:scale-105 hover:-translate-y-1'>
                        <SiGoogleplay className="inline text-2xl mr-2"/>
                        Play Store
                        </button>
                        <button className=' bg-[var(--accent-cyan)] hover:bg-[var(--accent-cyan)]/80 hover:shadow-cyan-400/10 hover:scale-105 hover:-translate-y-1 transition-all text-white p-5 py-3 rounded-lg font-semibold shadow-md cursor-pointer'>
                        <SiAppstore className="inline text-2xl mr-2"/>
                        Apple Store
                        </button>
                    </div>
                </div>
            
                <div id='rightSide w-0 h-0 lg:h-aouto lg:w-auto'>
                    <img src={mobile}/>
                </div>
            </div>
            
        </div>
        <Footer />
    </>
    
  )
}

export default Download