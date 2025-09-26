"use client";

import form from "next/form";
import React, { useState } from "react";
import { create } from "@/action/create";
import Form from "next/form";

const CreateBlogForm = () => {
    const [isFeatured, setIsFeatured] = useState("false");

    return (
        <div>
            <Form action={create} className="max-w-4xl mx-auto p-6 bg-white shadow-md rounded-lg space-y-4 w-full">
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Title
                    </label>
                    <input
                        type="text"
                        name="title"
                        className="w-full rounded-md border px-3 py-2 focus:ring hover:ring-blue-200"
                    ></input>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Content
                    </label>
                    <textarea
                        name="content"
                        className="w-full rounded-md border px-3 py-2 focus:ring hover:ring-blue-200"
                    ></textarea>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Thumbnail URL
                    </label>
                    <input
                        name="thumbnail"
                        className="w-full rounded-md border px-3 py-2 focus:ring hover:ring-blue-200"
                        type="text"
                    ></input>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Tags (Comma separated)
                    </label>
                    <input
                        name="tags"
                        type="text"
                        className="w-full rounded-md border px-3 py-2 focus:ring hover:ring-blue-200"
                    ></input>
                </div>
                <div>
                    <label className="block text-sm font-medium mb-2">
                        Feature
                    </label>
                    <div className="flex gap-4  items-center mt-1">
                        <input
                            name="isFeatured"
                            value="true"
                            checked={isFeatured === "true"}
                            onChange={(e) => setIsFeatured(e.target.value)}
                            type="radio"
                            id="b"
                        ></input>
                        <label htmlFor="b">Yes</label>
                        <input
                            name="isFeatured"
                            value="false"
                            checked={isFeatured === "false"}
                            onChange={(e) => setIsFeatured(e.target.value)}
                            type="radio"
                            id="a"
                        ></input>
                        <label htmlFor="a">No</label>
                    </div>
                </div>
                <button
                    type="submit"
                    className="w-full bg-blue-600 text-white font-medium py-2 rounded-md hover:bg-blue-700  transition"
                >
                    Submit
                </button>
            </Form>
        </div>
    );
};

export default CreateBlogForm;
