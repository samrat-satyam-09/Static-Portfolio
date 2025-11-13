import { Check, Close } from "@mui/icons-material";
import Head from "next/head";
import Link from "next/link";

export default function services() {
    return <>
        <Head>
            <title>Services</title>
        </Head>

        <div className="servicespage">
            <div className="topservices">
                <div className="container">
                    <h2>Services by Soft Coding</h2>
                    <p>𝐇ome <span>&gt;</span> 𝑺ervices</p>
                </div>
            </div>
            <div className="centerservices">
                <div className="container">
                    <div className="cservicesbox">
                        <div className="services-container">
                            {/* Web Development */}
                            <div className="csservice">
                                <span>01</span>
                                <div className="service-header">
                                    <h2>Web Development</h2>
                                    <img src="/img/website_icon.svg" alt="Web Development Icon" />
                                </div>
                                <ul>
                                    <li>Lightning-fast performance</li>
                                    <li>Fully responsive design for all devices</li>
                                    <li>SEO-friendly structure</li>
                                    <li>Cross-browser compatibility</li>
                                    <li>Quality assurance & testing</li>
                                    <li>Regular maintenance and updates</li>
                                </ul>
                                <p>
                                    I create modern, scalable, and pixel-perfect websites that deliver smooth
                                    user experiences and drive measurable growth for your business.
                                </p>
                            </div>

                            {/* App Development */}
                            <div className="csservice">
                                <span>02</span>
                                <div className="service-header">
                                    <h2>App Development</h2>
                                    <img src="/icons/apps-icon.png" alt="App Development Icon" />
                                </div>
                                <ul>
                                    <li>Cross-platform native experience</li>
                                    <li>Optimized performance & minimal load time</li>
                                    <li>Interactive and user-friendly UI</li>
                                    <li>Seamless API integration</li>
                                    <li>End-to-end testing & QA</li>
                                    <li>Post-launch updates and support</li>
                                </ul>
                                <p>
                                    From concept to deployment, I craft mobile apps that are fast, intuitive,
                                    and designed to make an impact on every platform.
                                </p>
                            </div>

                            {/* UI/UX Design */}
                            <div className="csservice">
                                <span>03</span>
                                <div className="service-header">
                                    <h2>UI / UX Design</h2>
                                    <img src="/icons/ui-ux.png" alt="UI/UX Design Icon" />
                                </div>
                                <ul>
                                    <li>Research-driven design process</li>
                                    <li>Wireframes, prototypes & user flows</li>
                                    <li>Clean, modern, and accessible layouts</li>
                                    <li>Conversion-optimized interfaces</li>
                                    <li>Consistent brand identity</li>
                                    <li>Ongoing design iteration</li>
                                </ul>
                                <p>
                                    I design user experiences that not only look stunning but also guide
                                    visitors effortlessly toward their goals.
                                </p>
                            </div>

                            {/* Backend Development */}
                            <div className="csservice">
                                <span>04</span>
                                <div className="service-header">
                                    <h2>Backend Development</h2>
                                    <img src="/icons/backend-icon.png" alt="Backend Development Icon" />
                                </div>
                                <ul>
                                    <li>High-performance APIs</li>
                                    <li>Secure authentication & data management</li>
                                    <li>Scalable server architecture</li>
                                    <li>Database optimization</li>
                                    <li>Error monitoring & debugging</li>
                                    <li>Continuous integration & deployment</li>
                                </ul>
                                <p>
                                    I build reliable and scalable backend systems that power your apps and
                                    handle real-world demand with ease.
                                </p>
                            </div>

                            {/* SEO & Optimization */}
                            <div className="csservice">
                                <span>05</span>
                                <div className="service-header">
                                    <h2>SEO & Performance Optimization</h2>
                                    <img src="/icons/seo-performance.png" alt="SEO Optimization Icon" />
                                </div>
                                <ul>
                                    <li>On-page & technical SEO</li>
                                    <li>Core Web Vitals optimization</li>
                                    <li>Page speed enhancement</li>
                                    <li>Image & asset compression</li>
                                    <li>SEO analytics & reporting</li>
                                    <li>Continuous improvement strategy</li>
                                </ul>
                                <p>
                                    I optimize websites to rank higher, load faster, and provide smoother
                                    experiences for users and search engines alike.
                                </p>
                            </div>

                            {/* Maintenance & Support */}
                            <div className="csservice">
                                <span>06</span>
                                <div className="service-header">
                                    <h2>Maintenance & Support</h2>
                                    <img src="/icons/maintainance-support.png" alt="Support Icon" />
                                </div>
                                <ul>
                                    <li>24/7 monitoring & security updates</li>
                                    <li>Regular backups & uptime assurance</li>
                                    <li>Bug fixing & troubleshooting</li>
                                    <li>Feature upgrades & enhancements</li>
                                    <li>Performance checks</li>
                                    <li>Dedicated long-term support</li>
                                </ul>
                                <p>
                                    Keep your website and app running flawlessly with proactive maintenance,
                                    updates, and technical support whenever you need it.
                                </p>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
            <div className="pricingplansec">
                <div className="container">
                    <div className="pricingtitles text-center">
                        <h2><img src="/img/chevron_right.png" alt="" />Pricing & Plans</h2>
                        <h3>Choose a plan that fits your vision —<br /> Let’s bring your dream project to life with reliable quality and transparent pricing.</h3>
                    </div>
                    <div className="pricingcards">
                        {/* For Lite Plan */}
                        <div className="pricingcard">
                            <h4>Lite Plan</h4>
                            <h2>$5.00 /<span>Month</span></h2>
                            <Link href="/contact"><button>Get Start Now</button></Link>
                            <div>
                                <h5>Included in the Lite Plan</h5>
                                <ul>
                                    <li><Check /> Single-page website (HTML, CSS, JS)</li>
                                    <li><Check /> Basic admin dashboard setup</li>
                                    <li><Check /> Responsive design for all devices</li>
                                    <li><Check /> SEO-friendly structure</li>
                                    <li><Check /> Contact form integration</li>
                                    <li><Close /> Free domain connection support</li>
                                    <li><Check /> Performance optimization</li>
                                    <li><Close /> No maintenance in free plan</li>
                                    <li><Close /> SSL, database, and API configuration</li>
                                    <li><Close /> No Deployment assistance</li>
                                    <li><Close /> No any feature updates</li>
                                </ul>
                            </div>
                        </div>
                        {/* For Premium Plan */}
                        <div className="pricingcard">
                            <h4>Premium Plan</h4>
                            <h2>$25.00 / <span>Month</span></h2>
                            <Link href="/contact">
                                <button>Get Started Now</button>
                            </Link>
                            <div>
                                <h5>Perfect choice for indivisual</h5>
                                <ul>
                                    <li><Check /> Multi-page dynamic website (React / Next.js)</li>
                                    <li><Check /> Full admin dashboard (CRUD functionality)</li>
                                    <li><Check /> API integration (Node.js / Express / MongoDB or MySQL)</li>
                                    <li><Check /> Responsive design & mobile optimization</li>
                                    <li><Check /> SEO + analytics setup</li>
                                    <li><Check /> Domain & hosting setup support</li>
                                    <li><Check /> Security & performance optimization</li>
                                    <li><Check /> 24/7 developer support for 6 month</li>
                                    <li><Check /> Free updates & bug fixes</li>
                                    <li><Check /> Deployment assistance (Vercel / Render / Netlify)</li>
                                </ul>
                            </div>
                        </div>
                        {/* For Lifetime Plan */}
                        <div className="pricingcard">
                            <h4>Lifetime Plan</h4>
                            <h2>$25.00 / <span>One-Time</span></h2>
                            <Link href="/contact">
                                <button>Get Started Now</button>
                            </Link>
                            <div>
                                <h5>Everything You’ll Unlock for a Lifetime</h5>
                                <ul>
                                    <li><Check /> Complete full-stack web solution (Next.js + Node.js + Role based Auth)</li>
                                    <li><Check /> Custom admin dashboard with analytics</li>
                                    <li><Check /> Native Android app integration (React Native)</li>
                                    <li><Check /> Unlimited pages & scalability</li>
                                    <li><Check /> Premium SEO + speed optimization</li>
                                    <li><Check /> Lifetime free maintenance & support</li>
                                    <li><Check /> Free hosting & deployment setup</li>
                                    <li><Check /> SSL, database, and API configuration</li>
                                    <li><Check /> Unlimited feature updates</li>
                                    <li><Check /> Priority support with direct contact access</li>
                                </ul>
                            </div>
                        </div>

                    </div>
                </div>
            </div>
        </div>
    </>
}
