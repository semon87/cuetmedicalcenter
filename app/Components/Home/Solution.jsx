import React from 'react'

function Solution() {
  return (
    <div>

      <div className="container py-5">
        <div className='grid grid-cols-4'>
            <div></div>
            <div className='col-span-2 text-center py-7'>
                <h2 className='text-2xl font-medium pb-3'
                data-aos="flip-down" data-aos-duration="1000" data-aos-easing="ease-in-out"
                >Fast & Reliable Solution</h2>
                <h1 className='text-3xl font-bold' data-aos="flip-down" data-aos-duration="1000" data-aos-easing="ease-in-out">
                    <span className='text-blue-800'>4 Easy Steps</span> And You Are Done
                </h1>
            </div>
        </div>
    <div className="grid grid-cols-4 gap-10">
        <div className="px-3 py-5 bg-gray-50 shadow-2xl hover:bg-blue-800 hover:text-white rounded-md cursor-pointer hover: scale-95 hover: transition-all hover:shadow-xl "
         data-aos="flip-up" data-aos-duration="900" 
        >
            <img src="https://cdn-icons-png.flaticon.com/512/3952/3952988.png" className="w-16  shadow-md mb-3 " alt="" />
            <h1 className="font-semibold py-2 text-2xl">Check Doctor Profile</h1>
            <p className="py-3">
                Lorem ipsum dolor sit amet, consectetur, adipisicing elit. Ipsum eum repellat voluptatibus quia quam harum cupiditate, nulla nam quae quos!
            </p>
        </div>
        <div className="px-3 py-5 bg-gray-50 shadow-2xl  hover:bg-blue-800 hover:text-white rounded-md cursor-pointer hover: scale-95 hover: transition-all hover:shadow-xl"
         data-aos="flip-up" data-aos-duration="900" 
        >
            <img src="https://cdn-icons-png.flaticon.com/512/5559/5559786.png" className="w-16  shadow-md mb-3" alt="" />
            <h1 className="font-semibold py-2 text-2xl">Book Appointment</h1>
            <p className="py-3">
                Lorem ipsum dolor sit amet, consectetur, adipisicing elit. Ipsum eum repellat voluptatibus quia quam harum cupiditate, nulla nam quae quos!
            </p>
        </div>
        <div className="px-3 py-5 bg-gray-50 shadow-2xl hover:bg-blue-800 hover:text-white rounded-md cursor-pointer hover: scale-95 hover: transition-all hover:shadow-xl"
         data-aos="flip-up" data-aos-duration="900" 
        >
            <img src="https://cdn-icons-png.flaticon.com/512/9411/9411743.png" className="w-16  shadow-md mb-3" alt="" />
            <h1 className="font-semibold py-2 text-2xl">Get Appointment</h1>
            <p className="py-3">
                Lorem ipsum dolor sit amet, consectetur, adipisicing elit. Ipsum eum repellat voluptatibus quia quam harum cupiditate, nulla nam quae quos!
            </p>
        </div>
        <div className="px-3 py-5 bg-gray-50 shadow-2xl hover:bg-blue-800 hover:text-white rounded-md cursor-pointer hover: scale-95 hover: transition-all hover:shadow-xl"
         data-aos="flip-up" data-aos-duration="900" 
        >
            <img src="https://cdn-icons-png.flaticon.com/512/3079/3079285.png" className="w-16  shadow-md mb-3" alt="" />
            <h1 className="font-semibold py-2 text-2xl">Receive Treatment</h1>
            <p className="py-3">
                Lorem ipsum dolor sit amet, consectetur, adipisicing elit. Ipsum eum repellat voluptatibus quia quam harum cupiditate, nulla nam quae quos!
            </p>
        </div>
    </div>
</div>
    </div>
  )
}

export default Solution
