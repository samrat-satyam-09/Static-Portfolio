import Blog from "@/components/Blog";
import Head from "next/head"
import axios from "axios";
import { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import LoginLayout from "@/components/LoginLayout";
import Photo from "@/components/photo";

export default function EditPhoto() {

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

    }, [id])

    return <>
    <LoginLayout>
        <Head>
            <title>Update Photos | {productInfo?.title}</title>
        </Head>

        <div className="blogpage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Edit Photos - <span style={{ fontSize: "22px" }}>{productInfo?.title}</span></h2>
                    <h3>ADMIN PANEl</h3>
                </div>
                <div className="breadcrumb">
                    <span>Edit/</span><img src="/img/images.png" width={60} />
                </div>
            </div>
            <div className="mt-3">
                {
                    productInfo && (
                        <Photo {...productInfo} />
                    )
                }
            </div>
        </div>
        </LoginLayout>
    </>
}
