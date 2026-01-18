"use client";
import { Button } from "@/components/ui/button";
import { MoveUpRight } from "lucide-react";
import Image from "next/image";
import img1 from '@/public/image/img1.png';
import cmc from '@/public/image/cmc.png';
import dmc from '@/public/image/dmc.png';
import evercare from '@/public/image/evercare.png';
import ctg1 from '@/public/image/ctg1.png';
import ctg2 from '@/public/image/ctg2.png';
import img2 from '@/public/image/img2.png';
import banner from '@/public/image/banner.png';

import React, { useRef, useState } from 'react';
// Import Swiper React components
import { Swiper, SwiperSlide } from 'swiper/react';

// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';
import 'swiper/css/navigation';


// import required modules
import { Autoplay, Pagination, Navigation } from 'swiper/modules';
import Link from "next/link";



function Banner() {
  return (
    <>
         <Swiper
        spaceBetween={30}
        centeredSlides={true}
        autoplay={{
          delay: 6000,
          disableOnInteraction: false,
        }}
        pagination={{
          clickable: true,
        }}
        
        modules={[Autoplay, Pagination, Navigation]}
        className="mySwiper"
      >
        <SwiperSlide>
          <div>
      <div className="grid grid-cols-1 items-center md:grid-cols-2">
        <div className="">
          <h1 className="text-6xl font-bold leading-tight"
          data-aos="fade-right" data-aos-duration="1200" data-aos-easing="ease-in-out"
          >
            Accessible, <span className="text-blue-800">Trusted</span>,<br /> CUET Medical
          </h1>
          <p className="text-lg py-4 md:pe-20"
          data-aos="fade-right" data-aos-duration="1200" data-aos-easing="ease-in-out"
          >
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            tincidunt, justo in tincidunt luctus, metus tellus ultricies nunc,
            nec vestibulum sapien nunc nec sapien.
          </p>
          <div className="flex gap-5">
            <Button size="lg" className="bg-blue-800 text-white hover:bg-blue-700 shadow-xl">
              <Link href="/login" >Book An Appointment{" "}</Link>
              
            </Button>
            <Button size="lg" variant="secondary">
              Experience Medical Centre <MoveUpRight size={24} />{" "}
            </Button>
          </div>
        </div>
        <div className="flex justify-center data" data-aos="fade-left" data-aos-duration="1500" data-aos-easing="ease-in-out">
           <Image src={img1} alt="img" width={300} height={200} />
        </div>
      </div>

    </div>
        </SwiperSlide>
        <SwiperSlide>
          <div className="">
      <div className="grid grid-cols-1 items-center md:grid-cols-2">
        <div className="">
          <h1 className="text-6xl font-bold leading-tight">
            Optimal <span className="text-blue-800">Health</span>, One Click Away
          </h1>
          <p className="text-lg py-4 md:pe-20">
            Lorem ipsum dolor sit amet, consectetur adipiscing elit. Quisque
            tincidunt, justo in tincidunt luctus, metus tellus ultricies nunc,
            nec vestibulum sapien nunc nec sapien.
          </p>
          <div className="flex gap-5">
            <Button size="lg" className="bg-blue-800 text-white hover:bg-blue-700 shadow-xl">
              Book An Appointment{" "}
            </Button>
            <Button size="lg" variant="secondary">
              See How We Work <MoveUpRight size={24} />{" "}
            </Button>
          </div>
        </div>
        <div className="flex justify-center">
           <Image src={banner} alt="img" width={350} height={210} />
        </div>
      </div>

    </div>
        </SwiperSlide>
     
      </Swiper>
      {/* <h1 className="text-center font-bold">In Collaboration with</h1> */}
      <div className="container py-7">
        <div className="grid grid-cols-5 items-center">
          <div>
            <Image src={cmc} alt="cmc" width={80} height={30} />
          </div>
          <div>
            <Image src={evercare} alt="img" width={90} height={50} />
          </div>
          <div>
            <Image src={dmc} alt="img" width={80} height={30} />
          </div>
          <div>
            <Image src={ctg1} alt="img" width={70} height={30} />
          </div>
          <div>
            <Image src={ctg2} alt="img" width={70} height={30} />
          </div>

        </div>
      </div>
    </>
  )
}

export default Banner
