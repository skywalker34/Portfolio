import logo from "../assets/vh-logo-white.svg";

function Header() {
    return (
        <header>
            <div className="max-w-7xl mx-auto px-8 py-5 flex items-center justify-between">
                <img src={logo} className="h-10 w-auto" />
                <nav className="flex items-center gap-8">
                    <a href="#projects">Projects</a>
                    <a href="#experience">Experience</a>
                    <a href="#skills">Skills</a>
                    <a href="#education">Education</a>
                    <a href="#contact">Contact</a>
                </nav>
            </div>
        </header>
    );
}

export default Header;