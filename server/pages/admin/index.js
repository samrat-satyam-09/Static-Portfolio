import Head from "next/head";
import { Bar } from "react-chartjs-2";
import { IoHome } from "react-icons/io5";
import {
  Chart as ChartJS,
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend,
} from "chart.js";
import { useEffect, useState } from "react";

// ✔ Register ChartJS once globally — NOT inside component
ChartJS.register(
  BarElement,
  CategoryScale,
  LinearScale,
  Title,
  Tooltip,
  Legend
);

export default function AdminDashboard() {
  const [blogsData, setBlogsData] = useState([]);
  const [projectData, setProjectData] = useState([]);
  const [shopData, setShopData] = useState([]);
  const [photosData, setPhotosData] = useState([]);
  const [loading, setLoading] = useState(true);

  const options = {
    responsive: true,
    plugins: {
      legend: { position: "top" },
      title: { display: true, text: "Blogs created Monthly by Year" },
    },
  };

  useEffect(() => {
    const fetchData = async () => {
      try {
        // ✔ Faster API fetching
        const [blogsRes, projectsRes, shopsRes, photosRes] = await Promise.all([
          fetch("/api/blogs"),
          fetch("/api/projects"),
          fetch("/api/shops"),
          fetch("/api/photos"),
        ]);

        const [blogs, projects, shops, photos] = await Promise.all([
          blogsRes.json(),
          projectsRes.json(),
          shopsRes.json(),
          photosRes.json(),
        ]);

        // ✔ Defensive parsing (works for array or {data: []})
        setBlogsData(blogs.data || blogs);
        setProjectData(projects.data || projects);
        setShopData(shops.data || shops);
        setPhotosData(photos.data || photos);

        setLoading(false);
      } catch (error) {
        console.error("Dashboard Fetch Error:", error);
        setLoading(false);
      }
    };

    fetchData();
  }, []);

  // ------- Monthly Chart Logic -------
  const monthlyData = blogsData
    .filter((blog) => blog.status === "publish")
    .reduce((acc, blog) => {
      const date = new Date(blog.createdAt);
      const year = date.getFullYear();
      const month = date.getMonth();

      acc[year] = acc[year] || Array(12).fill(0);
      acc[year][month]++;

      return acc;
    }, {});

  const currentYear = new Date().getFullYear();
  const years = Object.keys(monthlyData);

  const labels = ["Jan","Feb","Mar","Apr","May","Jun","Jul","Aug","Sep","Oct","Nov","Dec"];

  const datasets = years.map((year) => ({
    label: `${year}`,
    data: monthlyData[year] || Array(12).fill(0),
    backgroundColor:
      Number(year) === currentYear
        ? "rgba(240,16,87,0.8)"
        : `rgba(${Math.random() * 200}, ${Math.random() * 200}, ${Math.random() * 200}, 0.8)`,
  }));

  const chartData = { labels, datasets };

  return (
    <>
      <Head>
        <title>MySpace=[SAMRAT]</title>
        <meta name="description" content="Portfolio/Blog website backend" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
      </Head>

      <div className="dashboard">
        <div className="titledashboard flex flex-sb">
          <div>
            <h2>
              Admin <span>Dashboard</span>
            </h2>
            <h3>ADMIN PANEL</h3>
          </div>
          <div className="breadcrumb">
            <IoHome style={{ fontSize: "50px" }} />
          </div>
        </div>

        {/* Cards */}
        <div className="topfourcards flex flex-sb">
          <div className="four_card">
            <h2>Total Blogs</h2>
            <span>{blogsData.filter((b) => b.status === "publish").length}</span>
          </div>
          <div className="four_card">
            <h2>Total Projects</h2>
            <span>{projectData.filter((p) => p.status === "publish").length}</span>
          </div>
          <div className="four_card">
            <h2>Total Products</h2>
            <span>{shopData.filter((s) => s.status === "publish").length}</span>
          </div>
          <div className="four_card">
            <h2>Gallery Photos</h2>
            <span>{photosData.length}</span>
          </div>
        </div>

        {/* Year Chart */}
        <div className="year_overview flex flex-sb">
          <div className="leftyearoverview">
            <div className="flex flex-sb">
              <h3>Year Overview</h3>
              <ul className="creative-dots">
                <li className="big-dot"></li>
                <li className="semi-big-dot"></li>
                <li className="medium-dot"></li>
                <li className="semi-medium-dot"></li>
                <li className="semi-small-dot"></li>
                <li className="small-dot"></li>
              </ul>
              <h3 className="text-right">
                {blogsData.filter((b) => b.status === "publish").length}/365
                <br />
                <span>Total Published</span>
              </h3>
            </div>

            <Bar data={chartData} options={options} />
          </div>

          {/* Categories */}
          <div className="right_salescont">
            <div>
              <h3>Blogs by Category</h3>
              <ul className="creative-dots">
                <li className="big-dot"></li>
                <li className="semi-big-dot"></li>
                <li className="medium-dot"></li>
                <li className="semi-medium-dot"></li>
                <li className="semi-small-dot"></li>
                <li className="small-dot"></li>
              </ul>
            </div>

            <div className="blogscategory flex flex-center" style={{ width: "100%" }}>
              <table>
                <thead>
                  <tr>
                    <td>Topics</td>
                    <td>Data</td>
                  </tr>
                </thead>

                <tbody>
                  {[
                    "react-js", "node-js", "next-js", "javascript",
                    "sql", "dbms", "php", "tailwind-css", "css",
                    "react-native", "c-c++", "python", "linux",
                    "personal-blogs", "exploring-world", "others",
                  ].map((cat) => (
                    <tr key={cat}>
                      <td>{cat.replace("-", " ").toUpperCase()}</td>
                      <td>
                        {blogsData.filter((b) => b.blogcategory?.[0] === cat).length}
                      </td>
                    </tr>
                  ))}
                </tbody>

              </table>
            </div>
          </div>
        </div>
      </div>
    </>
  );
}
