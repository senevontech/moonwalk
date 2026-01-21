import UserLayout from "../../layouts/UserLayout";

export default function Home() {
  return (
    <UserLayout>
      <section className="min-h-[60vh] md:min-h-[75vh] flex flex-col justify-center px-2">

        <h1 className="text-4xl sm:text-5xl md:text-6xl font-bold leading-tight max-w-3xl">
          Step Into the <br />
          <span className="text-muted">Future of Footwear</span>
        </h1>

        <p className="mt-6 max-w-xl text-muted text-base sm:text-lg">
          Moon Walk delivers premium shoes crafted for performance,
          comfort, and bold modern style.
        </p>

        <div className="mt-10">
          <button className="bg-white text-black px-8 py-4 rounded-full font-semibold hover:bg-gray-200 transition">
            Shop Now
          </button>
        </div>
      </section>
    </UserLayout>
  );
}
