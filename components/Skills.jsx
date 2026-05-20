import {
    RiReactjsFill,
    RiNextjsFill,
    RiNodejsFill,

} from "react-icons/ri"

import {
    DiPython,
    DiJava,
    DiRust,
    DiLaravel,
    DiPhp,
    DiCss3,
} from "react-icons/di";

import {
    SiCplusplus,
} from "react-icons/si";

import {
    Tooltip,
    TooltipContent,
    TooltipProvider,
    TooltipTrigger,
} from "@/components/ui/tooltip"

const skills = [
    {
        icon: <RiReactjsFill/>,
        name:"React.js",
    },
    {
        icon: <RiNodejsFill/>,
        name:"Node.js",
    },
    {
        icon: <RiNextjsFill/>,
        name:"Next.js",
    },

    {
        icon: <DiPython/>,
        name:"Python",
    },
    {
        icon: <DiJava/>,
        name:"Java",
    },
    {
        icon: <DiRust/>,
        name:"Rust",
    },
    {
        icon: <DiLaravel/>,
        name:"Laravel",
    },

    {
        icon: <DiPhp/>,
        name:"PHP",
    },
    {
        icon: <DiCss3/>,
        name:"CSS",
    },
    {
        icon: <SiCplusplus/>,
        name:"C",
    },


]
const Skills = () => {
    return (
        <div>
            <h2 className="h2 mb-8">
                My<span className="text-accent"> Skills</span>
            </h2>
            <div className="flex flex-wrap gap-6 max-w-sm xl:max-w-none">
                {skills.map((item, index) => {
                    return(
                        <TooltipProvider key={index}>
                            <Tooltip>
                                <TooltipTrigger className="w-16 h-1/6 rounded-full flex items-center justify-center bg-tertiary/70 group">
                                    <div className="text-3xl group-hover:text-accent transition-all duration-300">{item.icon}</div>
                                </TooltipTrigger>
                                <TooltipContent className="bg-black/80 backdrop-blur-sm border-none shadow-lg">
                                    <p className="text-lg">{item.name}</p>
                                </TooltipContent>
                            </Tooltip>
                        </TooltipProvider>
                    );
                })}
            </div>
        </div>
    )
}
export default Skills
