import ReactMarkdown from "react-markdown";
import MarkdownEditor from "react-markdown-editor-lite";
import "react-markdown-editor-lite/lib/index.css";
import Spinner from "./Spinner";
import { useState } from "react";
import { toast } from "react-toastify";
import axios from "axios";
import { useRouter } from "next/router";
import { ReactSortable } from "react-sortablejs";
import { Delete } from "@mui/icons-material";

export default function Project({
    _id,
    title: existingTitle,
    slug: existingSlug,
    images: existingImages,
    description: existingDescription,
    client: existingClient,
    projectcategory: existingProjectcategory,
    tags: existingTags,
    livepreview: existingLivepreview,
    status: existingStatus
}) {

    const router = useRouter();

    const [title, setTitle] = useState(existingTitle || "");
    const [slug, setSlug] = useState(existingSlug || "");
    const [images, setImages] = useState(existingImages || []);
    const [description, setDescription] = useState(existingDescription || "");
    const [client, setClient] = useState(existingClient || "");
    const [projectcategory, setProjectcategory] = useState(existingProjectcategory || []);
    const [tags, setTags] = useState(existingTags || []);
    const [livepreview, setLivepreview] = useState(existingLivepreview || "");
    const [status, setStatus] = useState(existingStatus || "");
    const [isUploading, setIsUploading] = useState(false);

    // For disable button
    const isFormEmpty =
        !title.trim() ||
        !slug.trim() ||
        !client.trim() ||
        !description.trim() ||
        projectcategory.length === 0 ||
        tags.length === 0 ||
        livepreview.length === 0 ||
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

        const data = { title, slug, images: dbImages, description, client, projectcategory, tags, livepreview, status };

        try {
            if (_id) {
                await axios.put("/api/projects", { ...data, _id });
                toast.success("Project updated successfully!");
            } else {
                await axios.post("/api/projects", data);
                toast.success("Project created successfully!");
            }

            if (status === "publish") {
                router.push("/admin/projects");
            } else if (status === "draft") {
                router.push("/admin/projects/draftprojects");
            }
        } catch (err) {
            console.error("Error creating/updating project:", err);
            toast.error("Something went wrong. Check console for details.");
        }
    }

    // ------------------ SLUG ------------------
    const handleSlugChange = (e) => {
        const inputValue = e.target.value;
        const newSlug = inputValue.replace(/\s+/g, "-");
        setSlug(newSlug);
    };


    return (
        <form onSubmit={createBlog} className="addWebsiteform">
            {/* TITLE */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="title">Title</label>
                <input
                    value={title}
                    onChange={(e) => setTitle(e.target.value)}
                    type="text"
                    id="title"
                    placeholder="Enter project title"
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

            {/* PROJECT CLIENT */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="client">Client Name</label>
                <input
                    value={client}
                    onChange={e => setClient(e.target.value)}
                    type="text"
                    id="client"
                    placeholder="Enter client name"
                />
            </div>

            {/* PROJECT LIVE PREVIEW */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="livepreview">Live Preview</label>
                <input
                    value={livepreview}
                    onChange={e => setLivepreview(e.target.value)}
                    type="text"
                    id="livepreview"
                    placeholder="Enter Livepreview url"
                />
            </div>

            {/* CATEGORY */}
            <div className="w-100 flex flex-col flex-left mb-2">
                <label htmlFor="category">
                    Select Category [Ctrl + click for multi select]
                </label>
                <select
                    onChange={(e) =>
                        setProjectcategory(
                            Array.from(e.target.selectedOptions, (option) => option.value)
                        )
                    }
                    value={projectcategory}
                    name="category"
                    id="category"
                    multiple
                >
                    <option value="web-development">Web Development</option>

                    <option value="app-development">App Development</option>

                    <option value="machine-learning">Machine Learning / AI</option>

                    <option value="database">Database</option>

                    <option value="backend">BACKEND</option>

                    <option value="frontend">FRONTEND</option>

                    <option value="cybersecurity">Cyber Security</option>

                    <option value="linux">Linux/Unix</option>

                    <option value="other">Others</option>
                </select>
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
                <label htmlFor="description">Project Content</label>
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
                    <option value="appdevelopment">App Development </option>
                    <option value="android">Android</option>
                    <option value="ios">IOS</option>
                    <option value="mobileapp">Mobile App</option>
                    <option value="reactnative">React Native</option>
                    <option value="flutter">Flutter</option>
                    <option value="kotlin">Kotlin</option>
                    <option value="jetpackcompose">Jetpack Compose</option>
                    <option value="firebase">Firebase</option>
                    <option value="mobileui">Mobile UI</option>
                    <option value="pushnotifications">Push Notifications</option>
                    <option value="appdesign">App Design</option>
                    <option value="machinelearning">Machine Learning</option>
                    <option value="deeplearning">Deep Learning</option>
                    <option value="ai">AI</option>
                    <option value="neuralnetworks">Neural Networks</option>
                    <option value="python">Python</option>
                    <option value="tensorflow">Tensorflow</option>
                    <option value="datascience">Data Science</option>
                    <option value="chatbot">Chatbot</option>
                    <option value="database">Database</option>
                    <option value="mongodb">MongoDB</option>
                    <option value="mysql">My SQL</option>
                    <option value="postgresql">PostgreSQL</option>
                    <option value="redis">Redis</option>
                    <option value="firebase">Firebase</option>
                    <option value="nosql">No SQL</option>
                    <option value="dbdesign">DB Design</option>
                    <option value="api">API</option>
                    <option value="restapi">RestAPI</option>
                    <option value="nodejs">Node JS</option>
                    <option value="expressjs">Express Js</option>
                    <option value="nextjs">Next Js</option>
                    <option value="authentication">Authentication</option>
                    <option value="authorization">Authorization</option>
                    <option value="jwt">JWT</option>
                    <option value="server">Server</option>
                    <option value="cloud">Cloud</option>
                    <option value="docker">Docker</option>
                    <option value="html">HTML</option>
                    <option value="css">Css</option>
                    <option value="javascript">Javascript</option>
                    <option value="react">React</option>
                    <option value="vue">Vue</option>
                    <option value="angular">Angular</option>
                    <option value="tailwind-css">Tailwind Css</option>
                    <option value="typescript">Typescript</option>
                    <option value="animation">Animation</option>
                    <option value="systemdesign">System Design</option>
                    <option value="caching">Caching</option>
                    <option value="api-design">API Design</option>
                    <option value="cybersecurity">Cybersecurity</option>
                    <option value="networksecurity">Network Security </option>
                    <option value="encryption">Encryption </option>
                    <option value="firewall">Firewall</option>
                    <option value="websecurity">Websecurity</option>
                    <option value="linux">Linux</option>
                    <option value="securitytools">Security Tools</option>
                    <option value="shellscripting">Shell Scripting</option>
                    <option value="opensource">Open Source</option>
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
                        ? "Publish Project"
                        : status === "draft"
                            ? "Save as Draft"
                            : "Select Status"}
                </button>
            </div>
        </form>
    )
}

