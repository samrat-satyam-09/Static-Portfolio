import Spinner from '@/components/Spinner';
import useFetchData from '@/hooks/useFetchData';
import Head from 'next/head';
import Link from 'next/link';
import { useRouter } from 'next/router';
import { useState } from 'react';

export default function Category() {

    const router = useRouter();
    const { category } = router.query;

    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(10);

    // ⭐ UPDATED: useFetchData will automatically call BASE + "/api/blogs"
    const { alldata, loading } = useFetchData(
        category ? `/api/blogs?blogcategory=${category}` : null
    );

    const filteredBlogs = alldata
        .filter((item) => item.category === item.category)
        .sort((a, b) => new Date(b.createdAt) - new Date(a.createdAt))
        .slice(0, 20);

    const blogCategoryData = [...filteredBlogs].reverse();

    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    const allblog = alldata.length;

    const indexOfFirstBlog = (currentPage - 1) * perPage;
    const indexOfLastBlog = currentPage * perPage;

    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

    const pageNumbers = [];
    for (let i = 1; i <= Math.ceil(allblog / perPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <>
            <Head>
                <title>Blogs | {category}</title>
            </Head>

            <div className="blogcategory">
                <section className="tophero">
                    <div className="container">
                        <div className="toptitle">
                            <div className="toptitlecont flex">
                                <h1>
                                    Category <span style={{ textTransform: "capitalize" }}>{category}</span>
                                </h1>
                            </div>
                        </div>
                    </div>
                </section>

                <section className="latestpostssrc">
                    <div className="container">
                        <div className="border"></div>
                        <div className="latestpostsdata">
                            <div className="fetitle">
                                <h3 style={{ textTransform: "capitalize" }}>{category} Articles:</h3>
                            </div>

                            <div className="latestposts flex">
                                {loading ? (
                                    <Spinner />
                                ) : (
                                    <>
                                        {currentBlogs.filter(blog => blog.isPublished || blog.status === "publish").length === 0 ? (
                                            <div className="noblogfound">
                                                <h3>No blogs found in <span>{category}</span> 😢</h3>
                                                <p>Looks like there are no published blogs right now. Please check back soon!</p>
                                            </div>
                                        ) : (
                                            currentBlogs
                                                .filter(blog => blog.isPublished || blog.status === "publish")
                                                .map((blog) => (
                                                    <div key={blog._id} className="lpost">
                                                        <div className="lpostimg">
                                                            <Link href={`/blogs/${blog.slug}`}>
                                                                <img src={blog.images[0].url} alt={blog.title} />
                                                            </Link>
                                                            <div className="tegs">
                                                                {blog.blogcategory.map((cat) => (
                                                                    <Link href={`/blogs/category/${cat}`} key={cat} className="ai">
                                                                        <span></span>{cat}
                                                                    </Link>
                                                                ))}
                                                            </div>
                                                        </div>

                                                        <div className="lpostinfo">
                                                            <h3>
                                                                <Link href={`/blogs/${blog.slug}`}>{blog.title}</Link>
                                                            </h3>
                                                            <p>
                                                                Lorem ipsum dolor sit amet consectetur adipisicing elit.
                                                                Nostrum, deleniti quas. Maiores illum architecto.
                                                            </p>
                                                            <h4 className="flex">
                                                                <img src="/img/samrat.jpg" alt="Author" />
                                                                by SoftCoding
                                                            </h4>
                                                        </div>
                                                    </div>
                                                ))
                                        )}
                                    </>
                                )}
                            </div>
                        </div>

                        {currentBlogs.length === 0 ? ("") : (
                            <div className="blogspaginationbtn flex flex-center mt-3">
                                <button onClick={() => paginate(currentPage - 1)} disabled={currentPage === 1}>Previous</button>

                                {pageNumbers
                                    .slice(Math.max(currentPage - 3, 0), Math.min(currentPage + 2, pageNumbers.length))
                                    .map(number => (
                                        <button
                                            className={`${currentPage === number ? 'active' : ''}`}
                                            key={number}
                                            onClick={() => paginate(number)}
                                        >
                                            {number}
                                        </button>
                                    ))
                                }

                                <button onClick={() => paginate(currentPage + 1)} disabled={currentBlogs.length < perPage}>Next</button>
                            </div>
                        )}
                    </div>
                </section>
            </div>
        </>
    );
}
