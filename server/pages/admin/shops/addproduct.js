import Shop from "@/components/Shop";


export default function Addproduct() {

    return <>
        <div className="addblogspage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Add <span>Product</span></h2>
                    <h3>Admin Panel</h3>
                </div>
                <div className="breadcrumb">
                    <img src="/img/shopping.png" width={60} />
                </div>

            </div>
            <div className="blogsadd">
                <Shop />
            </div>
        </div>
    </>
}
