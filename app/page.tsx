export default function Home() {
  return (
    <main className="min-h-screen flex flex-col items-center justify-center bg-white">
      <h1 className="text-5xl font-bold">
        Travel Suvidha AI
      </h1>

      <p className="mt-4 text-xl">
        Plan Your Trip With AI
      </p>

      <p className="mt-6 max-w-xl text-center">
        Discover destinations, compare hotels,
        build itineraries and travel smarter.
      </p>

      <button className="mt-8 px-6 py-3 bg-black text-white rounded-lg">
        Start Planning
      </button>
    </main>
  );
}