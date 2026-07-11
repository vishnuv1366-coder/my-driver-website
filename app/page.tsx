import Link from "next/link";
export default function Home() {
  return (
    <main className="bg-slate-950 text-white min-h-screen">

      {/* Hero Section */}
      <section className="h-screen flex items-center justify-center px-6">
        <div className="text-center max-w-4xl">
          <h1 className="text-6xl font-bold leading-tight">
            Professional Drivers
            <br />
            <span className="text-yellow-400">Whenever You Need One</span>
          </h1>

          <p className="text-gray-300 mt-6 text-xl">
            Need someone to drive your own car? We provide trusted,
            experienced drivers for local trips, airport transfers,
            weddings, outstation travel, and late-night rides.
          </p>

          <div className="mt-10 flex justify-center gap-5">
            <Link href="/booking">
  <button className="bg-yellow-400 text-black px-8 py-4 rounded-full font-semibold hover:scale-105 transition">
    Book Now
  </button>
</Link>

            <button className="border border-white px-8 py-4 rounded-full hover:bg-white hover:text-black transition">
              Call Us
            </button>
          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-24 px-8 bg-slate-900">
        <h2 className="text-4xl font-bold text-center mb-14">
          Why Choose Us?
        </h2>

        <div className="grid md:grid-cols-4 gap-8">

          <div className="bg-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-3">
              Verified Drivers
            </h3>
            <p className="text-gray-400">
              Experienced and professional chauffeurs.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-3">
              24/7 Service
            </h3>
            <p className="text-gray-400">
              Available anytime for your travel needs.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-3">
              Safe Driving
            </h3>
            <p className="text-gray-400">
              Your safety is our highest priority.
            </p>
          </div>

          <div className="bg-slate-800 p-8 rounded-3xl">
            <h3 className="text-2xl font-semibold mb-3">
              Affordable Rates
            </h3>
            <p className="text-gray-400">
              Premium service at fair prices.
            </p>
          </div>

        </div>
      </section>

      {/* Services */}
      <section className="py-24 px-8">

        <h2 className="text-4xl font-bold text-center mb-16">
          Our Services
        </h2>

        <div className="grid md:grid-cols-3 gap-8">

          {[
            "Airport Pickup & Drop",
            "Wedding Driver",
            "Outstation Trips",
            "Night Driver",
            "Corporate Travel",
            "Personal Driver",
            "Bar Pickup",
            "Driving Assistance",
          ].map((service) => (
            <div
              key={service}
              className="bg-slate-900 rounded-2xl p-8 hover:bg-yellow-400 hover:text-black transition duration-300"
            >
              <h3 className="text-2xl font-semibold">
                {service}
              </h3>
            </div>
          ))}

        </div>
      </section>

      {/* How it Works */}
      <section className="bg-slate-900 py-24">

        <h2 className="text-center text-4xl font-bold mb-14">
          How It Works
        </h2>

        <div className="max-w-5xl mx-auto grid md:grid-cols-4 gap-8 text-center">

          <div>
            <div className="text-5xl">1️⃣</div>
            <p className="mt-4">Book Online</p>
          </div>

          <div>
            <div className="text-5xl">2️⃣</div>
            <p className="mt-4">Driver Assigned</p>
          </div>

          <div>
            <div className="text-5xl">3️⃣</div>
            <p className="mt-4">Driver Arrives</p>
          </div>

          <div>
            <div className="text-5xl">4️⃣</div>
            <p className="mt-4">Enjoy Your Ride</p>
          </div>

        </div>

      </section>

      {/* Reviews */}
      <section className="py-24 px-8">

        <h2 className="text-4xl font-bold text-center mb-14">
          Customer Reviews
        </h2>

        <div className="grid md:grid-cols-2 gap-8">

          <div className="bg-slate-900 p-8 rounded-2xl">
            ⭐⭐⭐⭐⭐
            <p className="mt-4 text-gray-300">
              Excellent service. Driver was punctual and very polite.
            </p>
          </div>

          <div className="bg-slate-900 p-8 rounded-2xl">
            ⭐⭐⭐⭐⭐
            <p className="mt-4 text-gray-300">
              Safe driving and easy booking. Highly recommended.
            </p>
          </div>

        </div>

      </section>

      {/* Contact */}
      <section className="bg-yellow-400 text-black py-20 text-center">

        <h2 className="text-5xl font-bold">
          Book Your Driver Today
        </h2>

        <p className="mt-5 text-xl">
          Call or WhatsApp us anytime.
        </p>

        <div className="mt-8 flex justify-center gap-5">
          <button className="bg-black text-white px-8 py-4 rounded-full">
            📞 Call Now
          </button>

          <button className="bg-green-600 text-white px-8 py-4 rounded-full">
            💬 WhatsApp
          </button>
        </div>

      </section>

    </main>
  );
}