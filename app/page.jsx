"use client"
import {motion} from "framer-motion";
import {TypeAnimation} from "react-type-animation";
import Blob from "@/components/Blob";
import Image from "next/image";
import {MdArrowOutward} from "react-icons/md";
import {HiOutlinePhone, HiOutlineMail } from "react-icons/hi";
import Socials from "@/components/Socials";
import Pattern from "@/components/Pattern";
import Link from "next/link"

// import avatarImg from "@/public/assets/avatar.png"

const Home = () => {
  return (
      <motion.section
      initial={{opacity: 0}}
      animate={{
        opacity: 1,
        transition: {delay:2.4, duration:0.4, ease:"easeIn"},
      }}
      className="h-screen flex items-center"
      >
          {/*pattern*/}
      <Pattern/>
        <div className="flex flex-col xl:flex-row items-center justify-between w-full">
            <div className="w-full xl:w-[550px] flex flex-col items-center xl:items-start text-center xl:text-left">
                <h1 className="h1 flex-1 mb-[28px]">
                    Hi! My name is Ndiwe Mabote,<br />
                    <TypeAnimation
                        sequence={["Software Engineer", 2000, "Full Stack Engineer", 2000]}
                        wrapper="span"
                        speed={40}
                        className="text-accent"
                        repeat={Infinity}
                        cursor={false}
                        />
                </h1>
                <p className="max-w-[500px] mb-[44px]">
                    I build software that solves real problems. My background is in backend systems  with Java, Rust, Laravel and I'm growing into a full stack engineer. Based in Pretoria, originally from Mozambique, writing code with purpose.
                </p>
                <Link href="/contact" className="btn btn-lg btn-accent mb-16">
                    <div className="flex items-center gap-3">
                        <span>Let's talk.</span>
                        <MdArrowOutward className="text-xl" />
                    </div>
                </Link>
                {/*contact info*/}
                <div>
                    {/*phone*/}
                    <div className="flex items-center gap-4 text-lg">
                        <span className="text-accent">
                            <HiOutlinePhone className="text-xl" />
                        </span>
                        <span>(MZ)+258 84 173 2921 <br/>(SA)+27 71 890 0571</span>
                    </div>
                    {/*mail*/}
                    <div className="flex items-center gap-4 text-lg">
                        <span className="text-accent">
                            <HiOutlineMail className="text-xl" />
                        </span>
                        <span>ndiwesimaomabote@gmail.com</span>
                    </div>
                </div>
                {/*socials*/}
                <Socials containerStyles="flex xl:flex-col gap-6 xl:flex xl:flex
                xl:absolute xl:top-1/2 xl:right-2 xl:transform xl:-translate-x-1/2
                2xl:flex 2xl:absolute 2xl:top-1/2 2xl:right-2 2xl:transform 2xl:-translate-x-1/2
                2xl:-translate-y-1/2 xl:z-30" iconStyles="bg-accent text-white hover:bg-accent-hover transition w-[48px] h-[48px]
                text-[22px] flex items-center justify-center rounded-full cursor-pointer"/>

            </div>
            <div className="hidden xl:block flex-1 relative z-20">
                {/*blob*/}
                <Blob containerStyles ="w-[560px] h-[560px]"/>
                <Image
                    src="/assets/avatar.png"
                    alt=""
                    width={440}
                    height={600}
                    quality={100}
                    className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-[60%]"
                />
            </div>
        </div>
      </motion.section>
  );
};

export default Home;