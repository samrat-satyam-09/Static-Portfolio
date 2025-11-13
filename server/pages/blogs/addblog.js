import Blog from "@/components/Blog";


export default function Addblog() {

    return <>
        <div className="addblogspage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Add <span>Blog</span></h2>
                    <h3>Admin Panel</h3>
                </div>
                <div className="breadcrumb">
                    <img src="/img/blog.png" width={60} />
                </div>
                
            </div>
            <div className="blogsadd">
                    <Blog/>
                </div>
        </div>
    </>
}
