/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogCard from "@/components/modules/Blogs/BlogCard";
import { Metadata } from "next";

export const metadata:Metadata = {
  title: "All Blogs | Next app",
  description: "Explore articles and tutorials on web development, Next.js, Node.js, and modern programming trends."
} 

const AllBlogsPage = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`, {
        cache: "no-cache",
    });
    const blogs = await res.json();
    return (
        <div className="py-30 px-4 max-w-7xl mx-auto">
            <h2 className="text-center text-4xl">All Blogs</h2>
            <div className="grid grid-cols-3 gap-3 max-w-6xl mx-auto">
                {blogs?.data.map((blog: any) => (
                    <BlogCard post={blog} key={blog.id}></BlogCard>
                ))}
            </div>
        </div>
    );
};

export default AllBlogsPage;
