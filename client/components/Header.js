// "use client"
import { useTheme } from "@/context/ThemeContext";
import { DarkMode, LightMode, MenuOpen } from "@mui/icons-material";
import Link from "next/link";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";


export default function Header() {

    const currentYear = new Date().getFullYear();
    const { theme, toggleTheme } = useTheme();
    const [isSticky, setIsSticky] = useState(false);


    // navlist active
    const router = useRouter();
    const [clicked, setClicked] = useState(false);
    const [activeLink, setActiveLink] = useState("/");

    const handleLinkClick = (link) => {
        setActiveLink(link);
        setClicked(false);
    }

    useEffect(() => {
        // update active link state when the page is reloaded
        setActiveLink(router.pathname);
    }, [router.pathname]);

    // mobile navbar
    const [mobile, setMobile] = useState(false);

    const handleMobileOpen = () => {
        setMobile(!mobile);
    }

    const handelMobileClose = () => {
        setMobile(false);
    }


    useEffect(() => {
        const handleScroll = () => {
            if (window.scrollY > 60) {
                setIsSticky(true);
            } else {
                setIsSticky(false);
            }
        };

        window.addEventListener("scroll", handleScroll);
        return () => window.removeEventListener("scroll", handleScroll);
    }, []);


    return (
        <>
            <header className={isSticky ? "sticky" : ""}>
                <nav className="container flex flex-sb">
                    <div className="logo flex gap-2">
                        <Link href="/">
                            <img src={`/img/${theme === "dark" ? "white" : "logo"}.png`} alt="Logo" />
                        </Link>
                        <h2>Soft Coding</h2>
                    </div>
                    <div className="navlist flex gap-2">
                        <ul className="flex gap-2">
                            <li>
                                <Link href="/"
                                    onClick={() => handleLinkClick("/")}
                                    className={activeLink === "/" ? "active Text-shadow" : ""}>Home</Link>
                            </li>
                            <li>
                                <Link href="/services"
                                    onClick={() => handleLinkClick("/services")}
                                    className={activeLink === "/services" ? "active Text-shadow" : ""} >Services</Link>
                            </li>
                            <li>
                                <Link href="/projects"
                                    onClick={() => handleLinkClick("/projects")}
                                    className={activeLink === "/projects" ? "active Text-shadow" : ""}
                                >Projects</Link>
                            </li>
                            <li>
                                <Link href="/blogs"
                                    onClick={() => handleLinkClick("/blogs")}
                                    className={activeLink === "/blogs" ? "active Text-shadow" : ""}
                                >Blogs</Link>
                            </li>
                            <li>
                                <Link href="/shop"
                                    onClick={() => handleLinkClick("/shop")}
                                    className={activeLink === "/shop" ? "active Text-shadow" : ""}
                                >Shop</Link>
                            </li>
                            <li>
                                <Link href="/gallery"
                                    onClick={() => handleLinkClick("/gallery")}
                                    className={activeLink === "/gallery" ? "active Text-shadow" : ""}
                                >Gallery</Link>
                            </li>
                            <li>
                                <Link href="/contact"
                                    onClick={() => handleLinkClick("/contact")}
                                    className={activeLink === "/contact" ? "active Text-shadow" : ""}
                                >Contact</Link>
                            </li>
                        </ul>
                        <div onClick={toggleTheme}
                            className="darkmodetoggle">
                            {theme === "dark" ? <LightMode /> : <DarkMode />}

                        </div>
                        <button>
                            <Link href="/contact">Hire Me</Link>
                        </button>
                        <div onClick={handleMobileOpen} className="mobiletogglesvg">
                            <MenuOpen />
                        </div>
                    </div>
                    {/* For Mobile Nav Manulist */}
                    <div className={mobile ? "mobilenavlist active" : "mobilenavlist"}>
                        <span onClick={handelMobileClose} className={mobile ? "active" : ""} />
                        <div className="mobilelogo">
                            <img src={`/img/${theme === "dark" ? "white" : "logo"}.png`} alt="logo" />
                            <h2>Soft Coding</h2>
                        </div>
                        <ul onClick={handelMobileClose} className="flex gap-1 flex-col flex-left mt-1">
                            <li>
                                <Link href="/"
                                    onClick={() => handleLinkClick("/")}
                                    className={activeLink === "/" ? "active Text-shadow" : ""}>Home</Link>
                            </li>
                            <li>
                                <Link href="/services"
                                    onClick={() => handleLinkClick("/services")}
                                    className={activeLink === "/services" ? "active Text-shadow" : ""} >Services</Link>
                            </li>
                            <li>
                                <Link href="/projects"
                                    onClick={() => handleLinkClick("/projects")}
                                    className={activeLink === "/projects" ? "active Text-shadow" : ""}
                                >Projects</Link>
                            </li>
                            <li>
                                <Link href="/blogs"
                                    onClick={() => handleLinkClick("/blogs")}
                                    className={activeLink === "/blogs" ? "active Text-shadow" : ""}
                                >Blogs</Link>
                            </li>
                            <li>
                                <Link href="/shop"
                                    onClick={() => handleLinkClick("/shop")}
                                    className={activeLink === "/shop" ? "active Text-shadow" : ""}
                                >Shop</Link>
                            </li>
                            <li>
                                <Link href="/gallery"
                                    onClick={() => handleLinkClick("/gallery")}
                                    className={activeLink === "/gallery" ? "active Text-shadow" : ""}
                                >Gallery</Link>
                            </li>
                            <li>
                                <Link href="/contact"
                                    onClick={() => handleLinkClick("/contact")}
                                    className={activeLink === "/contact" ? "active Text-shadow" : ""}
                                >Contact</Link>
                            </li>
                        </ul>
                        <p>&copy;{currentYear} All rights reserved,<br /><strong>SoftCoding Pvt Ltd.</strong> <br />
                        </p>
                    </div>
                </nav>
            </header>
        </>
    )
}