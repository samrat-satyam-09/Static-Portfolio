import ReactMarkdown from "react-markdown";
import MarkdownEditor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import Spinner from "./Spinner";
import { useState } from "react";
import axios from "axios";
import { useRouter } from "next/router";
import { ReactSortable } from "react-sortablejs";
import { Delete } from "@mui/icons-material";
import { toast } from "react-toastify";

export default function Shop({
    _id,
    title: existingTitle,
    slug: existingSlug,
    images: existingImages,
    description: existingDescription,
    afilink: existingAfilink,
    tags: existingTags,
    price: existingPrice,
    status: existingStatus
}) {

    const router = useRouter();

    const [title, setTitle] = useState(existingTitle || "");
    const [slug, setSlug] = useState(existingSlug || "");
    const [images, setImages] = useState(existingImages || []);
    const [description, setDescription] = useState(existingDescription || "");
    const [afilink, setAfilink] = useState(existingAfilink || "");
    const [tags, setTags] = useState(existingTags || []);
    const [price, setPrice] = useState(existingPrice ?? '');
    const [status, setStatus] = useState(existingStatus || "");
    const [isUploading, setIsUploading] = useState(false);

    // For disable button
    const isFormEmpty =
        !title.trim() ||
        !slug.trim() ||
        !afilink.trim() ||
        !description.trim() ||
        tags.length === 0 ||
        price.length === 0 ||
        !status;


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
            toast.success("Image deleted successfully");
        } catch (err) {
            console.error("Error deleting image:", err);
            toast.error("Failed to delete image");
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

        const data = { title, slug, images:dbImages, description, afilink, price, tags, status };

        try {
            // Validate price as integer before proceeding
            const numPrice = Number(price);

            if (!Number.isInteger(numPrice) || numPrice <= 0) {
                toast.error("Price must be a valid positive number!");
                return;
            }

            if (_id) {
                await axios.put("/api/shops", { ...data, _id });
                toast.success("Product updated successfully!");

            } else {
                await axios.post("/api/shops", data);
                toast.success("Product created successfully!");
            }

            if (status === "publish") {
                router.push("/admin/shops");
            } else if (status === "draft") {
                router.push("/admin/shops/draftshop");
            }
        } catch (err) {
            console.error("Error creating/updating product:", err);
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
                    placeholder="Enter product title"
                />
            </div>

            {/* SLUG */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="slug">Slug [SEO friendly url]</label>
                <input
                    value={slug}
                    onChange={handleSlugChange}
                    type="text"
                    id="slug"
                    placeholder="Enter slug url"
                />
            </div>

            {/* PRODUCT AFILATE LINK */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="afilink">Afilate Link</label>
                <input
                    value={afilink}
                    onChange={e => setAfilink(e.target.value)}
                    type="text"
                    id="afilink"
                    placeholder="Enter afilate link"
                />
            </div>

            {/* PRODUCT PRICE */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="price">Price</label>
                <input
                    type="number"
                    value={price}
                    onChange={(e) => {
                        const val = e.target.value;
                        if (/^\d*$/.test(val)) setPrice(val); // allow only digits
                    }}
                    id="price"
                    placeholder="Enter Price"
                    min="1"
                    step="1"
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

            {/* MARKDOWN DESCRIPTION */}
            <div className="description w-100 flex flex-col flex-left mb-2">
                <label htmlFor="description">Product Content</label>
                <MarkdownEditor
                    value={description}
                    onChange={(e) => setDescription(e.text)}
                    style={{ width: "100%", height: "400px" }}
                    renderHTML={(text) => <ReactMarkdown>{text}</ReactMarkdown>}
                />
            </div>

            {/* TAGS */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="tags">Tags</label>
                <select
                    onChange={(e) =>
                        setTags(Array.from(e.target.selectedOptions, (option) => option.value))
                    }
                    value={tags}
                    name="tags"
                    id="tags"
                    multiple
                >
                    <option value="limitededition">Limited Edition</option>
                    <option value="deal">Deal</option>
                    <option value="offer">Offer</option>
                    <option value="electronics">Electronics</option>
                    <option value="gadgets">Gadgets</option>
                    <option value="smartphone">Smartphone</option>
                    <option value="laptop">Laptop</option>
                    <option value="tablet">Tablet</option>
                    <option value="headphones">Headphones</option>
                    <option value="gaming">Gaming</option>
                    <option value="accessories">Accessories</option>
                    <option value="smartwatch">Smartwatch</option>
                    <option value="earphone">Earphone</option>
                    <option value="software">Software</option>
                    <option value="template">Template</option>
                    <option value="apps">Apps</option>
                    <option value="limitedstock">Limited Stock</option>
                    <option value="other">Other</option>
                </select>
            </div>

            {/* STATUS */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="status">Status</label>
                <select
                    onChange={(e) => setStatus(e.target.value)}
                    value={status}
                    name="status"
                    id="status"
                >
                    <option value="">No Select</option>
                    <option value="draft">Draft</option>
                    <option value="publish">Publish</option>
                </select>
            </div>

            {/* SUBMIT */}
            <div className="w-100 mt-5">
                <button
                    disabled={isFormEmpty || isUploading}
                    style={{ opacity: isFormEmpty || isUploading ? 0.5 : 1, cursor: isFormEmpty || isUploading ? "not-allowed" : "pointer" }}
                    type="submit" className="w-100 addwebbtn flex-center">
                    {status === "publish"
                        ? "Publish Product"
                        : status === "draft"
                            ? "Save as Draft"
                            : "Select Status"}
                </button>
            </div>
        </form>
    </>
}

