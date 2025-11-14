import Dataloading from "@/components/Dataloading";
import useFetchData from "@/hooks/useFetchData";
import DeleteIcon from "@mui/icons-material/Delete";
import EditIcon from "@mui/icons-material/Edit";
import Link from "next/link";
import { useState } from "react";

export default function draftshop() {

    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(7);

    // search products
    const [searchQuery, setSearchQuery] = useState("");

    // fetch product data
    const { alldata, loading } = useFetchData("/api/shops");

    // function to handle page change
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Total number of products
    const allblog = alldata.length;

    // filter all data based on search query
    const filteredBlogs =
        searchQuery.trim() === ""
            ? alldata
            : alldata.filter((blog) =>
                blog.title.toLowerCase().includes(searchQuery.toLowerCase())
            );

    // calculate index of the first product displayed on the current page
    const indexOfFirstBlog = (currentPage - 1) * perPage;
    const indexOfLastBlog = currentPage * perPage;

    // get the current page's product
    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

    const publishedblogs = currentBlogs.filter((ab) => ab.status === "draft");  // for draft

    const pageNumbers = [];

    for (let i = 1; i <= Math.ceil(allblog / perPage); i++) {
        pageNumbers.push(i);
    }

    return <>
        <div className="blogpage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>
                        All Draft <span>Products</span>
                    </h2>
                    <h3>ADMIN PANEL</h3>
                </div>
                <div className="breadcrumb">
                    <img src="/img/shopping.png" width={60} />
                </div>
            </div>
            <div className="blogstable">
                <div className="flex mb-1 gap-2">
                    <h2>Search Product:</h2>
                    <input
                        value={searchQuery}
                        onChange={(e) => setSearchQuery(e.target.value)}
                        type="text"
                        placeholder="Search by title..."
                    />
                </div>
                <table className="table table-styling">
                    <thead>
                        <tr>
                            <th>S-No</th>
                            <th>Image</th>
                            <th>Title</th>
                            <th>Edit/Delete</th>
                        </tr>
                    </thead>
                    <tbody>
                        {loading ? (
                            <>
                                <tr>
                                    <td>
                                        <Dataloading />
                                    </td>
                                </tr>
                            </>
                        ) : (
                            <>
                                {publishedblogs.length === 0 ? (
                                    <tr>
                                        <td colSpan="4" className="text-center">
                                            No products found in draft!.
                                        </td>
                                    </tr>
                                ) : (
                                    publishedblogs.map((blog, index) => {
                                        const firstImage =
                                            blog.images?.[0] &&
                                            (typeof blog.images[0] === "string"
                                                ? blog.images[0]
                                                : blog.images[0]?.url);

                                        return (
                                            <tr key={blog._id}>
                                                <td>{indexOfFirstBlog + index + 1}</td>

                                                <td>
                                                    {firstImage ? (
                                                        <img
                                                            width={180}
                                                            src={firstImage}
                                                            alt={blog.title}
                                                            style={{
                                                                objectFit: "cover",
                                                                borderRadius: "5px",
                                                            }}
                                                        />
                                                    ) : (
                                                        <span>No Image</span>
                                                    )}
                                                </td>

                                                <td>
                                                    <h3 className="flex flex-center">{blog.title}</h3>
                                                </td>

                                                <td>
                                                    <div className="flex gap-2 flex-center">
                                                        {/* Edit Product */}
                                                        <Link href={`/admin/shops/edit/${blog._id}`}>
                                                            <button title="Edit Product">
                                                                <EditIcon />
                                                            </button>
                                                        </Link>

                                                        {/* Delete Product */}
                                                        <Link href={`/admin/shops/delete/${blog._id}`}>
                                                            <button title="Delete Product">
                                                                <DeleteIcon />
                                                            </button>
                                                        </Link>
                                                    </div>
                                                </td>
                                            </tr>
                                        );
                                    })
                                )}
                            </>
                        )}
                    </tbody>
                </table>
                {/* for pagination */}
                {publishedblogs.length === 0 ? ("") : (
                    <div className="blogpagination">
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
        </div>
    </>
}
