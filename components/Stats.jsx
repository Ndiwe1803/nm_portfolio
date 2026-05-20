import CountUp from 'react-countup'

const Stats = () => {
    return (
        <div className="flex flex-col xl:flex-row xl:items-center gap-8 xl:gap-12">
            <div className="flex gap-4">
                <div className="text-5xl font-bold text-accent flex">
                    <CountUp end={5} duration={10} delay={2} className="block"/>
                    <div>+</div>
                </div>
                <span>Years <br/> of coding experience
                </span>
            </div>
            <div className="flex gap-4">
                <div className="text-5xl font-bold text-accent flex">
                    <CountUp end={10} duration={15} delay={2} className="block"/>
                    <div>+</div>
                </div>
                <span>Coding <br/> projects
                </span>
            </div>
        </div>


    )
}
export default Stats
