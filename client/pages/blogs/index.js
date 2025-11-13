import { Swiper, SwiperSlide } from 'swiper/react';
// Import Swiper styles
import 'swiper/css';
import 'swiper/css/pagination';

// import required modules
import { FreeMode } from 'swiper/modules';
import Head from 'next/head';
import { useState } from 'react';
import useFetchData from '@/hooks/useFetchData';
import Spinner from '@/components/Spinner';
import Link from 'next/link';
import Blogsearch from '@/components/Blogsearch';

export default function blogs() {

    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(10);

    // search blogs
    const [searchQuery, setSearchQuery] = useState("");
    const [searchInput, setSearchInput] = useState(false);

    const handleSearchOpen = () => {
        setSearchInput(!searchInput);
    }

    const handleSearchClose = () => {
        setSearchInput(false);
    }

    // fetch blog data
    const { alldata, loading } = useFetchData("/api/blogs");

    // function to handle page change
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Total number of blogs
    const allblog = alldata.length;

    // filter all data based on search query
    const filteredBlogs =
        searchQuery.trim() === ""
            ? alldata
            : alldata.filter((blog) =>
                blog.title.toLowerCase().includes(searchQuery.toLowerCase())
            );

    // calculate index of the first blog displayed on the current page
    const indexOfFirstBlog = (currentPage - 1) * perPage;
    const indexOfLastBlog = currentPage * perPage;

    // get the current page's blogs
    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

    const publishedData = currentBlogs.filter((ab) => ab.status === "publish");

    const sliderpubData = alldata.filter(ab => ab.status === "publish")

    const pageNumbers = [];

    for (let i = 1; i <= Math.ceil(allblog / perPage); i++) {
        pageNumbers.push(i);
    }

    return <>
        <Head>
            <title>Soft Coding | Blogs</title>
        </Head>
        <div className="blogpage">
            <section className="tophero">
                <div className="container">
                    <div className="toptitle">
                        <div className="toptitlecont flex">
                            <h1>Welcome to <span>Soft Blogs!</span></h1>
                            <p>I am writing about web & mobile development and modern Javascript frameworks. The best articles, links and news releted to web and mobile development.</p>
                            <div className="subemail">
                                <div className="rightslugsearchbar">
                                    <input disabled style={{ cursor: "default" }} onClick={handleSearchOpen} type="text" placeholder="Click on the search button!" />
                                    <button onClick={handleSearchOpen}>Search</button>
                                </div>
                            </div>
                        </div>
                    </div>
                    <div className="featured">
                        <div className="container">
                            <div className="border"></div>
                            <div className="featuredposts">
                                <div className="fetitle flex">
                                    <h3>Featured Posts:</h3>
                                </div>
                                <div className="feposts flex">
                                    <Swiper
                                        slidesPerView={"auto"}
                                        freeMode={true}
                                        spaceBetween={30}
                                        className='mySwiper'
                                        modules={[FreeMode]}
                                    >
                                        {loading ? <Spinner /> : <>
                                            {sliderpubData.slice(0, 6).map((blog) => {
                                                return <SwiperSlide key={blog._id}>
                                                    <div className="fpost" key={blog._id}>
                                                        <Link href={`/blogs/${blog.slug}`}>
                                                            <img src={blog.images[0].url || "/img/noimage.png"} alt={blog.title} />
                                                        </Link>
                                                        <div className='fpostinfo'>
                                                            <div className="tegs flex">
                                                                {blog.blogcategory.map((cat) => {
                                                                    return <Link href={`/blogs/category/${cat}`} className='ai'>
                                                                        <span></span>{cat}</Link>
                                                                })}
                                                            </div>
                                                            <h2>
                                                                <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                                                            </h2>
                                                            <div className='fpostby flex'>
                                                                <img src="/img/samrat.jpg" alt="Author-img" />
                                                                <p>By Soft coding</p>
                                                            </div>
                                                        </div>
                                                    </div>
                                                </SwiperSlide>
                                            })}
                                        </>}
                                    </Swiper>
                                </div>
                            </div>
                        </div>
                    </div>
                </div>
            </section>
            <section className="populartegssec">
                <div className="container">
                    <div className="border"></div>
                    <div className="populartegsdata">
                        <div className="fetitle">
                            <h3>Popular Tags</h3>
                        </div>
                        <div className="poputegs">
                            <Link className='pteg' href="/blogs/category/react-js">
                                <img src="/popularTags/react.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>React Js</div>
                                </div>
                            </Link>
                            <Link className='pteg' href="/blogs/category/next-js">
                                <img src="/popularTags/Next.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>Next Js</div>
                                </div>
                            </Link>
                            <Link className='pteg' href="/blogs/category/node-js">
                                <img src="/popularTags/Node.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>Node Js</div>
                                </div>
                            </Link>
                            <Link className='pteg' href="/blogs/category/linux">
                                <img src="/popularTags/Linux.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>Linux</div>
                                </div>
                            </Link>
                            <Link className='pteg' href="/blogs/category/javascript">
                                <img src="/popularTags/JavaScript.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>JavaScript</div>
                                </div>
                            </Link>
                            <Link className='pteg' href="/blogs/category/tailwind-css">
                                <img src="/popularTags/TailwindCss.png" alt="" />
                                <div className='tegs'>
                                    <div className="apps"><span></span>Tailwind Css</div>
                                </div>
                            </Link>
                        </div>
                    </div>
                </div>
            </section>
            <section className='latestpostsec'>
                <div className="container">
                    <div className="border"></div>
                    <div className="latestpostdata">
                        <h3>Latest Articles:</h3>
                    </div>
                    <div className="latestposts">
                        {loading ? <Spinner /> : <>
                            {publishedData.map((blog) => {
                                return <div key={blog._id} className="lpost">
                                    <div className="lpostimg">
                                        <Link href={`/blogs/${blog.slug}`}>
                                            <img src={blog.images[0].url || "/img/noimage.png"} alt={blog.title} />
                                        </Link>
                                        <div className="tegs">
                                            {blog.blogcategory.map((cat) => {
                                                return <Link href={`/blogs/category/${cat}`} className='ai'>
                                                    <span></span>{cat}</Link>
                                            })}
                                        </div>
                                    </div>
                                    <div className="lpostinfo">
                                        <h3><Link href={`/blogs/${blog.slug}`}>{blog.title}</Link></h3>
                                        <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Nostrum, deleniti quas. Maiores illum architecto.</p>
                                        <h4 className='flex'><img src="/img/samrat.jpg" alt="Author" />by SoftCoding</h4>
                                    </div>
                                </div>
                            })}
                        </>}
                    </div>
                </div>
            </section>
            {/* for pagination */}
            {publishedData.length === 0 ? ("") : (
                <div className="blogspaginationbtn flex flex-center mt-3">
                    <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>Previous</button>
                    {pageNumbers.slice(Math.max(currentPage - 3, 0), Math.min(currentPage + 2, pageNumbers.length)).map(number => (
                        <button className={`${currentPage === number ? 'active' : ''}`} key={number} onClick={() => paginate(number)}>
                            {number}
                        </button>
                    ))}
                    <button onClick={() => paginate(currentPage + 1)} disabled={currentBlogs.length < perPage}>Next</button>
                </div>
            )}
        </div>
        {searchInput ? <Blogsearch cls={handleSearchClose} /> : null}
    </>
}
