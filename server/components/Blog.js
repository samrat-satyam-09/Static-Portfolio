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

export default function Blog({
  _id,
  title: existingTitle,
  slug: existingSlug,
  images: existingImages,
  description: existingDescription,
  blogcategory: existingBlogCategory,
  tags: existingTags,
  status: existingStatus
}) {

  const router = useRouter();

  const [title, setTitle] = useState(existingTitle || "");
  const [slug, setSlug] = useState(existingSlug || "");
  const [images, setImages] = useState(existingImages || []);
  const [description, setDescription] = useState(existingDescription || "");
  const [blogcategory, setBlogCategory] = useState(existingBlogCategory || []);
  const [tags, setTags] = useState(existingTags || []);
  const [status, setStatus] = useState(existingStatus || "");
  const [isUploading, setIsUploading] = useState(false);

  const isFormEmpty =
    !title.trim() ||
    !slug.trim() ||
    !description.trim() ||
    blogcategory.length === 0 ||
    tags.length === 0 ||
    !status;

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

  async function handleDeleteImage(index) {
    const image = images[index];

    try {
      await axios.post("/api/deleteImage", { public_id: image.public_id });
      setImages(prev => prev.filter((_, i) => i !== index));
      toast.success("Image deleted successfully!");
    } catch (err) {
      console.error("Error deleting image:", err);
      toast.error("Failed to delete image!");
    }
  }

  function updateImagesOrder(newOrder) {
    setImages(newOrder);
  }

  async function createBlog(e) {
    e.preventDefault();

    if (isUploading) {
      toast.error("Please wait for uploads to finish before saving.");
      return;
    }

    const dbImages = images.map(img => ({
      url: img.url,
      public_id: img.public_id,
      chosen: img.chosen
    }));

    const data = { title, slug, images: dbImages, description, blogcategory, tags, status };

    try {
      if (_id) {
        await axios.put("/api/blogs", { ...data, _id });
        toast.success("Blog updated successfully!");
      } else {
        await axios.post("/api/blogs", data);
        toast.success("Blog created successfully!");
      }

      // FIXED ADMIN ROUTES (ONLY CHANGE)
      if (status === "publish") {
        router.push("/admin/blogs");
      } else if (status === "draft") {
        router.push("/admin/blogs/draftblog");
      }

    } catch (err) {
      console.error("Error creating/updating blog:", err);
      toast.error("Something went wrong. Check console for details.");
    }
  }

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
          placeholder="Enter blog title"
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

      {/* CATEGORY */}
      <div className="w-100 flex flex-col flex-left mb-2">
        <label htmlFor="category">Select Category [Ctrl + click for multi select]</label>
        <select
          onChange={(e) =>
            setBlogCategory(
              Array.from(e.target.selectedOptions, (option) => option.value)
            )
          }
          value={blogcategory}
          name="category"
          id="category"
          multiple
        >
          <option value="react-js">React Js</option>
          <option value="node-js">Node Js</option>
          <option value="next-js">Next Js</option>
          <option value="javascript">Javascript</option>
          <option value="sql">SQL</option>
          <option value="dbms">DBMS</option>
          <option value="php">PHP</option>
          <option value="tailwind-css">Tailwind Css</option>
          <option value="css">Css</option>
          <option value="react-native">React Native</option>
          <option value="c-c++">C/C++</option>
          <option value="python">Python</option>
          <option value="linux">Linux/Unix</option>
          <option value="personal-blogs">Personal Blogs</option>
          <option value="exploring-world">Exploring World</option>
          <option value="others">Others</option>
        </select>
      </div>

      {/* IMAGE UPLOAD */}
      <div className="w-100 flex flex-col flex-left mb-2">
        <label htmlFor="images">Images [First image is thumbnail]</label>
        <input
          onChange={uploadImages}
          type="file"
          id="fileInput"
          accept="image/*"
          multiple
        />
        {isUploading && (
          <div className="w-100 flex mt-1 flex-center uploading-text">
            <Spinner /> Uploading...
          </div>
        )}
      </div>

      {/* IMAGE PREVIEW */}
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

      {/* DESCRIPTION */}
      <div className="description w-100 flex flex-col flex-left mb-2">
        <label htmlFor="description">Blog Content</label>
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
          {/* Your full list kept untouched */}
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
          style={{
            opacity: isFormEmpty || isUploading ? 0.5 : 1,
            cursor: isFormEmpty || isUploading ? "not-allowed" : "pointer"
          }}
          type="submit"
          className="w-100 addwebbtn flex-center"
        >
          {status === "publish"
            ? "Publish Blog"
            : status === "draft"
            ? "Save as Draft"
            : "Select Status"}
        </button>
      </div>
    </form>
  );
}
