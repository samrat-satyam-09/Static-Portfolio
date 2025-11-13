import useFetchData from "@/hooks/useFetchData";
import Head from "next/head";
import { useRouter } from "next/router";
import { Swiper, SwiperSlide } from "swiper/react";
import { FreeMode, Pagination } from "swiper/modules";
import { useRef, useEffect, useState } from "react";
import "swiper/css";
import "swiper/css/free-mode";
import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { a11yDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import remarkGfm from "remark-gfm";
import { ContentCopy } from "@mui/icons-material";

export default function ProjectSlug() {
    const router = useRouter();
    const { slug } = router.query;
    const { alldata } = useFetchData(`/api/projects?slug=${slug}`);

    const createdAtDate =
        alldata && alldata[0]?.createdAt ? new Date(alldata[0].createdAt) : null;

    const formatDate = (date) => {
        if (!date || isNaN(new Date(date).getTime())) return "";
        const options = { day: "numeric", month: "long", year: "numeric" };
        return new Intl.DateTimeFormat("en-GB", options).format(new Date(date));
    };


    const swiperRef = useRef(null);
    const twoTouchActiveRef = useRef(false);
    const startXRef = useRef(0);

    // --- Attach listeners after mount ---
    useEffect(() => {
        const swiperContainer = document.querySelector(".projectslugsliderimg");
        if (!swiperContainer) return;

        const handleTouchStart = (e) => {
            if (e.touches?.length === 2) {
                const [t0, t1] = e.touches;
                startXRef.current = (t0.clientX + t1.clientX) / 2;
                twoTouchActiveRef.current = true;
            } else {
                twoTouchActiveRef.current = false;
            }
        };

        const handleTouchMove = (e) => {
            if (!twoTouchActiveRef.current) return;
            if (e.touches.length !== 2) {
                twoTouchActiveRef.current = false;
                return;
            }

            const [t0, t1] = e.touches;
            const currentX = (t0.clientX + t1.clientX) / 2;
            const deltaX = currentX - startXRef.current;

            const THRESHOLD = 80; // adjust sensitivity (higher = less sensitive)
            if (Math.abs(deltaX) >= THRESHOLD) {
                if (deltaX < 0) swiperRef.current?.slideNext();
                else swiperRef.current?.slidePrev();
                twoTouchActiveRef.current = false; // prevent repeated triggers
            }
        };

        const handleTouchEnd = () => {
            twoTouchActiveRef.current = false;
        };

        // attach
        swiperContainer.addEventListener("touchstart", handleTouchStart, { passive: true });
        swiperContainer.addEventListener("touchmove", handleTouchMove, { passive: true });
        swiperContainer.addEventListener("touchend", handleTouchEnd);

        // cleanup
        return () => {
            swiperContainer.removeEventListener("touchstart", handleTouchStart);
            swiperContainer.removeEventListener("touchmove", handleTouchMove);
            swiperContainer.removeEventListener("touchend", handleTouchEnd);
        };
    }, []);




    const Code = ({ node, inline, className, children, ...props }) => {
        const match = /language-(\w+)./.exec(className || "");

        const [copied, setCopied] = useState(false);

        const handleCopy = () => {
            navigator.clipboard.writeText(children);
            setCopied(true);
            setTimeout(() => {
                setCopied(false);
            }, 3000);
        }

        if (inline) {
            return <code>{children}</code>
        } else if (match) {
            return (
                <div className="syntaxhighlighterbtn" style={{ position: "relative" }}>
                    <SyntaxHighlighter
                        style={a11yDark}
                        language={match[1]}
                        PreTag="pre"
                        {...props}
                        codeTagProps={{ style: { padding: "10px", borderRadius: "5px", overflow: "auto", fontSize: "20px" } }}
                    >
                        {String(children).replace(/\n$/, "")}
                    </SyntaxHighlighter>
                    <button onClick={handleCopy} style={{ position: "absolute", top: "0", right: "0", zIndex: "1", background: "#403e3eff", borderRadius: "5px", border: "none", padding: "10px", fontWeight: "600", color: copied ? "green" : "inherit" }}>
                        {copied ? "Copied" : <span style={{ display: "flex", alignItems: "center", }}><ContentCopy style={{ fontSize: "15px" }} /> Copy</span>}
                    </button>
                </div>
            );
        } else {
            return (
                <code className="md-post-code" {...props}>
                    {children}
                </code>
            )
        }
    }

    return (
        <>
            <Head>
                <title>Soft Coding | {slug}</title>
            </Head>

            <div className="projectslug">
                <div className="projectslugimg">
                    <div className="container">
                        <div className="proslugimg">
                            <img
                                fetchpriority="high"
                                src={alldata && alldata[0]?.images[0]?.url || "/img/noimage.png"}
                                alt={alldata && alldata[0]?.title}
                            />
                        </div>

                        <div className="projectsluginfo">
                            <div className="leftmainproinfo">
                                <h1 className="Text-shadow">{alldata && alldata[0]?.title}</h1>
                                <p>
                                    Here I will apply short description from both side in frontend and
                                    also backend.
                                </p>
                                <a href={alldata && alldata[0]?.livepreview}>Live Preview</a>

                                <div className="blogslugtags">
                                    <div className="blogstegs">
                                        <h2>Tags:</h2>
                                        <div className="flex flex-wrap gap-1">
                                            {alldata &&
                                                alldata[0]?.tags?.map((tag, index) => (
                                                    <span key={index}>{tag}</span>
                                                ))}
                                        </div>
                                    </div>
                                </div>
                            </div>

                            <div className="rightmainproinfo">
                                <div className="rightslugcategory">
                                    <h2>Categories</h2>
                                    <ul className="project-category-list">
                                        {alldata[0]?.projectcategory?.map((cat, index) => (
                                            <li key={index}>{cat}</li>
                                        ))}
                                    </ul>
                                </div>

                                <div>
                                    <h3>Client Name:</h3>
                                    <h2>{alldata && alldata[0]?.client}</h2>
                                </div>
                                <div>
                                    <h3>Creation Date:</h3>
                                    <h2>{formatDate(createdAtDate)}</h2>
                                </div>
                                <div>
                                    <h3>Designed By:</h3>
                                    <h2>Soft Coding Team</h2>
                                </div>
                            </div>
                        </div>

                        {/* Swiper with Two-Finger Slide Support */}
                        <div
                            className="projectslugsliderimg"
                            style={{ touchAction: "pan-y" }}
                        >
                            <Swiper
                                onSwiper={(s) => (swiperRef.current = s)}
                                slidesPerView={"auto"}
                                spaceBetween={30}
                                freeMode={true}
                                grabCursor={true}
                                modules={[FreeMode]}
                                className="mySwiper"
                            >
                                {alldata &&
                                    alldata[0]?.images?.map((image, index) => (
                                        <SwiperSlide key={index} >
                                            <img
                                                style={{ borderRadius: "10px" }}
                                                src={image.url}
                                                alt={`project-image-${index}`}
                                            />
                                        </SwiperSlide>
                                    ))}
                            </Swiper>
                        </div>
                    </div>
                </div>
                <div className="projectslugdescription">
                    <div className="container">
                        <div className="psdescri">
                            <ReactMarkdown
                                remarkPlugins={[remarkGfm]}
                                components={{
                                    code: Code,
                                }}
                            >
                                {alldata[0]?.description}
                            </ReactMarkdown>
                        </div>
                    </div>
                </div>
            </div>
        </>
    );
}
