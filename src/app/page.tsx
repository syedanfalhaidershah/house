import Image from "next/image";

export default function HomePage() {
  return (
    <section className="space-y-12">
      {/* Hero */}
      <div className="text-center space-y-4">
        <h2 className="text-5xl font-extrabold text-red-700">Welcome to Pizza House</h2>
        <p className="text-lg text-red-600">
          Freshly baked pizzas with the best ingredients in town.
        </p>
      </div>

      {/* Hero Image */}
      <div className="flex justify-center">
        <Image
          src="/anfal.jpg"
          alt="Delicious Pizza"
          width={750}
          height={400}
          className="rounded-2xl shadow-xl border-4 border-orange-500"
          priority
        />
      </div>

      {/* Highlights */}
      <div className="grid md:grid-cols-2 gap-8 mt-8">
        <div className="bg-orange-100 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-red-700">Cheesy Goodness</h3>
          <p className="text-red-800 mt-2">
            Every slice comes with extra cheese, melted to perfection.
          </p>
        </div>
        <div className="bg-orange-100 p-6 rounded-xl shadow-lg">
          <h3 className="text-2xl font-semibold text-red-700">Fast Delivery</h3>
          <p className="text-red-800 mt-2">
            Get your pizza delivered hot & fresh in under 30 minutes.
          </p>
        </div>
      </div>
    </section>
  );
}
