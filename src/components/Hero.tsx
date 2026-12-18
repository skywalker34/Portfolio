import { FaGithub, FaLinkedin } from "react-icons/fa";
import profileImage from "../assets/Me.jpg";
import { MapPin } from "lucide-react";

function Hero() {
    return (
        <section id="hero" className="py-80">
            <div className="max-w-7xl mx-auto px-8">
                <div className="flex flex-col md:flex-row items-center justify-between gap-12">

                    {/* Introduction */}
                    <div className="flex-1">
                        <h1 className="text-6xl font-bold mb-10">
                            Hello there!<br /> I'm Vincent Hsieh
                        </h1>

                        <h2 className="text-2xl text-gray-300 mb-10">
                            Software Developer | Game Developer
                        </h2>

                        <p className="text-xl text-gray-300 leading-relaxed mb-2">
                            Hi, my name is Vincent, a software developer based in Toronto with a background in both web development and game programming.
                            I hold a Bachelor's Degree in Electrical Engineering and an Advanced Diploma in Game Programming.
                        </p>

                        <p className="text-xl text-gray-300 leading-relaxed mb-10">
                            Before moving into games, I spent nearly two years building responsive web applications with Angular and REST APIs,
                            working alongside back-end developers and designers in an Agile development team.
                        </p>

                        <div className="flex items-center justify-between">
                            <div className="flex gap-4">
                                <a
                                    href="https://github.com/skywalker34"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-2 rounded-lg bg-white text-neutral-800 font-semibold hover:bg-gray-300 transition"
                                >
                                    <FaGithub size={20} />
                                    GitHub
                                </a>

                                <a
                                    href="https://www.linkedin.com/in/vincent-hsieh-4552712b0/"
                                    target="_blank"
                                    rel="noopener noreferrer"
                                    className="flex items-center gap-2 px-6 py-2 rounded-lg border border-white text-white font-semibold hover:bg-white hover:text-neutral-800 transition"
                                >
                                    <FaLinkedin size={20} />
                                    LinkedIn
                                </a>
                            </div>
                            <div className="flex items-center gap-1 text-xl">
                                <MapPin size={30} />
                                Toronto, Canada
                            </div>
                        </div>
                    </div>

                    <img
                        src={profileImage}
                        alt="Vincent"
                        className="w-80 h-80 object-cover object-[50%_15%] rounded-full shrink-0"
                    />

                </div>
            </div>
        </section>
    );
}

export default Hero;