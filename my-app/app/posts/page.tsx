import Todo from "../components/todo";
import Link from "next/link";
export default async function postsPage() {
  try {
    const response = await fetch(
      "https://jsonplaceholder.typicode.com/posts",
      {
        next: { revalidate: 60 }, // revalidate: 60, // for ISR, to specify that the data should be revalidated every 200 seconds
      },
      // cache : 'no-store'  //for SSR only, to prevent caching and always fetch fresh data
    );
    console.log("Response status:", response.status);
    //console.log("Response body:", await response.json());

    if (!response.ok) {
      return <div>Failed to fetch weather data: {response.statusText}</div>;
    }

    const data = await response.json();

    let posts = data.map((post) => (
      
        <div
          key={post.id}
          className="border p-4 mb-4 rounded-lg shadow-emerald-300"
        >
          <h2 className="text-xl font-bold mb-2">{post.title}</h2>
          <p className="text-gray-700">{post.body}</p>
          <Link
            href={`/posts/${post.id}`}
            className="text-blue-500 underline mt-2 inline-block"
          >
            Read more about post {post.id}
          </Link>
        </div>
      
    ));
    return (
      <div className="p-8  bg-white shadow-lg rounded-xl mt-10 grid grid-cols-2 gap-2">
        {posts}
      </div>
    );
  } catch (error) {
    return <div>Failed to fetch weather data: {error.message}</div>;
  }
}
