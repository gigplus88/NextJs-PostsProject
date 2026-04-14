import Link from "next/link";

export default function About() {
  return (
    <div>
      <main>
        <h1>This is the about page.</h1>
        <Link
          href="/Home"
          className="text-white hover:text-blue-700 p-2 border-2 border-r-green-600"
          style={{ background: "rgb(0,0,0, 0.4)" }}
        >
          Go back to home
        </Link>
      </main>
    </div>
  );
}
