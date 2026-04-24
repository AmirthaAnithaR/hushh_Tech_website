import { Link } from 'react-router-dom';

export default function NotFound() {
  return (
    <main className="min-h-[60vh] flex items-center justify-center px-6 py-20">
      <div className="max-w-xl text-center">
        <p className="text-sm font-semibold uppercase tracking-[0.2em] text-gray-500">
          404
        </p>
        <h1 className="mt-4 text-4xl font-bold text-gray-900">
          Page not found
        </h1>
        <p className="mt-4 text-base text-gray-600">
          The page you are looking for does not exist or may have moved.
        </p>
        <Link
          to="/"
          className="mt-8 inline-flex rounded-full bg-black px-6 py-3 text-sm font-semibold text-white transition-opacity hover:opacity-85"
        >
          Back to home
        </Link>
      </div>
    </main>
  );
}
