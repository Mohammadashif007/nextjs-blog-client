/* eslint-disable @typescript-eslint/no-explicit-any */
import BlogDetailsCard from "@/components/modules/Blogs/BlogDetailsCard";
import React from "react";

export const generateStaticParams = async () => {
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post`);
    const posts = await res.json();

    return posts?.data.slice(0, 2).map((post: any) => ({
        id: String(post.id),
    }));
};

export const generateMetadata = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post/${id}`);
    const blogs = await res.json();
    return {
        title: blogs?.title,
        description: blogs?.content,
    };
};

const BlogDetailsPage = async ({
    params,
}: {
    params: Promise<{ id: string }>;
}) => {
    const { id } = await params;
    const res = await fetch(`${process.env.NEXT_PUBLIC_BASE_API}/post/${id}`);
    const blog = await res.json();
    console.log(blog);
    return (
        <div className="py-30 px-4 max-w-7xl mx-auto">
            <h1>Blog details page</h1>
            <BlogDetailsCard blog={blog}></BlogDetailsCard>
        </div>
    );
};

export default BlogDetailsPage;
