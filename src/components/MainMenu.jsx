import EmptyChannel from "./EmptyChannel";
import DiscChannel from "./DiscChannel";
import BannerChannel from "./BannerChannel";
import githubSvg from "../assets/svgs/github.svg";
import linkedinSvg from "../assets/svgs/linkedin.svg";
import { Link } from "react-router-dom";
import { useEffect, useState, useRef } from "react";
import CodeChannel from "./CodeChannel";
import TechnologiesChannel from "./TechnologiesChannel";
import starSvg from "../assets/svgs/star.svg";
import MmFooter from "./MmFooter";
import MmFooterMobile from "./MmFooterMobile";
import { useMediaQuery } from "react-responsive";
import WorkExperienceChannel from "./WorkExperienceChannel";
import FireChannel from "./FireChannel";
import wiiMenuMusic from "../assets/01 Wii Menu.mp3";

export default function MainMenu() {
    const [fadeIn, setFadeIn] = useState(false);
    const isMdOrLarger = useMediaQuery({ minWidth: 768 });
    const audioRef = useRef(null);

    useEffect(() => {
        setFadeIn(true);

        // Play music when component mounts
        if (audioRef.current) {
            audioRef.current.play().catch((error) => {
                console.log("Audio playback failed:", error);
            });
        }

        // Cleanup: stop music when component unmounts
        return () => {
            if (audioRef.current) {
                audioRef.current.pause();
                audioRef.current.currentTime = 0;
            }
        };
    }, []);

    return (
        <div
            className={`mm-striped-bg bg-gray-100 min-h-screen flex flex-col ${
                fadeIn ? "fade-in" : ""
            }`}
        >
            {/* Hidden audio element */}
            <audio
                ref={audioRef}
                src={wiiMenuMusic}
                loop
                preload="auto"
            />

            <div className="flex-grow md:h-[100vh] md:overflow-auto md:pb-0 pb-20">
                <div className="md:flex flex-wrap xl:px-32 md:pt-4 p-3 pt-14 justify-center md:pb-24">
                    <Link to={"/about-me"} className="md:w-1/4 md:p-[0.4vh]">
                        <DiscChannel />
                    </Link>
                    <Link
                        to={"/work-experience"}
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <WorkExperienceChannel />
                    </Link>
                    <Link
                        to={"/technologies-view"}
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <TechnologiesChannel />
                    </Link>
                    <Link
                        to={"https://www.linkedin.com/in/riyad-ahmed-bahabry-1a9447421/"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <BannerChannel
                            image={linkedinSvg}
                            legend={"LinkedIn Profile"}
                            classes={"animate-pulse"}
                        />
                    </Link>
                    <Link
                        to={"https://github.com/bahabryra"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <BannerChannel
                            image={githubSvg}
                            legend={"Github Profile"}
                            classes={"animate-bounce"}
                        />
                    </Link>
                    <Link
                        to={"https://teachu.nasr.studio"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <BannerChannel
                            image={starSvg}
                            legend={"Featured Project"}
                            classes={"animate-spin-slower"}
                        />
                    </Link>
                    <Link
                        to={"https://github.com/bahabryra/vnn-portfolio/tree/main"}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <CodeChannel />
                    </Link>
                    <a
                        href="https://nasr.studio"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="Return to NASR Studios Home"
                        className="md:w-1/4 md:p-[0.4vh]"
                    >
                        <FireChannel />
                    </a>
                    {isMdOrLarger && (
                        <>
                            <div className="md:w-1/4 md:p-[0.4vh]">
                                <EmptyChannel />
                            </div>
                            <div className="md:w-1/4 md:p-[0.4vh]">
                                <EmptyChannel />
                            </div>
                            <div className="md:w-1/4 md:p-[0.4vh]">
                                <EmptyChannel />
                            </div>
                            <div className="md:w-1/4 md:p-[0.4vh]">
                                <EmptyChannel />
                            </div>
                            <div className="md:w-1/4 md:p-[0.4vh]">
                                <EmptyChannel />
                            </div>
                        </>
                    )}
                </div>
            </div>
            <div className="mt-auto">
                {isMdOrLarger ? <MmFooter /> : <MmFooterMobile />}
            </div>
        </div>
    );
}
