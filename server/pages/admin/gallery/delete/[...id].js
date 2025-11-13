import { PriorityHigh } from "@mui/icons-material";
import axios from "axios";
import Head from "next/head";
import { useRouter } from "next/router";
import { useEffect, useState } from "react";
import { toast } from "react-toastify";
import LoginLayout from "@/components/LoginLayout";

export default function DeletePhoto() {

    const router = useRouter();

    const { id } = router.query;

    const [productInfo, setProductInfo] = useState(null);

    useEffect(() => {
        if (!id) {
            return;
        } else {
            axios.get('/api/photos?id=' + id).then(response => {
                setProductInfo(response.data)
            })
        }

    }, [id]);


    function goBack() {
        router.push("/admin/gallery");
    }

    async function deleteBlog() {
        await axios.delete('/api/photos?id=' + id);
        toast.success("Photos Deleted Successfully");
        goBack();
    }

    return <>
    <LoginLayout>
        <Head>
            <title>Delete Photos | {productInfo?.title}</title>
        </Head>

        <div className="blogpage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Delete Photos - <span style={{ fontSize: "22px" }}>{productInfo?.title}</span></h2>
                    <h3>ADMIN PANEl</h3>
                </div>
                <div className="breadcrumb">
                    <span>Delete/</span><img src="/img/images.png" width={60} />
                </div>
            </div>
            <div className="deletesec flex flex-center wh_100">

                <div className="deletecard">
                    <PriorityHigh style={{ fontSize: '65px', color: '#f1044f', border: '5px solid #f1044f', borderRadius: '100%' }} />
                    <h2 className="flex text-center">Are you sure you want to delete this Photo's?</h2>
                    <p className="cookieDescription">If you delete this photos, it will be deleted permanently!</p>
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