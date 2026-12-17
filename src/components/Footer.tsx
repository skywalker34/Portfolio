import { FaGithub, FaLinkedin } from "react-icons/fa";
import { MapPin } from "lucide-react";

function Footer() {
  return (
    <footer className="bg-neutral-900 py-8">
      <div className="max-w-7xl mx-auto px-8">

        <div className="flex flex-col md:flex-row justify-between items-center gap-6">

          {/* Left Side */}
          <div className="text-center md:text-left">
            <h3 className="text-lg font-bold">
              Vincent Hsieh
            </h3>

            <p className="text-sm text-gray-400 mt-1">
              Software Developer | Game Developer
            </p>

            <div className="flex items-center justify-center md:justify-start gap-1 text-sm text-gray-400 mt-2">
              <MapPin size={14} />
              Toronto, Canada
            </div>
          </div>

          {/* Right Side */}
          <div className="flex flex-col items-center md:items-end gap-3">

            <div className="flex gap-4">
              <a
                href="https://github.com/skywalker34"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="GitHub"
                className="hover:text-gray-400 transition"
              >
                <FaGithub size={22} />
              </a>

              <a
                href="https://www.linkedin.com/in/vincent-hsieh-4552712b0/"
                target="_blank"
                rel="noopener noreferrer"
                aria-label="LinkedIn"
                className="hover:text-gray-400 transition"
              >
                <FaLinkedin size={22} />
              </a>
            </div>

            <p className="text-xs text-gray-500">
              © 2026 Vincent. All rights reserved.
            </p>

          </div>

        </div>

      </div>
    </footer>
  );
}

export default Footer;