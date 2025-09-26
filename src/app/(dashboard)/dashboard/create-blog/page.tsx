
import CreateBlogForm from "@/components/modules/Blogs/createBlogForm";
import React from "react";

const CreateBlog = () => {
    return (
        <div className="w-full mx-auto my-10">
            <h1 className="text-center text-xl">Create Blog</h1>
            <CreateBlogForm></CreateBlogForm>
        </div>
    );
};

export default CreateBlog;
