"use client"
import { useState } from "react"
import { motion } from 'framer-motion'
import { Swiper, SwiperSlide } from 'swiper/react'
import "swiper/css"
import Image from "next/image"

const projects = [
    {
        id: 1,
        category: "Laravel Project",
        title: "ConTrack",
        description: [
            "Developed ConTrack, a Laravel and SQL-based contract management system for LNG sales and purchase agreements, replacing manual spreadsheets with a secure, role-based solution.",
            "Implemented full-stack CRUD operations, streamlining contract access, collaboration, and data management across departments."
        ],
        image: "/assets/work/thumb1.png",
        tech: ["Laravel", "PHP"]
    },
    {
        id: 2,
        category: "Concurrent Program",
        title: "Concurrent Barber Shop Simulation",
        description: [
            "Implemented a multi-threaded Sleeping Barber simulation in Java to model synchronization and resource sharing.",
            "Used Java concurrency mechanisms to coordinate barbers and customers while ensuring thread safety and preventing race conditions.",
            "Managed shared resources such as waiting seats and tools with proper synchronization to maintain system stability.",
            "Built and managed the project using Maven for dependency management and standardized builds.",
        ],
        image: "/assets/work/thumb6.png",
        tech: ["Java"]
    },
    {
        id: 3,
        category: "AWS Project",
        title: "Cloud Based Diabetes Management System",
        description: ["Developed a cloud-based diabetes management system using C#, Razor Pages, and AWS services. Deployed via\n" +
        "AWS Elastic Beanstalk and AWS Lambda to achieve a scalable, serverless architecture. Implemented secure data handling, patient record management, and responsive web interfaces for effective health data tracking."],
        image: "/assets/work/thumb3.png",
        tech: ["Javascript", "React", "AWS"]
    },
    {
        id: 4,
        category: "Real Time System Project",
        title: "Real-Time Distributed Traffic Simulation and Management System",
        description: [
            "Designed and implemented a distributed system for simulating, analyzing, and managing urban traffic in real time using Rust.",
            "Applied concurrency and asynchronous programming withTokio and Serde for efficient event-driven communication between system components.",
        ],
        image: "/assets/work/thumb7.png",
        tech: ["Rust"]
    },
]

const categories = ["Laravel Project", "Concurrent Program", "AWS Project", "Real Time System Project"]

const Work = () => {
    const [active, setActive] = useState("Laravel Project")

    const activeProjects = projects.filter(p => p.category === active)

    return (
        <motion.section
            initial={{ opacity: 0 }}
            animate={{
                opacity: 1,
                transition: { delay: 2.4, duration: 0.4, ease: "easeIn" },
            }}
            className="min-h-screen flex items-center py-24 xl:py-0"
        >
            <div className="container mx-auto w-full flex flex-col justify-center gap-8 xl:gap-12">
                <h2 className="h2 max-w-[600px]">
                    My Latest <span className="text-accent">Work</span>
                </h2>

                {/* category buttons */}
                {/* category buttons */}
                <div className="grid grid-cols-2 gap-3 xl:flex xl:flex-wrap xl:justify-center">
                    {categories.map(category => (
                        <button
                            key={category}
                            onClick={() => setActive(category)}
                            className={`border h-[48px] px-4 rounded-full text-sm transition-all cursor-pointer
                ${active === category
                                ? "bg-accent border-accent text-white"
                                : "border-white/10 text-white/70 hover:border-accent/50"
                            }`}
                        >
                            {category}
                        </button>
                    ))}
                </div>

                {/* project content */}
                <Swiper key={active}>
                    {activeProjects.map(project => (
                        <SwiperSlide key={project.id}>
                            <div className="flex flex-col xl:flex-row gap-8 xl:gap-12">

                                {/* project info */}
                                <div className="w-full xl:max-w-[400px] flex flex-col gap-4">
                                    <h3 className="h3">{project.title}</h3>

                                    {/* tech stack */}
                                    <div>
                                        <p className="mb-2 text-sm text-white/60">Tech Stack</p>
                                        <ul className="flex flex-wrap gap-2">
                                            {project.tech.map((item, index) => (
                                                <li
                                                    key={index}
                                                    className="bg-[#a883ff]/13 h-[28px] px-[14px] rounded-full text-sm flex items-center"
                                                >
                                                    {item}
                                                </li>
                                            ))}
                                        </ul>
                                    </div>

                                    {/* overview */}
                                    <div className="bg-secondary/40 border border-white/10 rounded-xl p-5">
                                        <p className="text-xs uppercase tracking-widest text-white/40 mb-3">
                                            Overview
                                        </p>
                                        <div className="max-h-44 overflow-y-auto pr-2 scrollbar-thin scrollbar-thumb-accent scrollbar-track-transparent">
                                            <ul className="list-disc pl-5 space-y-2 text-white/70 text-sm leading-relaxed">
                                                {project.description.map((item, index) => (
                                                    <li key={index}>{item}</li>
                                                ))}
                                            </ul>
                                        </div>
                                    </div>
                                </div>

                                {/* project image — desktop only */}
                                {project.image && (
                                    <div className="hidden xl:block relative w-full h-[400px] rounded-lg overflow-hidden bg-white/5">
                                        <Image
                                            src={project.image}
                                            alt={project.title}
                                            fill
                                            className="object-cover"
                                        />
                                    </div>
                                )}

                            </div>
                        </SwiperSlide>
                    ))}
                </Swiper>

            </div>
        </motion.section>
    )
}

export default Work