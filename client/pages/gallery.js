import Spinner from "@/components/Spinner";
import useFetchData from "@/hooks/useFetchData";
import Head from "next/head";
import Link from "next/link";


export default function gallery() {

    const { alldata, loading } = useFetchData("/api/photos")

    return <>
        <Head>
            <title>Soft Coding | Gallery</title>
        </Head>

        <div className="gallerypage">
            <div className="container">
                <div className="gallerytopsec">
                    <div className="topphonesec">
                        <div className="lefttitlesec">
                            <h4>Gallery Photos by&nbsp; <strong>Soft Coding</strong></h4>
                            <h1>SAMRAT <br /> SATYAM</h1>
                            <Link href={"/gallery#galleryimages"}>
                                <button>View more</button>
                            </Link>
                        </div>
                        <div className="rightimgsec">
                            {alldata.length >= 3 && (
                                <>
                                    <img
                                        className="main_img"
                                        src={alldata[alldata.length - 3]?.images?.[0]?.url}
                                        alt={alldata[alldata.length - 3]?.title || "main"}
                                    />
                                    <div className="r_img_top">
                                        {alldata.slice(-2).map((img, index) => (
                                            <img
                                                key={img._id || index}
                                                src={img.images?.[0]?.url}
                                                alt={img.title || `img-${index}`}
                                            />
                                        ))}
                                    </div>
                                </>
                            )}
                        </div>


                    </div>
                </div>
            </div>
            <div id="galleryimages" className="gallerybtmphotos">
                <div className="container">
                    <div className="gbtmtitles text-center">
                        <h3><span>01//</span>OUR PORTFOLIO</h3>
                        <h2>All these photo's are <br /> <span>captured by "SAMRAT"</span></h2>
                    </div>
                    <div className="gallery_image_grid">
                        {loading ? <Spinner /> : (
                            <>
                                {alldata.slice(0, -3).map((photo) => (
                                    <div key={photo._id || photo.title} className="image-item">
                                        <img key={photo} src={photo.images[0]?.url} alt={photo.title} />
                                        <div className="galeryimgiteminfo">
                                            <h2>{photo.title}</h2>
                                            <div className="galleryimginfopara">
                                                <img src="/img/samrat.jpg" alt="" />
                                                <p>By Soft Coding</p>
                                            </div>
                                        </div>
                                    </div>
                                ))}
                            </>
                        )}
                    </div>
                </div>
            </div>
        </div>
    </>
}