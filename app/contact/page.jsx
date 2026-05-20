"use client"
import {motion} from 'framer-motion'
import {Label} from "@/components/ui/label";
import {Input} from "@/components/ui/input";
import{Textarea} from "@/components/ui/textarea";
import emailjs from '@emailjs/browser'
import { useRef } from 'react'

// inside your component:

import{
    Select,
    SelectContent,
    SelectItem,
    SelectValue,
    SelectTrigger,

} from "@/components/ui/select";


import {HiOutlineMapPin, HiOutlineArrowLongRight} from 'react-icons/hi2';
import{HiOutlinePhone, HiOutlineMail} from 'react-icons/hi';

const Contact = () => {
    const formRef = useRef()

    const handleSubmit = (e) => {
        e.preventDefault()
        emailjs.sendForm(
            'service_k1hrmqt',
            'template_mbmzh3c',
            formRef.current,
            'jCr6aaeKct8077MK_'
        )
            .then(() => alert('Message sent!'))
            .catch(() => alert('Something went wrong, try again.'))
    }

    return (
        <motion.section
        initial={{opacity: 0}}
        animate={{
            opacity: 1,
            transition: {delay:2.4, duration:0.4, ease:"easeIn"},
        }}
        className="h-screen flex items-center py-24 xl:py-0"
        >
           <div className="container mx-auto w-full h-full flex flex-col items-center
           xl:justify-center xl:overflow-hidden scrollbar scrollbar-thumb-accent
           scrollbar-track-accent/5 overflow-y-scroll xl:overflow-y-visible">
               <div className="w-full">
                   <div className="flex flex-col xl:flex-row gap-6">
                       {/*info text*/}
                       <div className="flex-1 xl:w-[600px] flex flex-col gap-12">
                           <div>
                               <h2 className="h2 mb-6">
                                   Get In <span className="text-accent">Touch</span>
                               </h2>
                               <p className="max-w-[460px]">
                                   Whether you've got a role in mind, a project to build, or just want to connect, my inbox is open. I'm currently looking for backend or full stack engineering opportunities, so if something clicks, let's talk.
                                   Drop me a message and I'll get back to you.
                               </p>
                           </div>
                           {/*info*/}
                           <div className="flex flex-col gap-8 mb-6 xl:mb-0">
                               {/*phone ZA*/}
                               <div className="flex items-center gap-4 text-lg">
                                   <span className="text-accent">
                                       <HiOutlinePhone className="text-2xl" />
                                   </span>
                                   <span>+27 71 890 0571 <span className="text-accent">(ZA)</span></span>
                               </div>
                               {/*phone MZ*/}
                               <div className="flex items-center gap-4 text-lg">
                                   <span className="text-accent">
                                       <HiOutlinePhone className="text-2xl" />
                                   </span>
                                   <span>+258 87 173 0571 <span className="text-accent">(MZ)</span> </span>
                               </div>
                               {/*Email*/}
                               <div className="flex items-center gap-4 text-lg">
                                   <span className="text-accent">
                                       <HiOutlineMail className="text-2xl" />
                                   </span>
                                   <span>ndiwesimaomabote@gmail.com</span>
                               </div>
                               {/*Location*/}
                               <div className="flex items-center gap-4 text-lg">
                                   <span className="text-accent">
                                       <HiOutlineMapPin className="text-2xl" />
                                   </span>
                                   <span>50, Zanie Street, Newmark Estate, Silverlakes Road, Hazeldean, 0081, Gauteng, South Africa</span>
                               </div>
                           </div>
                       </div>

                       {/*form*/}
                       <div className="flex-1">
                           <form
                               ref={formRef} onSubmit={handleSubmit}
                               className="flex flex-col gap-6 items-start"
                           >
                               <div className="flex flex-col xl:flex-row gap-6 w-full">
                                   {/*first and last name*/}
                                   <div className="w-full">
                                       <Label htmlFor="name">
                                           Firstname<span className="text-accent">*</span>
                                       </Label>
                                       <Input
                                           id="firstname"
                                           name="firstname"
                                           placeholder="First name"
                                           required/>
                                   </div>
                                   <div className="w-full">
                                       <Label htmlFor="lastname">
                                           Lastname<span className="text-accent">*</span>
                                       </Label>
                                       <Input
                                           id="lastname"
                                           name="lastname"
                                           placeholder="Last name"
                                           required/>
                                   </div>
                               </div>
                               {/*email*/}
                               <div className="w-full">
                                   <Label htmlFor="name">
                                       Email <span className="text-accent">*</span>
                                   </Label>
                                   <Input
                                       id="Email"
                                       name="Email"
                                       placeholder="youremail@gmail.com"
                                       required/>
                               </div>
                               {/*select*/}
                               <div className="w-full">
                                   <Label htmlFor="name">I'm Interested in <span className="text-accent">*</span></Label>
                                   <Select name="service" required>
                                       <SelectTrigger
                                           id="service"
                                           className="w-full !h-12 bg-white/5 border-white/10 px-4"
                                       >
                                           <SelectValue placeholder="Choose here"/>
                                       </SelectTrigger>
                                       <SelectContent className="bg-black border-white/20">
                                           <SelectItem value="softdev">Software Development</SelectItem>
                                           <SelectItem value="frontdev">FrontEnd Development</SelectItem>
                                           <SelectItem value="backdev">Backend Development</SelectItem>
                                       </SelectContent>
                                   </Select>
                               </div>
                               <div className="w-full">
                                   <Label htmlFor="name">
                                       Message <span className="text-accent">*</span>
                                   </Label>
                                   <Textarea id="message" name="message" placeholder="Write your message..."
                                   className="min-h-[160px] bg-white/5 Oborder-white/10
                                   focus-visible:border-accent focus-visible:ring-accent
                                   focus-visible:ring-[1px] resize-none p-4 selection:bg-accent
                                   placeholder:text-white/50"/>
                               </div>
                               <button type="submit" className="btn btn-lg btn-accent">
                                   <div className="flex items-center gap-3">
                                       <span className="font-medium">Send message</span>
                                       <HiOutlineArrowLongRight className="text-xl" />
                                   </div>
                               </button>
                           </form>
                       </div>
                   </div>
               </div>
           </div>
        </motion.section>
    )
}
export default Contact
