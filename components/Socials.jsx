import {
    BiLogoLinkedin,
    BiLogoGithub,
} from "react-icons/bi";

const socials = [
    {
        icon: <BiLogoLinkedin/>,
        path:"https://www.linkedin.com/in/ndiwe-mabote-56a57b286/",
    },
    {
        icon:<BiLogoGithub/>,
        path:"https://github.com/Ndiwe1803",
    }

]

const Socials = ({containerStyles, iconStyles}) => {
    return (
        <div className={containerStyles}>
            {socials.map((item, index)=> {
                return (
                    <a
                        key={index}
                        href={item.path}
                        target="_blank"
                        rel="noopener noreferrer"
                        className={iconStyles}
                    >
                        {item.icon}
                    </a>
                );
            })}
        </div>
    )
}
export default Socials
