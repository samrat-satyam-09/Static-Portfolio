import Link from "next/link";
import Head from "next/head";

import ReactMarkdown from 'react-markdown'
import { Prism as SyntaxHighlighter } from 'react-syntax-highlighter';
import { a11yDark } from "react-syntax-highlighter/dist/cjs/styles/prism";
import { useRouter } from "next/router";
import useFetchData from "@/hooks/useFetchData";
import { CalendarMonth, Comment, ContentCopy, Facebook, LinkedIn, Search, WhatsApp, X } from "@mui/icons-material";
import { useEffect, useRef, useState } from "react";
import axios from "axios";
import Spinner from "@/components/Spinner";
import remarkGfm from "remark-gfm";
import Blogsearch from "@/components/Blogsearch";

const BlogPage = () => {

    const router = useRouter();

    const { slug } = router.query; // fetching the slug parameter from router

    // hooks for all data fetching 
    const { alldata } = useFetchData(`/api/blogs`);
    const [searchInput, setSearchInput] = useState(false);

    const handleSearchOpen = () => {
        setSearchInput(!searchInput);
    }

    const handleSearchClose = () => {
        setSearchInput(false);
    }

    const [blogData, setBlogData] = useState({ blog: {}, comments: [] })  // initealize comments as an empty array

    const [newComment, setNewComment] = useState({
        name: "",
        email: "",
        title: "",
        contentpare: "",
        mainComment: true,
        parent: null,
        parentName: "",
    })

    const [loading, setLoading] = useState(true);
    const [error, setError] = useState(null);
    const [messageOk, setMessageOk] = useState('');
    const [copied, setCopied] = useState(false);

    useEffect(() => {
        const fetchBlogData = async () => {
            if (slug) {
                try {
                    const response = await axios.get(`/api/blogs/${slug}`);
                    setBlogData(response.data);
                    setLoading(false);
                } catch (error) {
                    setError("Failed to fetch blog data, please try again later.")
                    setLoading(false);
                }
            }
        };
        fetchBlogData();
    }, [slug]); // fetch data whenever slug changes


    const handleCommentSubmit = async (e) => {
        e.preventDefault();

        // Basic field validation
        const { name, email, title, contentpare } = newComment;

        // Email regex validation
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

        if (!name || !email || !title || !contentpare) {
            setMessageOk(<span style={{ color: "#ec0909ff" }}>⚠ Please fill out all fields before submitting.</span>);
            setTimeout(() => setMessageOk(""), 4000);
            return;
        }

        if (!emailRegex.test(email)) {
            setMessageOk(<span style={{ color: "#f4ec09ff" }}>⚠ Please enter a valid email address.</span>);
            setTimeout(() => setMessageOk(""), 4000);
            return;
        }

        try {
            const response = await axios.post(`/api/blogs/${slug}`, newComment);

            // check if it's reply (nested comment) or root comment
            if (newComment.parent) {
                // Add the new comment to it's parent's children array
                setBlogData(prevData => {
                    const updatedComments = prevData.comments.map(comment => {
                        if (comment._id === newComment.parent) {
                            return {
                                ...comment,
                                children: [...comment.children, response.data]
                            }
                        } else if (comment.children && comment.children.length > 0) {
                            // update children comments
                            return {
                                ...comment,
                                children: updateChildrenComments(comment.children, newComment.parent, response.data)
                            };
                        }
                        return comment;
                    });
                    return {
                        ...prevData,
                        comments: updatedComments
                    }
                })
            } else {
                setBlogData(prevData => ({
                    ...prevData,
                    comments: [response.data, ...prevData.comments]
                }))
            }

            setMessageOk(<span style={{ color: "#118d0aff" }}>✔ Comment added Successfully</span>);
            setTimeout(() => {
                setMessageOk("");
            }, 4000)

            setNewComment({
                name: "",
                email: "",
                title: "",
                contentpare: "",
                mainComment: true,
                parent: null,
                parentName: ""  // reset parent after submission
            })

        } catch (error) {
            setMessageOk(<span style={{ color: "#ef0909ff" }}>❌ Failed to add comment</span>);
            setTimeout(() => {
                setMessageOk("");
            }, 4000)
        }
    }

    const replyFormRef = useRef(null);

    const handleReply = (parentCommentId, parentName) => {
        setNewComment({
            ...newComment,
            parent: parentCommentId,
            parentName: parentName,
            mainComment: false // set mainComment to the false for replies
        })
        if (replyFormRef.current) {
            replyFormRef.current.scrollIntoView({ behavior: "smooth" })
        }
    }

    const handleRemoveReply = () => {
        setNewComment({
            ...newComment,
            parent: null,
            parentName: null,
            mainComment: true  // set mainComment to true
        })
    }

    const updateChildrenComments = (comments, parentId, newComment) => {
        return comments.map(comment => {
            if (comment._id === parentId) {
                // Add new reply to the children array
                return {
                    ...comment,
                    children: [...comment.children, newComment]
                }
            } else if (comment.children && comment.children.length > 0) {
                // Recursively update children array
                return {
                    ...comment,
                    children: updateChildrenComments(comment.children, parentId, newComment)
                }
            }
            return comment;
        })
    }

    if (loading) {
        return (
            <div className="flex flex-center wh_100">
                <Spinner />
            </div>
        )
    }

    if (error) {
        return <p>Error: {error}</p>
    }

    const createdAtDate = blogData && blogData.blog.createdAt ? new Date(blogData && blogData.blog.createdAt) : null;

    // function to format the date as '02/11/2025 10:25 pm'
    const formatDate = (date) => {
        // check if date is valid
        if (!date || isNaN(new Date(date).getTime())) {
            return "";
        }

        const options = {
            day: "numeric",
            month: "long",
            year: "numeric",
        };

        return new Intl.DateTimeFormat("en-GB", options).format(new Date(date));
    };


    const blogUrl = `http://localhost:3000/blogs/${slug}`;

    const handleCopyUrl = (url) => {
        navigator.clipboard.writeText(url)
        setCopied(true);
        setTimeout(() => {
            setCopied(false);
        }, 3000)
    }

    // Social Link sharing with dinamic message
    const shareMsg = `✨ If you're interested in this blog: “🔥 ${blogData.blog?.title?.toUpperCase()} 🔥” Please check it out 👇`;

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
                        codeTagProps={{ style: { padding: "10px", borderRadius: "5px", overflow: "auto" } }}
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


    const renderComments = (comments) => {
        if (!comments) {
            return null; // handle case when comments are not yet lodded
        }
        // create a map to eficently find the children of each comment
        const commentsMap = new Map();
        comments.forEach(comment => {
            if (comment.mainComment) {
                commentsMap.set(comment._id, []);
            }
        });

        // populate children comments into their respective parent
        comments.forEach(comment => {
            if (!comment.mainComment && comment.parent) {
                if (commentsMap.has(comment.parent)) {
                    commentsMap.get(comment.parent).push(comment);
                }
            }
        });

        // render the comments
        return comments.filter(comment => comment.mainComment).map(parentComment => (
            <div className="blogcomment" key={parentComment._id}>
                <h3>{parentComment.name}
                    <span>{new Date(parentComment.createdAt).toLocaleString()}</span>
                </h3>
                <h4>Topics: <span>{parentComment.title}</span></h4>
                <p>{parentComment.contentpare}</p>
                <button
                    onClick={() => handleReply(parentComment._id, parentComment.name)}>➥ Reply</button>
                {parentComment.parent && (
                    <span
                        className="repliedto">Replied to {parentComment.parentName}</span>
                )}

                <div className="children-comments">
                    {commentsMap.get(parentComment._id).map(childComment => (
                        <div className="child-comment" key={childComment._id}>
                            <h3>{childComment.name}
                                <span>{new Date(childComment.createdAt).toLocaleString()}</span>
                                <span>Replied to {childComment.parentName}</span>
                                <h4>Topic: <span>{childComment.title}</span></h4>
                                <p>{childComment.contentpare}</p>
                            </h3>
                        </div>
                    ))}
                </div>

            </div>
        ))
    }


    return (
        <>
            <Head>
                <title>Soft Coding | {blogData.blog?.title}</title>
                <meta property="og:title" content={blogData.blog?.title} />
                <meta property="og:description" content={blogData.blog?.description || "Read this amazing blog on Soft Coding!"} />
                <meta property="og:image" content={blogData.blog?.images?.[0]?.url || "/img/noimage.png"} />
                <meta property="og:url" content={blogUrl} />
                <meta property="og:type" content="article" />
                <meta property="og:site_name" content="Soft Coding" />

                {/* Twitter Card */}
                <meta name="twitter:card" content="summary_large_image" />
                <meta name="twitter:title" content={blogData.blog?.title} />
                <meta name="twitter:description" content={blogData.blog?.description || "Read this amazing blog on Soft Coding!"} />
                <meta name="twitter:image" content={blogData.blog?.images?.[0]?.url || "/img/noimage.png"} />
            </Head>
            <div>
                {blogData && (
                    <div className="blogslugpage">
                        <div className="container">
                            <div className="blogslugpagecont">
                                <div className="leftsitedetails">
                                    <div className="leftbloginfoimg">
                                        <img
                                            src={blogData.blog?.images?.[0]?.url || "/img/noimage.png"}
                                            alt={blogData.blog?.title || "Blog Image"}
                                        />
                                    </div>
                                    <div className="slugbloginfopub">
                                        <div style={{ cursor: "default" }} className="flex gap-1">
                                            <div className="adminslug">
                                                <img src="/img/samrat.jpg" alt="admin" />
                                                <span>Soft Coding</span>
                                            </div>
                                            <div className="adminslug">
                                                <CalendarMonth />
                                                <span>{formatDate(createdAtDate)}</span>
                                            </div>
                                            <div className="adminslug">
                                                <Comment />
                                                <span>Comments ({blogData.comments ? blogData.comments.length : 0})</span>
                                            </div>
                                        </div>
                                        <div className="shareblogslug">
                                            {/* Copy url Botton */}
                                            <div className="ml-2"
                                                title="Copy Url"
                                                onClick={() => handleCopyUrl(blogUrl)}
                                                style={{ cursor: "pointer" }}>
                                                <ContentCopy />
                                                <span
                                                    style={{ color: copied ? "green" : "inherit" }}>{copied ? "Copied" : ""}
                                                </span>
                                            </div>
                                            {/* Facebook */}
                                            <a title="Facebook"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(
                                                    blogUrl
                                                )}&quote=${encodeURIComponent(shareMsg)}`}
                                            >
                                                <Facebook />
                                            </a>

                                            {/* WhatsApp */}
                                            <a title="WhatsApp"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://api.whatsapp.com/send?text=${encodeURIComponent(
                                                    `${shareMsg}\n${blogUrl}`
                                                )}`}
                                            >
                                                <WhatsApp />
                                            </a>

                                            {/* Twitter (X) */}
                                            <a title="Twitter"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://twitter.com/intent/tweet?text=${encodeURIComponent(
                                                    shareMsg
                                                )}&url=${encodeURIComponent(blogUrl)}`}
                                            >
                                                <X />
                                            </a>

                                            {/* LinkedIn */}
                                            <a title="LinkedIn"
                                                target="_blank"
                                                rel="noopener noreferrer"
                                                href={`https://www.linkedin.com/shareArticle?mini=true&url=${encodeURIComponent(
                                                    blogUrl
                                                )}&summary=${encodeURIComponent(shareMsg)}`}
                                            >
                                                <LinkedIn />
                                            </a>
                                        </div>
                                    </div>
                                    <h1>{blogData.blog.title}</h1>
                                    {loading ? <Spinner /> : (
                                        <div className="blogcontent">
                                            <ReactMarkdown
                                                remarkPlugins={remarkGfm}
                                                components={{
                                                    code: Code
                                                }}
                                            >
                                                {blogData.blog.description}
                                            </ReactMarkdown>
                                        </div>
                                    )}


                                    <div className="blogslugtags">
                                        <div className="blogstegs">
                                            <h2>Tags:</h2>
                                            <div className="flex flex-wrap gap-1">
                                                {blogData && blogData.blog.tags.map((cat) => {
                                                    return (
                                                        <span key={cat}>{cat}</span>
                                                    )
                                                })}
                                            </div>
                                        </div>
                                    </div>
                                    <div className="blogusecomments">
                                        <h2>Comments</h2>
                                        {renderComments(blogData.comments)}
                                    </div>
                                    <div className="blogslugcomments" ref={replyFormRef}>
                                        {newComment.parentName && (
                                            <h2>Leave a reply to <span className="perentname">{newComment.parentName} </span>
                                                <button onClick={handleRemoveReply}
                                                    className="removereplybtn"> Remove reply ↩</button>
                                            </h2>
                                        )}
                                        {!newComment.parentName && (
                                            <h2>Leave a reply</h2>
                                        )}
                                        <p>Don't worry, Your email will not be published. Required fields are marked as <span style={{ color: "red" }}>*</span></p>
                                        <form onSubmit={handleCommentSubmit} className="leaveareplyform">
                                            <div className="nameemailcomment">
                                                <div className="formGroup">
                                                    <label htmlFor="name">Name *</label>
                                                    <input
                                                        value={newComment.name}
                                                        onChange={(e) => setNewComment({ ...newComment, name: e.target.value })}
                                                        type="text"
                                                        placeholder="Enter your name" />
                                                </div>
                                                <div className="formGroup">
                                                    <label htmlFor="email">Email *</label>
                                                    <input
                                                        type="email"
                                                        value={newComment.email}
                                                        onChange={(e) => setNewComment({ ...newComment, email: e.target.value })}
                                                        placeholder="Enter your email" />
                                                </div>
                                            </div>
                                            <div className="formGroup">
                                                <label htmlFor="title">Comment Title *</label>
                                                <input
                                                    value={newComment.title}
                                                    onChange={(e) => setNewComment({ ...newComment, title: e.target.value })}
                                                    type="text"
                                                    placeholder="Enter your comment title" />
                                            </div>
                                            <div className="formGroup">
                                                <label htmlFor="comment">Comment *</label>
                                                <textarea
                                                    name=""
                                                    value={newComment.contentpare}
                                                    onChange={(e) => setNewComment({ ...newComment, contentpare: e.target.value })}
                                                    cols={10}
                                                    style={{ resize: "none" }}
                                                    rows={10}
                                                    placeholder="Enter your comments..."
                                                    id="textcomments" />
                                            </div>
                                            <div className="flex gap-2">
                                                <button type="submit">
                                                    {newComment.parent ? "Leave a Reply" : "Leave a Comment"}
                                                </button>
                                                <p>{messageOk}</p>
                                            </div>
                                        </form>
                                    </div>
                                </div>
                                <div className="rightsitedetails">
                                    <div className="rightslugsearchbar">
                                        <input style={{ cursor: "pointer" }} onClick={handleSearchOpen} type="text" placeholder="Search..." />
                                        <button onClick={handleSearchOpen}><Search /></button>
                                    </div>
                                    <div className="rightslugcategory">
                                        <h2>Categories</h2>
                                        <Link href="/blogs/category/react-js">
                                            <ul>
                                                <li>
                                                    React Js
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "react-js"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/node-js">
                                            <ul>
                                                <li>
                                                    Node Js
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "node-js"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/next-js">
                                            <ul>
                                                <li>
                                                    Next Js
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "next-js"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/javascript">
                                            <ul>
                                                <li>
                                                    Javascript
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "javascript"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/sql">
                                            <ul>
                                                <li>
                                                    SQL
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "sql"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/dbms">
                                            <ul>
                                                <li>
                                                    DBMS
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "dbms"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/php">
                                            <ul>
                                                <li>
                                                    PHP
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "php"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/tailwind-css">
                                            <ul>
                                                <li>
                                                    Tailwind Css
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "tailwind-css"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/css">
                                            <ul>
                                                <li>
                                                    Css
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "css"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/react-native">
                                            <ul>
                                                <li>
                                                    React Native
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "react-native"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/c-c++">
                                            <ul>
                                                <li>
                                                    C & C++
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "c-c++"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/python">
                                            <ul>
                                                <li>
                                                    Python
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "python"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/linux">
                                            <ul>
                                                <li>
                                                    Linux
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "linux"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/personal-blogs">
                                            <ul>
                                                <li>
                                                    Personal Blogs
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "personal-blogs"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/exploring-world">
                                            <ul>
                                                <li>
                                                    Exploring World
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "exploring-world"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                        <Link href="/blogs/category/others">
                                            <ul>
                                                <li>
                                                    Others
                                                    <span>(
                                                        {alldata.filter(
                                                            ab =>
                                                                (ab.isPublished || ab.status === "publish") &&
                                                                ab.blogcategory[0] === "others"
                                                        ).length}
                                                        )</span>
                                                </li>
                                            </ul>
                                        </Link>

                                    </div>
                                    <div className="rightrecentpost">
                                        <h2>Recent Post</h2>
                                        {alldata.filter(blog => blog.isPublished || blog.status === "publish").slice(0, 5).map((blog) => {
                                            return (
                                                <Link key={blog._id} href={`/blogs/${blog.slug}`} className="rightrecentp">
                                                    <img src={blog?.images?.[0].url || "/img/noimage.png"} alt={blog?.title || "No title"} />
                                                    <div>
                                                        <h3>{blog.title}</h3>
                                                        <h4 className="mt-1">
                                                            {blog.tags.map((cat) => {
                                                                return (
                                                                    <span key={cat}>{cat}</span>
                                                                )
                                                            })}
                                                        </h4>
                                                    </div>
                                                </Link>
                                            )
                                        })}
                                    </div>
                                </div>
                            </div>
                        </div>
                        {searchInput ? <Blogsearch cls={handleSearchClose} /> : null}
                    </div>
                )}
            </div>
        </>
    );
};

export default BlogPage;
