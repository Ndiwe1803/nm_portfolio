"use client"
import {motion} from 'framer-motion'
import{Swiper, SwiperSlide} from "swiper/react";
import{Pagination} from "swiper/modules";

import "swiper/css"
import "swiper/css/pagination"

import Image from "next/image";
import {MdOutlineArrowOutward, MdArrowRightAlt} from "react-icons/md";

const services =[
    {
        icon:"/assets/services/design.svg",
        href:"",
        title:"Software Development"

    },
    {
        icon:"/assets/services/frontend.svg",
        href:"",
        title:"Frontend Development"

    },
    {
        icon:"/assets/services/backend.svg",
        href:"",
        title:"Backend Development"

    },

]

const Services = () => {
    return (
        <motion.section
        initial={{opacity: 0}}
        animate={{
            opacity: 1,
            transition: {delay:2.4, duration:0.4, ease:"easeIn"},
        }}
        className="h-screen flex items-center">
            <div className="container mx-auto w-full flex flex-col gap-16">
                {/*text*/}
                <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-8">
                    {/*Headline*/}
                    <h2 className="h2 max-w-[480px] text-left xl:mb-8">
                        Custom <span className="text-accent">Web Solutions</span> to Boost Your Business
                    </h2>
                </div>
                {/*{slider}*/}
                <div className="overflow-hidden w-full">
                    <Swiper
                    spaceBetween={30}
                    slidesPerView={1.1}
                    breakpoints={{
                        640: {slidesPerView:2},
                        1024: {slidesPerView:3},
                    }}
                    modules={[Pagination]}
                    pagination={{clickable:true, dynamicBullets:true}}
                    className="h-[320px]">
                        {services.map((item, index) => {
                            return (
                                <SwiperSlide key={index}>
                                    <div className="bg-secondary/90 w-full h-[284px]
                                    rounded-[20px] px-[30px] py-[40px] flex flex-col justify-between">
                                        <div>
                                            <Image src={item.icon} width={48} height={48} alt="" />
                                        </div>
                                        <h5 className="text-[22px] font-medium max-w-[240px]">
                                            {item.title}
                                        </h5>
                                    </div>
                            </SwiperSlide>
                            );
                        })}
                    </Swiper>
                </div>
            </div>
        </motion.section>
    )
}
export default Services
