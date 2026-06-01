import React from 'react'
import about from '../assets/about.jpg'
import { useState, useEffect } from 'react';
import { PersonStanding,  Dog, ShieldPlus, CalendarCog } from 'lucide-react'
function About() {
   const [count, setCount] = useState(0);
    const[pcount, setPcount]= useState(0);
  
    useEffect(() => {
      if (count >= 200) return; // stop if count is already at or above 200
  
      const interval = setInterval(() => {
        setCount((prevCount) => {
          if (prevCount >= 200) {
            clearInterval(interval);
            return prevCount;
          }
          return prevCount + 1;
        });
      }, 100);
  
      // Cleanup interval on unmount or when count changes
      return () => clearInterval(interval);
    }, [count]);
  
     useEffect(() => {
      if (count >= 600) return; // stop if count is already at or above 200
  
      const interval = setInterval(() => {
        setPcount((prevPcount) => {
          if (prevPcount >= 600) {
            clearInterval(interval);
            return prevPcount;
          }
          return prevPcount + 1;
        });
      }, 100);
  
      // Cleanup interval on unmount or when count changes
      return () => clearInterval(interval);
    }, [count]);
  
  return (
    <div>
      <div className='about-img'>
        <div className='about-txt px-40 pt-50'>
          <h1 className='text-6xl text-white  font-bold'>About us</h1>
          <div className='flex mt-5'>
            <div className='w-0.5 h-6 bg-amber-600 mr-4'></div>
            <h2 className='text-white mr-1 text-xl'>Home</h2>
            <div className='w-0.5 h-6 bg-amber-600 -skew-x-12 mr-4'></div>
            <h2 className='text-white text-xl'>About us</h2>
          </div>
        </div>
      </div>
      <section>
        <h1 className='text-center p-10 text-3xl '>"A dog is the only thing on earth that loves you more than you love yourself"</h1>
        <h4>Josh Billings</h4>
      </section>
       <section className='two flex justify-center items-center mt-11'>
        <div className='counts flex justify-center items-center gap-18 text-white text-2xl relative'>
          <div className=''>
            <PersonStanding size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{pcount}+</h1>
            <p>Participant</p>
          </div>

          <div className=''>
            <Dog size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{count}+</h1>
            <p>Dog Adopted</p>
          </div>
          <div>
            <CalendarCog size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{count}+</h1>
            <p>Experienced Breeder</p>
          </div>
          <div>
            <ShieldPlus size={70} className='text-amber-500' />
            <h1 className='font-bold text-4xl text-white'>{pcount}+</h1>
            <p>Year Experience</p>
          </div>
        </div>
      </section>

    </div>
  )
}

export default About
