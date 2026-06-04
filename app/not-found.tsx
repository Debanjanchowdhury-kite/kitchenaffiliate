import Link from "next/link";

export default function NotFound() {
  return (
    <div className="max-w-2xl mx-auto px-4 py-20 text-center">
      <div className="text-6xl mb-6">🍳</div>
      <h1 className="font-display text-4xl font-bold text-bark-800 mb-3">Page Not Found</h1>
      <p className="text-bark-500 mb-8">That page doesn't exist — but plenty of great reviews do.</p>
      <Link href="/" className="bg-terracotta-500 hover:bg-terracotta-400 text-white font-bold py-3 px-6 rounded-xl transition-colors inline-block">
        Back to Home
      </Link>
    </div>
  );
}
