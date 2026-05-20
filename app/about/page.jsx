"use client"
import {motion} from 'framer-motion'
import {ScrollArea} from "@/components/ui/scroll-area";
import Image from "next/image";
import Stats from "@/components/Stats";
import Info from "@/components/info";
import Journey from "@/components/Journey";
import Skills from "@/components/Skills";
import Blob from "@/components/Blob";
import Socials from "@/components/Socials";

const About = () => {
    return (
        <motion.section
            initial={{opacity: 0}}
            animate={{
                opacity: 1,
                transition: {delay:2.4, duration:0.4, ease:"easeIn"},
            }}
            className="h-screen flex items-center"
        >
            <div className="container mx-auto px-0">
                <div className="flex flex-col xl:flex-row items-center gap-24 w-full h-[540px]">
                    {/*img & social icons*/}
                    <div className=" w-full hidden xl:flex flex-col h-full pt-14 items-start max-w-[430px]
                    relative">
                        <Image
                            src="/assets/avatar.png"
                            width={329}
                            height={496}
                            alt="avatar"
                            className="z-20 relative"
                            />
                        <div className="absolute top-[80px] -left-[80px] z-10">
                            <Blob containerStyles="w-[420px] h-[420px]"/>
                        </div>
                        <div className="w-full h-[60px] absolute left-0 top-[420px] z-30 bg-gradient-to-t from-primary/30 via-primary/10 to-transparent"></div>
                        <Socials containerStyles="flex gap-4 z-40 w-max transform translate x-[30px] mt-6"
                        iconStyles="w-[48px] h-[48px] text-[22px] text-accent hover:text-accent-hover
                        transition-all flex items-center justify-center rounded-full cursor-pointer"/>
                    </div>
                    {/*scroll area*/}
                    <ScrollArea className="w-full h-[680px]">
                       <div>
                           <div className="flex items-center gap-3 mb-4">
                               <div className="w-2 h-2 bg-accent rounded-full"></div>
                               <p>About me</p>
                           </div>
                           <h2 className="h2 mb-6">
                               <span className="text-accent">Ndiwe</span> Mabote
                           </h2>
                           <p className="max-w-[540px] mb-12">
                               I'm a Computer Science Honours graduate with a passion for backend engineering and the kind of problems that live inside distributed systems, APIs, and well-designed databases. My work sits at the intersection of clean code and real-world usefulness , I care about software that actually solves something.
                               {/*My industry foundation comes from building ConTrack, a contract management system for an energy company in Mozambique , replacing spreadsheet chaos with a role-based, full-stack platform that teams relied on daily. That experience taught me more about software in production than any classroom could.<br/><br/>*/}
                               {/*Since then I've expanded into cloud-native development (AWS), concurrent systems in Java and Rust, and I'm currently deepening my Spring Boot expertise to build scalable Java backend services. I'm drawn to backend work because that's where the real architecture lives , the logic, the data, the decisions that hold everything else up.*/}
                           </p>
                           <div className="flex flex-col items-start gap-16">
                               <Stats/>
                               <Info/>
                               <Journey/>
                               <Skills/>
                           </div>
                       </div>
                    </ScrollArea>
                </div>
            </div>
        </motion.section>
    )
}
export default About
