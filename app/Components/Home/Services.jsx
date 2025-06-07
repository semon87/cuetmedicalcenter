import React from "react";

function Services() {
  return (
    <div className="bg-gray-800 py-20 px-6 lg:px-8 text-white" id="services">
      <div className="grid grid-cols-2">
        <div className="">
          <h2 className="text-xl font-medium pb-3">- Speciality</h2>
          <h1 className="text-3xl font-semibold leading-tight">
            <span className="text-blue-600">Specialized </span>
            Services For Your Health Needs
          </h1>
        </div>
      </div>
      <div className="grid grid-cols-3 gap-6 mt-10">
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105 hover:text-gray-900 cursor-pointer hover:duration-500"
        data-aos="zoom-in" data-aos-duration="1000"
        > 
         <img src="/image/dental.png" alt="" className="w-10 h-10 bg-blue-300 mb-1 rounded-lg"/>
          <h1 className="text-xl font-semibold pb-2">Dental</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105 hover:text-gray-900 cursor-pointer hover:duration-500"
        data-aos="zoom-in" data-aos-duration="1000"
        >
          <img src="/image/heart.png" alt="" className="w-10 h-10 bg-blue-300 mb-1  rounded-lg"/>
          <h1 className="text-xl font-semibold pb-2">Cardiology</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105 hover:text-gray-900 cursor-pointer hover:duration-500" 
        
        data-aos="zoom-in" data-aos-duration="1000">
          <img src="/image/gas.png" alt="" className="w-10 h-10 bg-blue-300 mb-1 rounded-lg"/>
          <h1 className="text-xl font-semibold pb-2">Gastroentrology</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105  hover:text-gray-900 cursor-pointer hover:duration-500" 
        data-aos="zoom-in" data-aos-duration="1000">
         <img src="/image/kidney.png" alt="" className="w-10 h-10 bg-blue-300 mb-1 rounded-lg"/>
          <h1 className="text-xl font-semibold pb-2">Urology</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105  hover:text-gray-900 cursor-pointer hover:duration-500"
        data-aos="zoom-in" data-aos-duration="1000">
            <img src="/image/broken-leg.png" alt="" className="w-10 h-10 bg-blue-300 mb-1 rounded-lg"/>
          
          <h1 className="text-xl font-semibold pb-2">Orthopedic</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
        <div className="bg-gray-700 p-10 rounded-xl hover:bg-gray-100 hover:transition-all hover:scale-105 hover:text-gray-900 cursor-pointer hover:duration-500"
        data-aos="zoom-in" data-aos-duration="1000">
            <img src="/image/oncology.png" alt="" className="w-10 h-10 bg-blue-300 mb-1 rounded-lg"/>
         
          <h1 className="text-xl font-semibold pb-2">Oncology</h1>
          <p className="text-sm">
            Lorem ipsum dolor sit amet consectetur adipisicing elit. Dolorum
            molestias adipisci illo perferendis, iure impedit laborum recusandae
            porro ex dicta!
          </p>
        </div>
      </div>
    </div>
  );
}

export default Services;
