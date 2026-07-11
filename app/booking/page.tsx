"use client";

import { useState } from "react";

export default function BookingPage() {
  const [submitted, setSubmitted] = useState(false);

  const [form, setForm] = useState({
    name: "",
    phone: "",
    email: "",
    pickup: "",
    destination: "",
    date: "",
    time: "",
    car: "",
    trip: "One Way",
    driver: "No Preference",
    notes: "",
  });

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>
  ) {
    setForm({ ...form, [e.target.name]: e.target.value });
  }

  function handleSubmit(e: React.FormEvent) {
    e.preventDefault();
    setSubmitted(true);
  }

  return (
    <main className="min-h-screen bg-slate-950 text-white p-6 flex justify-center items-center">
      <div className="bg-slate-900 p-8 rounded-3xl w-full max-w-2xl">

        <h1 className="text-4xl font-bold text-yellow-400 text-center mb-8">
          Book Your Driver
        </h1>

        {!submitted ? (
          <form onSubmit={handleSubmit} className="space-y-4">

            <input name="name" placeholder="Full Name" onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="phone" placeholder="Mobile Number" onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="email" type="email" placeholder="Email (Optional)"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" />

            <input name="pickup" placeholder="Pickup Location"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="destination" placeholder="Destination"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="date" type="date"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="time" type="time"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" required />

            <input name="car" placeholder="Car Model"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800" />

            <select
              name="trip"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800"
            >
              <option>One Way</option>
              <option>Round Trip</option>
            </select>

            <select
              name="driver"
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800"
            >
              <option>No Preference</option>
              <option>Driver 1</option>
              <option>Driver 2</option>
            </select>

            <textarea
              name="notes"
              placeholder="Additional Notes"
              rows={4}
              onChange={handleChange}
              className="w-full p-3 rounded bg-slate-800"
            />

            <button
              className="w-full bg-yellow-400 text-black p-3 rounded-lg font-bold"
            >
              Submit Booking
            </button>

          </form>
        ) : (
          <div className="space-y-3">

            <h2 className="text-3xl text-green-400">
              Booking Submitted Successfully
            </h2>

            <p><b>Name:</b> {form.name}</p>
            <p><b>Phone:</b> {form.phone}</p>
            <p><b>Pickup:</b> {form.pickup}</p>
            <p><b>Destination:</b> {form.destination}</p>
            <p><b>Date:</b> {form.date}</p>
            <p><b>Time:</b> {form.time}</p>
            <p><b>Car:</b> {form.car}</p>
            <p><b>Trip:</b> {form.trip}</p>
            <p><b>Driver:</b> {form.driver}</p>

            <div className="mt-6 bg-green-900 p-4 rounded-xl">
              Our team will contact you shortly to confirm your booking.
            </div>

          </div>
        )}

      </div>
    </main>
  );
}