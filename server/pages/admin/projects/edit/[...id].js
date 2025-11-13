import Head from "next/head"
import axios from "axios";
import { useState, useEffect } from "react";
import { useRouter } from 'next/router';
import LoginLayout from "@/components/LoginLayout";
import Project from "@/components/Project";

export default function EditProject() {

    const router = useRouter();

    const { id } = router.query;

    const [productInfo, setProductInfo] = useState(null);

    useEffect(() => {
        if (!id) {
            return;
        } else {
            axios.get('/api/projects?id=' + id).then(response => {
                setProductInfo(response.data)
            })
        }

    }, [id])

    return <>
    <LoginLayout>
        <Head>
            <title>Update Project | {productInfo?.title}</title>
        </Head>

        <div className="blogpage">
            <div className="titledashboard flex flex-sb">
                <div>
                    <h2>Edit Project - <span style={{ fontSize: "22px" }}>{productInfo?.title}</span></h2>
                    <h3>ADMIN PANEl</h3>
                </div>
                <div className="breadcrumb">
                    <span>Edit/</span><img src="/img/project.png" width={60} />
                </div>
            </div>
            <div className="mt-3">
                {
                    productInfo && (
                        <Project {...productInfo} />
                    )
                }
            </div>
        </div>
        </LoginLayout>
    </>
}
