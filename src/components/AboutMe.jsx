import { useRef, useEffect } from "react";
import { useMediaQuery } from "react-responsive";
import ViewFooter from "./ViewFooter";
import avatarSvg from "../assets/svgs/avatar.svg";
import firstPhoto from "../assets/IMG_5527.heic";
import secondPhoto from "../assets/IMG_9104.heic";
import gsap from "gsap";
import { useGSAP } from "@gsap/react";
import aboutMeAudio from "../assets/About Me - No disk.mp3";

const AboutMe = () => {
    const avatarRef = useRef();
    const frameRef = useRef();
    const textRef = useRef();
    const startRef = useRef();
    const audioRef = useRef();

    const isTallerThan700 = useMediaQuery({ minHeight: 700 });

    useEffect(() => {
        if (audioRef.current) {
            audioRef.current.play();
        }
    }, []);

    useGSAP(() => {
        gsap.from(avatarRef.current, {
            opacity: 0,
            scale: 0,
            duration: 1,
            ease: "elastic.out(1, 0.5)",
        });

        gsap.to(frameRef.current, {
            rotation: 360,
            repeat: -1,
            duration: 2,
            ease: "linear",
            transformOrigin: "50% 50%",
        });

        gsap.from(textRef.current, {
            opacity: 0,
            y: 50,
            duration: 1,
            delay: 0.5,
            stagger: 0.3,
            ease: "power2.out",
        });

        gsap.from(startRef.current, {
            opacity: 0.2,
            scale: 1.5,
            duration: 0.2,
            repeat: -1,
            yoyo: true,
            ease: "power.out",
            delay: 0.8,
        });
    });

    return (
        <div className="flex flex-col h-screen w-full bg-orange-200">
            <audio ref={audioRef} src={aboutMeAudio} />
            <div
                className={`flex flex-col flex-grow justify-center items-center p-4 sm:p-6 md:p-8 lg:p-12 bg-gradient-to-r from-orange-100 to-orange-200 rounded-lg shadow-lg h-full pb-20 sm:pb-36`}
            >
                {/* Marco giratorio y avatar */}
                <div className="relative mb-4 sm:mb-8 flex justify-center items-center gap-2 sm:gap-4">
                    {/* Marco giratorio */}
                    <div
                        ref={frameRef}
                        className={`absolute left-1/2 -translate-x-1/2 w-24 h-24 sm:w-32 sm:h-32 ${
                            isTallerThan700
                                ? "md:w-[16vw] md:h-[16vw]"
                                : "md:w-[23vh] md:h-[23vh]"
                        } rounded-full border-t-4 border-orange-600 flex justify-center items-center`}
                    >
                        {" "}
                    </div>
                    <img
                        src={firstPhoto}
                        alt="Riyad"
                        className={`${
                            isTallerThan700 ? "md:w-[12vw] md:h-[12vw]" : "md:w-[18vh] md:h-[18vh]"
                        } w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover shadow-lg`}
                    />
                    <img
                        src={avatarSvg}
                        alt="RiyadTheCoder avatar"
                        className={`${
                            isTallerThan700 ? "md:w-[14vw]" : "md:w-[20vh]"
                        } w-16 sm:w-24 rounded-full shadow-lg`}
                        ref={avatarRef}
                    />
                    <img
                        src={secondPhoto}
                        alt="Riyad"
                        className={`${
                            isTallerThan700 ? "md:w-[12vw] md:h-[12vw]" : "md:w-[18vh] md:h-[18vh]"
                        } w-16 h-16 sm:w-24 sm:h-24 rounded-full object-cover shadow-lg`}
                    />
                </div>

                {/* Texto de presentación */}
                <div
                    className="text-center font-serif font-semibold text-gray-700 px-4 sm:px-8 md:px-16 lg:px-24 xl:px-32"
                    ref={textRef}
                >
                    <p className="text-lg sm:text-xl md:text-[2vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
                        Hi! My name is{" "}
                        <span className="text-orange-600 animate-pulse">
                            Riyad Bahabry
                        </span>
                        , And I Joined VNN because I was intrested in learning how to make professitional videos using editing
                    </p>
                    <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
                        I hold a{" "}
                        <span className="text-blue-600">
                            and I wanted to use it for
                        </span>{" "}
                        my dream buissness in game development
                    </p>
                    <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
                        Skilled in <span className="text-blue-600">HTML,CSS,JS</span>,{" "}
                        <span className="text-blue-600">Python</span>,
                        and <span className="text-blue-600">APIs</span>, I&apos;m learning C#,C++ as well as video editing{" "}
                        <span className="text-blue-600"> </span> {" "}
                        <span className="text-blue-600"> </span>.
                    </p>
                    <p className="text-base sm:text-lg md:text-[1.5vw] mb-2 sm:mb-4 md:mb-6 leading-relaxed">
                        I adapt quickly, love learning new technologies, and
                        enjoy solving complex challenges.
                    </p>
                    <p className="text-lg sm:text-xl md:text-[2vw] pt-3">
                        <span
                            className="text-slate-600 sm:text-2xl md:text-[2.8vw] font-rodin font-bold animate-pulse"
                            ref={startRef}
                        >
                            Press &quot;Start&quot; to view my Resume.
                        </span>{" "}
                    </p>
                </div>
            </div>

            <div className="mt-auto">
                <ViewFooter />
            </div>
        </div>
    );
};

export default AboutMe;
