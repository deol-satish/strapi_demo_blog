"use client";
import { useState, useEffect } from "react";
import axios from "axios";

type Post = {
  id: number;
  title?: string;
  slug?: string;
  content?: any;
  coverImage?: { data?: { attributes?: { url?: string } } } | null;
  publishedAt?: string;
  createdAt?: string;
};

export default function HomePage() {
  const [posts, setPosts] = useState<Post[]>([]);
  const [expandedPostIds, setExpandedPostIds] = useState<number[]>([]);

  // Fetch posts on mount
  useEffect(() => {
    axios
      .get(`${process.env.NEXT_PUBLIC_API_URL}/api/posts?populate=*`)
      .then((res) => {
        console.log("Posts:", res.data.data);
        setPosts(res.data.data || []);
      })
      .catch((err) => console.error(err));
  }, []);

  // Toggle expansion for a single post
  const toggleExpanded = (id: number) => {
    setExpandedPostIds((prev) =>
      prev.includes(id) ? prev.filter((pid) => pid !== id) : [...prev, id]
    );
  };

  return (
    <main className="p-8 max-w-7xl mx-auto">
      <h1 className="text-4xl md:text-5xl font-bold mb-12 text-center text-gray-800">
        Announcements
      </h1>

      {/* Grid container */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 justify-items-center">
        {posts.map((post) => {
          const imageUrl =
            post?.coverImage?.[0]?.url
              ? `${process.env.NEXT_PUBLIC_API_URL}${post.coverImage[0].url}`
              : "/placeholder.png";

          const isExpanded = expandedPostIds.includes(post.id);

          // Render rich text blocks
          const renderContent = Array.isArray(post.content)
            ? post.content.map((block: any, index: number) => {
                const text =
                  block.children?.map((child: any) => child.text).join(" ") || "";

                if (!isExpanded && block.type === "paragraph" && index > 0) {
                  return null; // only first paragraph in preview
                }

                switch (block.type) {
                  case "paragraph":
                    return (
                      <p key={index} className="text-gray-700 mb-3 leading-relaxed">
                        {text}
                      </p>
                    );
                  case "heading1":
                    return (
                      <h1 key={index} className="text-2xl font-bold mb-3">
                        {text}
                      </h1>
                    );
                  case "heading2":
                    return (
                      <h2 key={index} className="text-xl font-semibold mb-2">
                        {text}
                      </h2>
                    );
                  case "heading3":
                    return (
                      <h3 key={index} className="text-lg font-semibold mb-2">
                        {text}
                      </h3>
                    );
                  case "list-item":
                    return (
                      <li key={index} className="ml-5 list-disc mb-1">
                        {text}
                      </li>
                    );
                  case "ordered-list-item":
                    return (
                      <li key={index} className="ml-5 list-decimal mb-1">
                        {text}
                      </li>
                    );
                  default:
                    return (
                      <p key={index} className="text-gray-700 mb-3">
                        {text}
                      </p>
                    );
                }
              })
            : [<p key="single">{post.content || "No content available"}</p>];

          return (
            <article
              key={post.id}
              className="flex flex-col bg-white border rounded-2xl shadow-lg hover:shadow-2xl transition-shadow duration-300 w-full max-w-sm overflow-hidden"
            >
              {/* Image */}
              <img
                src={imageUrl}
                alt={post.title || "Post image"}
                className="w-full h-48 object-cover rounded-t-2xl"
              />

              {/* Content */}
              <div className="flex flex-col flex-1 p-6">
                <h2 className="text-xl md:text-2xl font-semibold mb-4 text-center text-gray-900">
                  {post.title || "Untitled Post"}
                </h2>

                <div className="prose prose-md mb-4">{renderContent}</div>

                {/* Toggle button */}
                <button
                  onClick={() => toggleExpanded(post.id)}
                  className="mt-auto self-center px-6 py-2 bg-blue-600 text-white font-medium rounded-full hover:bg-blue-700 transition"
                >
                  {isExpanded ? "Show Less" : "Read Full Post"}
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </main>
  );
}
