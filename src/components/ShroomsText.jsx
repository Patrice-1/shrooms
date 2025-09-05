import { GiSuperMushroom } from "react-icons/gi";

const ShroomsText = ({ size ="text-4xl", iconSize = 32}) => {
    return (
        <div className={`flex items-center ${size} font-bold`}>
        <span>SHR</span>
        <GiSuperMushroom size={iconSize}/>
        <GiSuperMushroom size={iconSize}/>
        <span>MS</span>
        </div>
    );
    }

export default ShroomsText;