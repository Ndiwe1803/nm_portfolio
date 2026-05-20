import {
    HiOutlineMail,
    HiOutlinePhone,
    HiOutlineUser,
    HiOutlineLocationMarker} from 'react-icons/hi'

const Info = () => {
    return (
        <div className="flex flex-col gap-6 md:gap-10">
            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-[280px] flex items-start gap-4">
                    <HiOutlineUser className="text-2xl mt-1 text-accent"/>
                    <div>
                        <p className="text-lg">Date of Birth</p>
                        <p> 18 March 2003</p>
                    </div>
                </div>
                <div className="w-[280px] flex items-start gap-4">
                    <HiOutlineMail className="text-2xl mt-1 text-accent"/>
                    <div>
                        <p className="text-lg">Email Address</p>
                        <p>Ndiwemabote.nm@gmail.com</p>
                    </div>
                </div>
            </div>
            <div className="flex flex-col md:flex-row gap-4">
                <div className="w-[280px] flex items-start gap-4">
                    <HiOutlinePhone className="text-2xl mt-1 text-accent"/>
                    <div>
                        <p className="text-lg">Phone</p>
                        <p>(MZ)+258 84 173 2921 <br/>(SA)+27 71 890 0571</p>
                    </div>
                </div>
                <div className="w-[280px] flex items-start gap-4">
                    <HiOutlineLocationMarker className="text-2xl mt-1 text-accent"/>
                    <div>
                        <p className="text-lg">Location</p>
                        <p>Maputo, Mozambique <br/>Pretoria, South Africa</p>
                    </div>
                </div>
            </div>
        </div>
    )
}
export default Info
