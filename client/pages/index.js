import { CalendarMonth, CloudDownload, Facebook, GitHub, Instagram, LinkedIn, LocationOn, NorthEast, School, WorkspacePremium } from "@mui/icons-material";
import Head from "next/head";
import Link from "next/link";
import XIcon from '@mui/icons-material/X';
import { useEffect, useState } from "react";
import Spinner from "@/components/Spinner";
import useFetchData from "@/hooks/useFetchData";

export default function Home() {

  // Active service background
  const [activeIndex, setActiveIndex] = useState(0);

  const handleHover = (index) => {
    setActiveIndex(index);
  }

  const handleMouseOut = () => {
    setActiveIndex(0);    // set the first item as active when mouse leaves
  }


  // services data
  const services = [
    {
      title: "Web Development",
      description: "I am very good in web development offering services, I offer reliable web development services to generate the most remarkable results which your business need."
    },
    {
      title: "Mobile Development",
      description: "Experienced mobile developer offering innovative solutions. Proficient in creating high-performance, user-centric mobile apps. Expertise in iOS, Android, and cross-platform development."
    },
    {
      title: "Digital Marketing(SEO)",
      description: "My digital marketing services will take your business to the next level, we offer remarkable digital marketing strategies that drives traffic to your website, your business, and improves your brand awareness to potential customers."
    },
    {
      title: "Content Creator",
      description: "Passionate photographer and videographer capturing moments with creativity. Transforming visions into visual stories. Expert in visual storytelling, skilled in both photography and videography to deliver captivating content."
    }
  ];

  const [loading, setLoading] = useState(true);
  const [alldata, setAlldata] = useState([]);
  const [allwork, setAllwork] = useState([]);
  const [selectedCategory, setSelectedCategory] = useState("All");
  const [filteredProjects, setFilteredProjects] = useState([]);

  useEffect(() => {
    const fetchData = async () => {
      try {
        const [projectResponse, blogsResponse] = await Promise.all([
          fetch("/api/projects"),
          fetch("/api/blogs")
        ])

        const projectData = await projectResponse.json();
        const blogsData = await blogsResponse.json();

        setAlldata(projectData);
        setAllwork(blogsData);
      } catch (error) {
        console.log("Error fetching in data", error);
      } finally {
        setLoading(false);
      }
    }

    fetchData();

  }, [])

  useEffect(() => {
    // filter projects based on selectedCategory
    if (selectedCategory === "All") {
      setFilteredProjects(alldata.filter(pro => pro.status === "publish"));

    } else {
      setFilteredProjects(alldata.filter(pro => pro.status === "publish" && pro.projectcategory[0] === selectedCategory));
    }
  }, [selectedCategory, alldata])

  const handleCategoryChange = (category) => {
    setSelectedCategory(category);
  }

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

  return (
    <>
      <Head>
        <title>Soft Coding {selectedCategory === "web-development" ? "| Web Development" : "" || selectedCategory === "app-development" ? "| App Development" : "" || selectedCategory === "machine-learning" ? "| Machine Learning & AI" : "" || selectedCategory === "database" ? "| Database" : "" || selectedCategory === "backend" ? "| Backend" : "" || selectedCategory === "frontend" ? "| Frontend" : "" || selectedCategory === "linux" ? "| Linux" : "" || selectedCategory === "cybersecurity" ? "| Cyber Security" : "" || selectedCategory === "other" ? "| Others" : ""}</title>
        <meta name="description" content="vbmcoder - Personal Portfolio" />
        <meta name="viewport" content="width=device-width, initial-scale=1" />
        <link rel="shortcut icon" type="image/png" href="/favicon.png" />
      </Head>

      {/* hero section */}
      <section className="hero">
        <div className="intro_text">
          <svg viewBox="0 0 1320 300">
            <text x="50%" y="50%" textAnchor="middle" className="animate-stroke">Hi</text>
          </svg>
        </div>
        <div className="container">
          <div className="flex w-100">
            <div className="heroinfoleft">
              <span className="hero_sb_title Text-shadow" data-aos='fade-right'>I'm Satyam</span>
              <h1 className="hero_title">Web Developer & <br />
                <span className="typed-text">App Developer</span>
              </h1>
              <div className="hero_img_box heroimgbox">
                <img src="/img/me.png" alt="my-image" />
              </div>
              <div className="lead">Full-stack developer & university student building seamless, human-focused experiences that connect thousands through clean design and smart code.</div>
              <div className="hero_btn_box">
                <a href="https://bit.ly/47BULQb" target="_blank" rel="noopener noreferrer" className="download_cv"><CloudDownload /> Download CV</a>
                <ul className="hero_social">
                  <li><a href="https://x.com/samrat_satyam_9" target="_blank"><XIcon /></a></li>
                  <li><a href="https://www.instagram.com/samrat_satyam_09/?hl=en" target="_blank"><Instagram /></a></li>
                  <li><a href="https://www.facebook.com/samratsatyam09" target="_blank"><Facebook /></a></li>
                  <li><a href="https://www.linkedin.com/in/samrat-satyam-09-/" target="_blank"><LinkedIn /></a></li>
                  <li><a href="https://github.com/samrat-satyam-09?tab=repositories" target="_blank"><GitHub /></a></li>
                </ul>
              </div>
            </div>
            {/* Right side image section */}
            <div className="heroimageright">
              <div className="hero_img_box">
                <img src="/img/me.png" alt="my-self" />
              </div>
            </div>
          </div>
          <div className="funfect_area flex flex-sb">
            <div className="funfect_item">
              <h3>2+</h3>
              <h4>Month of<br />Experience as an Intern <br />(Acmegrade)</h4>
            </div>
            <div className="funfect_item">
              <h3>3+</h3>
              <h4>Projects<br />Completed</h4>
            </div>
            <div className="funfect_item">
              <h3>1+</h3>
              <h4>Live Deployed<br />Applications</h4>
            </div>
            <div className="funfect_item">
              <h3>∞</h3>
              <h4>Ideas<br />in Progress</h4>
            </div>
          </div>
        </div>
      </section>

      {/* Services */}
      <section className="services">
        <div className="container">
          <div className="services_titles">
            <h2><img width={40} src="/icons/services-icon.png" alt="my-skills" /> My Quality Services</h2>
            <p>We put your ideas and thus your wises in the form of a unique web project that inspires me and my clients.</p>
          </div>
          <div className="services_menu">
            {services.map((service, index) => (
              <div key={index}
                className={`services_item ${activeIndex === index ? "sactive" : ""}`}
                onMouseOver={() => handleHover(index)}
                onMouseOut={handleMouseOut}
              >
                <div className="left_s_box">
                  <span>0{index + 1}</span>
                  <h3>{service.title}</h3>
                </div>
                <div className="right_s_box">
                  <p>{service.description}</p>
                </div>
                <NorthEast />
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Projects */}
      <section className="projects">
        <div className="container">
          <div className="project_titles">
            <h2><img width={40} src="/icons/work-icon.png" alt="my-skills" /> My Recent Work</h2>
            <p>I transform complex user experience challenges into clean, efficient, and user-focused digital solutions that connect people through technology.</p>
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
                filteredProjects.slice(0, 4).map((pro) => (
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
      </section>

      {/* Educational Qulification & Experience */}
      <section className="exstudy">
        <div className="container flex flex-left flex-sb">
          {/* Educational Qulification */}
          <div className="education">
            <div className="experience_title flex gap-1">
              <School />
              <h2>My Education</h2>
            </div>
            <div className="exper_cards">
              <div className="exper_card">
                <span>2018 - 2019 &nbsp;[10th]-BSEB</span>
                <h3>R J M High School.</h3>
                <p className="flex"><LocationOn />(Manjhaul, Begusarai)</p>
                <p>Marks: 65%</p>
              </div>
              <div className="exper_card">
                <span>2019 - 2021 &nbsp;[12th]-BSEB</span>
                <h3 className="flex">R J M High School.</h3>
                <p className="flex"><LocationOn />(Manjhaul, Begusarai)</p>
                <p>Marks: 55%</p>
              </div>
              <div className="exper_card">
                <span>2021 - 2024 &nbsp;[Graduation]</span>
                <h3 className="flex">Quantum University.</h3>
                <p className="flex"><LocationOn />(Roorkee, Uttrakhand)</p>
                <p>Overoll Marks:&nbsp; 6.1 CGPA</p>
              </div>
              <div className="exper_card">
                <span>2025 - Ongoing &nbsp;[Post Graduation]</span>
                <h3 className="flex">Lovely Professional University.</h3>
                <p className="flex"><LocationOn />(Phagwara, Punjab)</p>
                <p>Overall Marks:&nbsp; Marks's not be declared yet!</p>
              </div>
            </div>
          </div>

          {/* Exprience Section */}
          <div className="experience">
            <div className="experience_title flex gap-1">
              <WorkspacePremium />
              <h2>My Experience</h2>
            </div>
            <div className="exper_cards">
              <div className="exper_card">
                <span>N/A</span>
                <h3>Null</h3>
                <p>Null</p>
              </div>
              <div className="exper_card">
                <span>N/A</span>
                <h3>Null</h3>
                <p>Null</p>
              </div>
              <div className="exper_card">
                <span>N/A</span>
                <h3>Null</h3>
                <p>Null</p>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* My Skills */}
      <section className="myskills">
        <div className="container">
          <div className="myskills_title">
            <h2><img width={40} src="/icons/skills-icon.png" alt="my-skills" /> My Skills</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Reiciendis,a officiis odio sunt tempore asperiores labore, quod velit praesentium!</p>
          </div>
          <div className="myskils_cards">
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/python.png" alt="python" />
                <h3>10%</h3>
              </div>
              <p className="text-center">Python</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/popularTags/Next.png" alt="next js" />
                <h3>70%</h3>
              </div>
              <p className="text-center">Next Js</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/react.svg" alt="react js" />
                <h3>75%</h3>
              </div>
              <p className="text-center">React Js</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/mongodb.svg" alt="mongodb" />
                <h3>85%</h3>
              </div>
              <p className="text-center">MongoDB</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/redux.svg" alt="redux" />
                <h3>45%</h3>
              </div>
              <p className="text-center">Redux</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/js.svg" alt="javascript" />
                <h3>65%</h3>
              </div>
              <p className="text-center">Javascript</p>
            </div>
            <div className="mys_card">
              <div className="mys_inner">
                <img src="/img/nodejs.png" alt="node" />
                <h3>55%</h3>
              </div>
              <p className="text-center">Node Js</p>
            </div>
          </div>
        </div>
      </section>

      {/* Recent Blogs */}
      <section className="recentblogs">
        <div className="container">
          <div className="myskills_title">
            <h2>Recent Blogs</h2>
            <p>Lorem ipsum dolor sit amet consectetur adipisicing elit. Non quos mollitia cupiditate repellat quo minima, fuga rem.</p>
          </div>
          <div className="recent_blogs">
            {allwork.slice(0, 3).map((blog) => {
              return <Link href={`/blogs/${blog.slug}`}
                key={blog._id} className="re_blog">
                <div className="re_blogimg">
                  <img src={blog.images[0].url || "/img/noimage.png"} alt={blog.title} />
                  <span>{blog.blogcategory[0]}</span>
                </div>
                <div className="re_bloginfo">
                  <div className="re_topdate flex gap-1">
                    <div className="res_date">
                      <CalendarMonth /> <span>{formatDate(new Date(blog.createdAt))}</span>
                    </div>
                  </div>
                  <h2>{blog.title}</h2>
                </div>
              </Link>
            })}
          </div>
        </div>
      </section>

    </>
  );
}
