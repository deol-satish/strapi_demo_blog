import axios from "axios";

export default async function PostPage({ params }: { params: { slug: string } }) {
  const res = await axios.get(
    `${process.env.NEXT_PUBLIC_API_URL}/api/posts?filters[slug][$eq]=${params.slug}&populate=*`
  );
  const post = res.data.data[0].attributes;

  return (
    <main className="max-w-3xl mx-auto p-6">
      <h1 className="text-4xl font-bold mb-4">{post.title}</h1>
      {post.coverImage?.data && (
        <img
          src={`${process.env.NEXT_PUBLIC_API_URL}${post.coverImage.data.attributes.url}`}
          alt={post.title}
          className="rounded-lg mb-6"
        />
      )}
      <article className="prose prose-lg" dangerouslySetInnerHTML={{ __html: post.content }} />
    </main>
  );
}
