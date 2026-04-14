import PostDetails from "../../components/PostDetails";
import { Suspense } from "react";

export default async function Post({ params }) {
  const resolvedParams = await params;
  const postId = resolvedParams.postId;
  console.log("this is:" + params.postId);

  const loading = ( <div> ...loading</div>)
  return (
    <div className="border p-4 mb-4 rounded-lg shadow-emerald-300">
      <h1 className="text-xl font-bold">Post Details</h1>

      <Suspense fallback={loading}>
        <PostDetails postId={postId} />
      </Suspense>
    </div>
  );
}
