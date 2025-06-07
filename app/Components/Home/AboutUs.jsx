import React from 'react';

function AboutUs() {
  return (
    <div className='container mx-auto my-20' id='about'>
        <div className='grid grid-cols-4'>
            <div></div>
            <div className='col-span-2 text-center py-7'>
                <h2 className='text-2xl font-medium pb-3'>About Us</h2>
                <h1 className='text-3xl font-bold'>
                    <span className='text-blue-800'>4 Easy Steps</span> And You Are Done
                </h1>
            </div>
        </div>
      <div className='grid grid-cols-4 gap-1 text-center relative py-5'>
        {/* Circle 1 */}
        <div className='py-16 px-10 border-blue-800 border-[3px] rounded-full hover:bg-blue-700 hover:text-white transition-colors duration-300 cursor-pointer'
         data-aos="fade-up" data-aos-duration="1000"
        >
          <h1 className='text-2xl '>80%</h1>
          <h2 className='text-xl py-2'>Highly Skilled Doctor</h2>
          <p className='text-sm 0'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, 
          </p>
        </div>

        {/* Circle 2 - ACTIVE */}
        <div className='py-16 px-10 border-blue-800 border-[3px] bg-blue-700 text-white rounded-full hover:bg-white hover:text-black transition-colors duration-300 cursor-pointer'
        data-aos="fade-down" data-aos-duration="1000"
        >
          <h1 className='text-2xl '>98%</h1>
          <h2 className='text-xl py-2'>Patient Satisfaction Rate</h2>
          <p className='text-sm'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. 
          </p>
        </div>

        {/* Circle 3 */}
        <div className='py-16 px-10 border-blue-800 border-[3px] rounded-full hover:bg-blue-700 hover:text-white transition-colors duration-300 cursor-pointer'
        
        data-aos="fade-up" data-aos-duration="1000">
          <h1 className='text-2xl '>90%</h1>
          <h2 className='text-xl py-2'>Positive Reviews</h2>
          <p className='text-sm '>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, 
          </p>
        </div>

        {/* Circle 4 */}
        <div className='py-16 px-10 bg-gray-600 text-white border-blue-800 border-[3px] rounded-full hover:bg-blue-700 hover:text-white transition-colors duration-300 cursor-pointer'
        data-aos="fade-down" data-aos-duration="1000"
        >
          <h1 className='text-2xl '>1000+</h1>
          <h2 className='text-xl py-2'>Appointment Booked</h2>
          <p className='text-sm'>
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Nulla, 
          </p>
        </div>
      </div>
    </div>
  );
}

export default AboutUs;
