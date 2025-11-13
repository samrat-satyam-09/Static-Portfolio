import Dataloading from "@/components/Dataloading";
import useFetchData from "@/hooks/useFetchData";
import { Delete } from "@mui/icons-material";
import PreviewIcon from '@mui/icons-material/Preview';
import Link from "next/link";
import { useState } from "react";

export default function contacts() {

    // pagination
    const [currentPage, setCurrentPage] = useState(1);
    const [perPage] = useState(10);

    // search contacts
    const [searchQuery, setSearchQuery] = useState("");

    // fetch contact data
    const { alldata, loading } = useFetchData("/api/contacts");

    // function to handle page change
    const paginate = (pageNumber) => {
        setCurrentPage(pageNumber);
    };

    // Total number of contacts
    const allblog = alldata.length;

    // filter all data based on search query
    const filteredBlogs =
        searchQuery.trim() === ""
            ? alldata
            : alldata.filter((blog) =>
                blog.title.toLowerCase().includes(searchQuery.toLowerCase())
            );

    // calculate index of the first contact displayed on the current page
    const indexOfFirstBlog = (currentPage - 1) * perPage;
    const indexOfLastBlog = currentPage * perPage;

    // get the current page's contacts
    const currentBlogs = filteredBlogs.slice(indexOfFirstBlog, indexOfLastBlog);

    const publishedblogs = currentBlogs;

    const pageNumbers = [];

    for (let i = 1; i <= Math.ceil(allblog / perPage); i++) {
        pageNumbers.push(i);
    }

    return (
        <>
            <div className="blogpage">
                <div className="titledashboard flex flex-sb">
                    <div>
                        <h2>
                            All <span>Contacts</span>
                        </h2>
                        <h3>ADMIN PANEL</h3>
                    </div>
                    <div className="breadcrumb">
                        <img src="/img/contacts.png" width={60} />
                    </div>
                </div>
                <div className="blogstable">
                    <div className="flex mb-1 gap-2">
                        <h2>Search contact by name:</h2>
                        <input
                            value={searchQuery}
                            onChange={(e) => setSearchQuery(e.target.value)}
                            type="text"
                            placeholder="Search by name..."
                        />
                    </div>
                    <table className="table table-styling">
                        <thead>
                            <tr>
                                <th>S-No</th>
                                <th>Full Name</th>
                                <th>Email</th>
                                <th>Phone No</th>
                                <th>Project</th>
                                <th>See Details</th>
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
                                            <td colSpan="6" className="text-center">
                                                No contacts found!.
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

                                                    <td><h3>{blog.name}</h3></td>
                                                    <td><h3>{blog.email}</h3></td>
                                                    <td><h3>{blog.phone}</h3></td>
                                                    <td><h3>{blog.project[0]}</h3></td>
                                                    <td>
                                                        <h3 className="flex flex-center">{blog.title}</h3>
                                                    </td>
                                                    <td>
                                                        <div className="flex gap-2 flex-center">
                                                            {/* View Contacts */}
                                                            <Link href={`/contacts/view/${blog._id}`}>
                                                                <button title="View Contact">
                                                                    <PreviewIcon />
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
    );
}