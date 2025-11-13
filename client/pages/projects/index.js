import Spinner from "@/components/Spinner";
import useFetchData from "@/hooks/useFetchData";
import { NorthEast } from "@mui/icons-material";
import Head from "next/head";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function projects() {

    const { alldata, loading } = useFetchData("/api/projects");

    const publishedData = alldata.filter(ab => ab.status === "publish");

    const [selectedCategory, setSelectedCategory] = useState("All");
    const [filteredProjects, setFilteredProjects] = useState([]);

    useEffect(() => {
        // filter projects based on selectedCategory
        if (selectedCategory === "All") {
            setFilteredProjects(alldata.filter(pro => pro.status === "publish"));

        } else {
            setFilteredProjects(alldata.filter(pro => pro.status === "publish" && pro.projectcategory[0] === selectedCategory));
        }
    }, [selectedCategory, alldata])

    return <>
        <Head>
            <title>Soft Coding | {selectedCategory === "All" ? "Projects" : "" || selectedCategory === "web-development" ? "Web Development" : "" || selectedCategory === "app-development" ? "App Development" : "" || selectedCategory === "machine-learning" ? "Machine Learning & AI" : "" || selectedCategory === "database" ? "Database" : "" || selectedCategory === "backend" ? "Backend" : "" || selectedCategory === "frontend" ? "Frontend" : "" || selectedCategory === "linux" ? "Linux" : "" || selectedCategory === "cybersecurity" ? "Cyber Security" : "" || selectedCategory === "other" ? "Others" : ""}</title>
        </Head>
        <div className="projectpage">
            <div className="projects">
                <div className="container">
                    <div className="project_titles">
                        <h2>My Recent Projects</h2>
                        <p>We turn your ideas and goals into a unique web or app project that truly represents your vision and satisfies your needs.</p>
                    </div>
                    <div className="project_buttons">
                        <button onClick={() => setSelectedCategory("All")}
                            className={selectedCategory === "All" ? "active" : ""}><img src="/icons/all-icon.png" width={30} alt="apps" /> All</button>

                        <button onClick={() => setSelectedCategory("web-development")}
                            className={selectedCategory === "web-development" ? "active" : ""}><img src="/icons/website-icon.png" width={30} alt="apps" /> Websites</button>

                        <button onClick={() => setSelectedCategory("app-development")}
                            className={selectedCategory === "app-development" ? "active" : ""}><img src="/icons/apps-icon.png" width={30} alt="apps" /> Apps</button>

                        <button onClick={() => setSelectedCategory("machine-learning")}
                            className={selectedCategory === "machine-learning" ? "active" : ""}><img src="/icons/artificial-intelligence.png" width={30} alt="apps" /> Machine Learning & AI</button>

                        <button onClick={() => setSelectedCategory("database")}
                            className={selectedCategory === "database" ? "active" : ""}><img src="/icons/database-icon.png" width={30} alt="apps" /> Database</button>

                        <button onClick={() => setSelectedCategory("backend")}
                            className={selectedCategory === "backend" ? "active" : ""}><img src="/icons/backend-icon.png" width={30} alt="apps" /> Backend</button>

                        <button onClick={() => setSelectedCategory("frontend")}
                            className={selectedCategory === "frontend" ? "active" : ""}><img src="/icons/frontend-icon.png" width={30} alt="apps" /> Frontend</button>

                        <button onClick={() => setSelectedCategory("linux")}
                            className={selectedCategory === "linux" ? "active" : ""}><img src="/icons/linux-icon.png" width={30} alt="apps" /> Linux</button>

                        <button onClick={() => setSelectedCategory("cybersecurity")}
                            className={selectedCategory === "cybersecurity" ? "active" : ""}><img src="/icons/cyber-security.png" width={30} alt="apps" /> Cyber Security</button>

                        <button onClick={() => setSelectedCategory("other")}
                            className={selectedCategory === "other" ? "active" : ""}><img src="/icons/others-icon.png" width={30} alt="apps" /> Others</button>
                    </div>
                    <div className="projects_cards">
                        {loading ? <div className="flex flex-center wh_50"><Spinner /></div> : (
                            filteredProjects.length === 0 ? (
                                <div className="noblogfound">
                                    <h3>No projects found in {selectedCategory} 😢</h3>
                                    <p>Looks like there are no published projects right now. Please check back soon!</p>
                                </div>
                            ) : (
                                filteredProjects.map((pro) => (
                                    <Link href={`/projects/${pro.slug}`} key={pro._id} className="procard">
                                        <div className="proimgbox">
                                            <img src={pro.images[0].url} alt={pro.title || "Project overview"} />
                                        </div>
                                        <div className="procontentbox">
                                            <h2>{pro.title || "Project title is missing!"}</h2>
                                            <NorthEast />
                                        </div>
                                    </Link>
                                ))
                            )
                        )}
                    </div>
                </div>
            </div>
        </div>
    </>
}

