import { PriorityHigh } from "@mui/icons-material";
import axios from "axios";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import LoginLayout from "@/components/LoginLayout";

export default function DeleteShops() {

    const router = useRouter();

    const { id } = router.query;

    const [productInfo, setProductInfo] = useState(null);

    useEffect(() => {
        if (!id) {
            return;
        } else {
            axios.get('/api/shops?id=' + id).then(response => {
                setProductInfo(response.data)
            })
        }

    }, [id]);

 function goBack() {
        if (productInfo?.status === "draft") {
            router.push("/admin/shops/draftshop");
        } else {
            router.push("/admin/shops");
        }
    }

    // FIXED delete: also respects draft/publish status
    async function deleteBlog() {
        await axios.delete('/api/shops?id=' + id);
        toast.success("Blog Deleted Successfully");

        if (productInfo?.status === "draft") {
            router.push("/admin/shops/draftshop");
        } else {
            router.push("/admin/shops");
        }
    }

    return <>
    <LoginLayout>
        <Head>
            <title>Delete Product | {productInfo?.title}</title>
        </Head>

        <div className="blogpage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Delete Product - <span style={{ fontSize: "22px" }}>{productInfo?.title}</span></h2>
                    <h3>ADMIN PANEl</h3>
                </div>
                <div className="breadcrumb">
                    <span>Delete/</span><img src="/img/shopping.png" width={60} />
                </div>
            </div>
            <div className="deletesec flex flex-center wh_100">

                <div className="deletecard">
                    <PriorityHigh style={{ fontSize: '65px', color: '#f1044f', border: '5px solid #f1044f', borderRadius: '100%' }} />
                    <h2 className="flex text-center">Are you sure you want to delete this product?</h2>
                    <p className="cookieDescription">If you delete this product, it will be deleted permanently!</p>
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
