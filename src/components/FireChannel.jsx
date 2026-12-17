import { FaFire } from "react-icons/fa";

const FireChannel = () => {
    return (
        <div className="rounded-xl border-4 border-transparent p-1 transition-border hover:border-[#00c4ff]">
            <div className="channel-height flex flex-col items-center justify-center gap-3 overflow-hidden rounded-lg bg-gradient-to-br from-red-700 via-orange-600 to-yellow-500 text-white">
                <FaFire
                    aria-hidden="true"
                    className="fire-channel-icon text-7xl text-yellow-200 md:text-[5vw]"
                />
                <span className="px-3 text-center font-rodin text-lg font-bold drop-shadow-md md:text-xl">
                    Return to NASR Studios Home
                </span>
            </div>
        </div>
    );
};

export default FireChannel;
