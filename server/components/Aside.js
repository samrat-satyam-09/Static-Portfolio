import Link from "next/link";
import {
  Home as HomeIcon,
  Newspaper as BlogIcon,
  Assignment as AssignmentIcon,
  ShoppingCart as ShoppingCartIcon,
  Collections as CollectionsIcon,
  ContactPage as ContactPageIcon,
  Settings,
} from "@mui/icons-material";
import { useRouter, usePathname } from "next/navigation";
import { useEffect, useState } from "react";
import Head from "next/head";
import { useSession, signOut } from "next-auth/react";

export default function Aside({ asideOpen, handleAsideOpen }) {
  const pathname = usePathname();
  const [clicked, setClicked] = useState(false);
  const [activeLink, setActiveLink] = useState("/");
  const { data: session } = useSession();
  const router = useRouter();

  // Hooks must always run before any conditional returns
  useEffect(() => {
    setActiveLink(pathname);
  }, [pathname]);

  const handleLogout = async () => {
    await signOut({ redirect: false });
    router.push("/admin/auth/signin");
  };

  const handleLinkClick = (link) => {
    setActiveLink((prev) => (prev === link ? null : link));
    setClicked(false);
  };

  // Page titles for each route
  const pageTitles = {
    "/admin": "MySpace=[SAMRAT]",
    "/admin/blogs": "MySpace | Blogs",
    "/admin/blogs/draftblog": "MySpace | Draft Blogs",
    "/admin/blogs/addblog": "MySpace | Add Blog",
    "/admin/projects": "MySpace | Projects",
    "/admin/projects/draftprojects": "MySpace | Draft Projects",
    "/admin/projects/addproject": "MySpace | Add Project",
    "/admin/shops": "MySpace | Shops",
    "/admin/shops/draftshop": "MySpace | Draft Products",
    "/admin/shops/addproduct": "MySpace | Add Product",
    "/admin/gallery": "MySpace | Gallery",
    "/admin/gallery/addphoto": "MySpace | Add Photos",
    "/admin/contacts": "MySpace | Contacts",
    "/admin/settings": "MySpace | Settings",
  };

  const currentTitle = pageTitles[pathname] || "MySpace=[SAMRAT]";

  // Do conditional rendering here (after hooks)
  if (!session) {
    return null;
  }

	
  return (
    <>
      <Head>
        <title>{currentTitle}</title>
      </Head>

      <aside className={asideOpen ? "asideleft active" : "asideleft"}>
        <ul>
          <Link href="/admin">
            <li>
              <HomeIcon />
              <span>Dashboard</span>
            </li>
          </Link>

          {/* Blogs Section */}
          <li
            onClick={() => handleLinkClick("/admin/blogs")}
            className={
              activeLink === "/admin/blogs" ? "navactive flex-col flex-left" : "flex-col flex-left"
            }
          >
            <div className="flex gap-1">
              <BlogIcon />
              <span className="aside-title">Blogs</span>
            </div>
            {activeLink === "/admin/blogs" && (
              <ul>
                <Link href="/admin/blogs"><li>All Blogs</li></Link>
                <Link href="/admin/blogs/draftblog"><li>Draft Blogs</li></Link>
                <Link href="/admin/blogs/addblog"><li>Add Blog</li></Link>
              </ul>
            )}
          </li>

          {/* Projects */}
          <li
            onClick={() => handleLinkClick("/admin/projects")}
            className={
              activeLink === "/admin/projects" ? "navactive flex-col flex-left" : "flex-col flex-left"
            }
          >
            <div className="flex gap-1">
              <AssignmentIcon />
              <span className="aside-title">Projects</span>
            </div>
            {activeLink === "/admin/projects" && (
              <ul>
                <Link href="/admin/projects"><li>All Projects</li></Link>
                <Link href="/admin/projects/draftprojects"><li>Draft Projects</li></Link>
                <Link href="/admin/projects/addproject"><li>Add Project</li></Link>
              </ul>
            )}
          </li>

          {/* Shops */}
          <li
            onClick={() => handleLinkClick("/admin/shops")}
            className={
              activeLink === "/admin/shops" ? "navactive flex-col flex-left" : "flex-col flex-left"
            }
          >
            <div className="flex gap-1">
              <ShoppingCartIcon />
              <span className="aside-title">Shops</span>
            </div>
            {activeLink === "/admin/shops" && (
              <ul>
                <Link href="/admin/shops"><li>All Products</li></Link>
                <Link href="/admin/shops/draftshop"><li>Draft Products</li></Link>
                <Link href="/admin/shops/addproduct"><li>Add Product</li></Link>
              </ul>
            )}
          </li>

          {/* Gallery */}
          <li
            onClick={() => handleLinkClick("/admin/gallery")}
            className={
              activeLink === "/admin/gallery" ? "navactive flex-col flex-left" : "flex-col flex-left"
            }
          >
            <div className="flex gap-1">
              <CollectionsIcon />
              <span>Gallery</span>
            </div>
            {activeLink === "/admin/gallery" && (
              <ul>
                <Link href="/admin/gallery"><li>All Photos</li></Link>
                <Link href="/admin/gallery/addphoto"><li>Add Photos</li></Link>
              </ul>
            )}
          </li>

          {/* Contacts */}
          <Link href="/admin/contacts">
            <li
              onClick={() => handleLinkClick("/admin/contacts")}
              className={activeLink === "/admin/contacts" ? "navactive" : ""}
            >
              <ContactPageIcon />
              <span>Contacts</span>
            </li>
          </Link>

          {/* Settings */}
          <Link href="/admin/settings">
            <li
              onClick={() => handleLinkClick("/admin/settings")}
              className={activeLink === "/admin/settings" ? "navactive" : ""}
            >
              <Settings />
              <span>Settings</span>
            </li>
          </Link>
        </ul>

        <button onClick={handleLogout} className="logoutbtn">
          Logout
        </button>
      </aside>
    </>
  );
}
