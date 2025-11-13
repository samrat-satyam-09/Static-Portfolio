import "react-markdown-editor-lite/lib/index.css";
import Spinner from "./Spinner";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/router";
import { ReactSortable } from "react-sortablejs";
import { Delete } from "@mui/icons-material";

export default function Photo({
    _id,
    title: existingTitle,
    slug: existingSlug,
    images: existingImages,
}) {

    const router = useRouter();

    const [title, setTitle] = useState(existingTitle || "");
    const [slug, setSlug] = useState(existingSlug || "");
    const [images, setImages] = useState(existingImages || []);
    const [isUploading, setIsUploading] = useState(false);

    // For disable button
    const isFormEmpty =
        !title.trim() ||
        !slug.trim() ||
        images.length === 0;


    // ------------------ IMAGE UPLOAD ------------------
    async function uploadImages(e) {
        const files = e.target?.files;
        if (!files || files.length === 0) {
            toast.error("No files selected for upload.");
            return;
        }

        setIsUploading(true);
        const promises = [];

        for (const file of files) {
            const formData = new FormData();
            formData.append("file", file);

            promises.push(
                axios.post("/api/upload", formData).then(res => {
                    const uploadedImages = res.data.links.map(link => {
                        if (typeof link === "string") {
                            return { url: link, public_id: link, chosen: false, selected: false };
                        }
                        return { ...link, chosen: false, selected: false };
                    });
                    setImages(prev => [...prev, ...uploadedImages]);
                })
            );
        }

        try {
            await Promise.all(promises);
            toast.success("Images uploaded successfully!");
        } catch (err) {
            console.error("Image upload error:", err);
            toast.error("Error uploading images.");
        } finally {
            setIsUploading(false);
        }
    }

    // ------------------ IMAGE DELETE ------------------
    async function handleDeleteImage(index) {
        const image = images[index];

        try {
            // Delete from Cloudinary
            await axios.post("/api/deleteImage", { public_id: image.public_id });

            // Remove from frontend only
            setImages(prev => prev.filter((_, i) => i !== index));
            toast.success("Image deleted successfully!");
        } catch (err) {
            console.error("Error deleting image:", err);
            toast.error("Failed to delete image!");
        }
    }

    // ------------------ IMAGE SORTING ------------------
    function updateImagesOrder(newOrder) {
        setImages(newOrder);
    }

    // ------------------ BLOG CREATE / UPDATE ------------------
    async function createBlog(e) {
        e.preventDefault();

        if (isUploading) {
            toast.error("Please wait for uploads to finish before saving.");
            return;
        }

        // Only send needed fields to DB
        const dbImages = images.map(img => ({
            url: img.url,
            public_id: img.public_id,
            chosen: img.chosen
        }));

        const data = { title, slug, images: dbImages };

        try {
            if (_id) {
                await axios.put("/api/photos", { ...data, _id });
                toast.success("Gallery updated successfully!");
            } else {
                await axios.post("/api/photos", data);
                toast.success("Gallery created successfully!");
            }

            router.push("/admin/gallery");

        } catch (err) {
            console.error("Error creating/updating Gallery:", err);
            toast.error("Something went wrong. Check console for details.");
        }
    }

    // ------------------ SLUG ------------------
    const handleSlugChange = (e) => {
        const inputValue = e.target.value;
        const newSlug = inputValue.replace(/\s+/g, "-");
        setSlug(newSlug);
    };

    return <>

        <form onSubmit={createBlog} className="addWebsiteform">
            {/* TITLE */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="title">Title</label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    type="text"
                    id="title"
                    placeholder="Enter photos title"
                />
            </div>

            {/* SLUG */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="slug">Slug url for photo's</label>
                <input
                    value={slug}
                    onChange={handleSlugChange}
                    type="text"
                    id="slug"
                    placeholder="Enter slug url"
                />
            </div>



            {/* IMAGE UPLOAD */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="images">
                    Images [First image is thumbnail, Drag & Drop supported]
                </label>
                <input
                    onChange={uploadImages}
                    type="file"
                    id="fileInput"
                    accept="image/*"
                    multiple
                />
                {isUploading && (
                    <div className="w-100 flex mt-1 flex-center">
                        <Spinner /> Uploading...
                    </div>
                )}
            </div>

            {/* IMAGE PREVIEW / SORTABLE */}
            {!isUploading && (
                <div className="flex">
                    <ReactSortable
                        list={Array.isArray(images) ? images : []}
                        setList={updateImagesOrder}
                        animation={200}
                        className="flex gap-1"
                    >
                        {images?.map((img, index) => (
                            <div key={img.public_id || index} className="uploadedimg">
                                <img className="object-cover" src={img.url} alt={`Image ${index + 1}`} />
                                <div className="deleteimg">
                                    <button type="button" onClick={() => handleDeleteImage(index)}>
                                        <Delete />
                                    </button>
                                </div>
                            </div>
                        ))}
                    </ReactSortable>
                </div>
            )}


            {/* SUBMIT */}
            <div className="w-100 mt-5">
                <button
                    disabled={isFormEmpty || isUploading}
                    style={{ opacity: isFormEmpty || isUploading ? 0.5 : 1, cursor: isFormEmpty || isUploading ? "not-allowed" : "pointer" }}
                    type="submit" className="w-100 addwebbtn flex-center">
                    Save File
                </button>
            </div>
        </form>

    </>
}

