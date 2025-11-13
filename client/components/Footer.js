import { Facebook, GitHub, Instagram, LinkedIn, X } from "@mui/icons-material";
import Link from "next/link";
import { FaFacebookF, FaGithub, FaTwitter } from "react-icons/fa6";
import { GrLinkedinOption } from "react-icons/gr";
import { LiaBasketballBallSolid } from "react-icons/lia";

export default function Footer() {

    const currentYear = new Date().getFullYear();

    return <>
        <footer className="footer">
            <div className="footersec flex flex-center flex-col gap-2">
                <div className="logo">
                    <Link href={"/"} className="flex gap-1">
                        <img src="/img/logo.png" alt="logo" />
                        <span style={{ fontSize: "20px", fontWeight: "bold" }}>Soft Coding</span>
                    </Link>
                </div>
                <ul className="flex gap-2">
                    <li><Link href="/services">Services</Link></li>
                    <li><Link href="/works">Works</Link></li>
                    <li><Link href="/resume">Resume</Link></li>
                    <li><Link href="/skills">Skills</Link></li>
                    <li><Link href="/contact">Contact</Link></li>
                    <li><Link href="/blogs">Blogs</Link></li>
                    <li><Link href="/testimonials">Testimonials</Link></li>
                    <li><Link href="/privacy">Privacy</Link></li>
                    <li><Link href="/termOfUses">Terms of Uses</Link></li>
                </ul>
                <ul className="hero_social">
                    <li><a href="https://github.com/samrat-satyam-09?tab=repositories" target="_blank"><GitHub /></a></li>
                    <li><a href="https://x.com/samrat_satyam_9" target="_blank"><X /></a></li>
                    <li><a href="https://www.facebook.com/samratsatyam09" target="_blank"><Facebook /></a></li>
                    <li><a href="https://www.instagram.com/samrat_satyam_09/" target="_blank"><Instagram /></a></li>
                    <li><a href="https://www.linkedin.com/in/samrat-satyam-09-/" target="_blank"><LinkedIn /></a></li>
                </ul>
                <div className="copyrights">&copy;{currentYear} All rights reserved, <span><strong>SoftCoding Pvt Ltd.</strong></span>
                </div>
            </div>
        </footer>
    </>
}
