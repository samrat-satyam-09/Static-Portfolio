import Project from "@/components/Project";


export default function Addproject() {

    return <>
        <div className="addblogspage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Add <span>Project</span></h2>
                    <h3>Admin Panel</h3>
                </div>
                <div className="breadcrumb">
                    <img src="/img/project.png" width={60} />
                </div>

            </div>
            <div className="blogsadd">
                <Project />
            </div>
        </div>
    </>
}