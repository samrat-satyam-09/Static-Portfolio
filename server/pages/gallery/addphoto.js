import Photo from "@/components/photo";

export default function addphoto() {

    return <>
        <div className="addblogspage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Add <span>Photos</span></h2>
                    <h3>Admin Panel</h3>
                </div>
                <div className="breadcrumb">
                    <img src="/img/images.png" width={60} />
                </div>

            </div>
            <div className="blogsadd">
                <Photo />
            </div>
        </div>
    </>

}