export default function Navbar() {
    return (
        <nav className="navbar" aria-label="Primary navigation">
            <div className="navbar-inner">
                <a className="nav-name" href="#" aria-label="Abdul Rasheed, home">
                    Abdul Rasheed Portfolio
                </a>
                <div className="nav-links">
                    <a href="#projects">Projects</a>
                    <a href="#skills">Skills</a>
                    <a href="#about">About</a>
                    <a className="nav-contact" href="#contact">Contact</a>
                </div>
            </div>
        </nav>
    );
}
