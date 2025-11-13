import { PriorityHigh } from "@mui/icons-material";
import axios from "axios";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import LoginLayout from "@/components/LoginLayout";


export default function DeleteProduct() {

    const router = useRouter();

    const { id } = router.query;

    const [productInfo, setProductInfo] = useState(null);

    useEffect(() => {
        if (!id) {
            return;
        } else {
            axios.get('/api/blogs?id=' + id).then(response => {
                setProductInfo(response.data)
            })
        }

    }, [id]);

    function goBack() {
        if (productInfo?.status === "draft") {
            router.push("/admin/blogs/draftblog");
        } else {
            router.push("/admin/blogs");
        }
    }

    // FIXED delete: also respects draft/publish status
    async function deleteBlog() {
        await axios.delete('/api/blogs?id=' + id);
        toast.success("Blog Deleted Successfully");

        if (productInfo?.status === "draft") {
            router.push("/admin/blogs/draftblog");
        } else {
            router.push("/admin/blogs");
        }
    }

    return <>
        <LoginLayout>
            <Head>
                <title>Delete Blog | {productInfo?.title}</title>
            </Head>

            <div className="blogpage">
                <div className="titledashboard flex flex-sb">
                    <div>
                        <h2>Delete Blog - <span style={{ fontSize: "22px" }}>{productInfo?.title}</span></h2>
                        <h3>ADMIN PANEl</h3>
                    </div>
                    <div className="breadcrumb">
                        <span>Delete/</span><img src="/img/blog.png" width={60} />
                    </div>
                </div>
                <div className="deletesec flex flex-center wh_100">

                    <div className="deletecard">
                        <PriorityHigh style={{ fontSize: '65px', color: '#f1044f', border: '5px solid #f1044f', borderRadius: '100%' }} />
                        <h2 className="flex text-center">Are you sure you want to delete this blog?</h2>
                        <p className="cookieDescription">If you delete this blog, it will be deleted permanently!</p>
                        <div className="buttonContainer">
                            <button onClick={deleteBlog} className="acceptButton">Delete</button>
                            <button onClick={goBack} className="declineButton">Cancel</button>
                        </div>
                    </div>
                </div>
            </div>
        </LoginLayout>
    </>
}