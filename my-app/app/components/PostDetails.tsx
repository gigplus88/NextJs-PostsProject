import Link from "next/link";

export default async function PostDetails({ postId }) {
  console.log("this is:" + postId);
  let data = null;

  setTimeout(() => {
    console.log("Resolved postId:", postId);
  }, 90000);

  try {
    const response = await fetch(
      `https://jsonplaceholder.typicode.com/posts/${postId}`,
      { next: { revalidate: 120 } },
    );

    if (!response.ok)
      return <div>Failed to fetch Post data: {response.statusText}</div>;

    data = await response.json();
  } catch (error) {
    return <div>Failed to fetch Post data: {error.message}</div>;
  }
  return (
    <div className="p-4  shadow-emerald-300">
      <h2 className="text-xl font-bold mb-2">{data.title}</h2>
      <p className="text-gray-700">{data.body}</p>
      <Link href="/posts" className="text-blue-500 underline mt-2 inline-block">
        Back to Posts
      </Link>
    </div>
  );
}
