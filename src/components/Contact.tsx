import { FaGithub, FaLinkedin } from "react-icons/fa";
import { Mail } from "lucide-react";
import { useState } from "react";

function Contact() {
    const [copied, setCopied] = useState(false);

    const email = "vincenthsieh34@gmail.com";

    const copyEmail = async () => {
        try {
            await navigator.clipboard.writeText(email);
            setCopied(true);

            setTimeout(() => {
                setCopied(false);
            }, 2000);
        } catch (error) {
            console.error("Failed to copy email:", error);
        }
    };

    return (
        <section id="contact" className="py-40">
            <div className="max-w-7xl mx-auto px-8 text-center">

                <h2 className="text-4xl font-bold mb-6">
                    Let's Work Together
                </h2>

                <p className="text-gray-300 text-lg mb-8">
                    Interested in working together or have a question?
                    Feel free to reach out.
                </p>

                <button
                    onClick={copyEmail}
                    className="inline-block bg-white text-neutral-800 font-semibold px-8 py-3 rounded-lg hover:bg-gray-300 transition"
                >
                    {copied ? "Email Copied!" : "Get in Touch"}
                </button>

                <div className="flex justify-center gap-6 mt-8">
                    <a href="https://github.com/skywalker34"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="GitHub"
                        className="hover:text-gray-400 transition">
                        <FaGithub size={30} />
                    </a>

                    <a href="https://www.linkedin.com/in/vincent-hsieh-4552712b0/"
                        target="_blank"
                        rel="noopener noreferrer"
                        aria-label="LinkedIn"
                        className="hover:text-gray-400 transition">
                        <FaLinkedin size={30} />
                    </a>

                    <button
                        onClick={copyEmail}
                        aria-label="Copy email"
                        title="Copy email"
                        className="hover:text-gray-400 transition"
                    >
                        <Mail size={30} />
                    </button>
                </div>

            </div>
        </section>
    );
}

export default Contact;