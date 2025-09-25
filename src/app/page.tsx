// src/app/page.tsx
export default function Home() {
  return (
    <main className="bg-blue-50 min-h-screen flex flex-col items-center justify-center text-center">
      <h1 className="text-5xl font-bold text-blue-700">Learnify</h1>
      <p className="mt-4 max-w-lg text-gray-700">
        Access hundreds of online courses and boost your career from the comfort of your home.
      </p>
      <a href="/courses" className="mt-6 px-6 py-3 bg-blue-600 text-white rounded-lg hover:bg-blue-700">
        Browse Courses
      </a>
    </main>
  );
}
