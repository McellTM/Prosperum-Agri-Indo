import jabodetabek from "../assets/jabodetabek.png"

export default function Contact() {
  return (
    <section className="py-14 md:py-20">
      <div className="mx-auto max-w-6xl px-4 grid gap-10 md:grid-cols-2">
        <div>
          <h1 className="text-4xl md:text-5xl font-semibold">Contact</h1>
          <p className="mt-4 text-gray-700">
            Tell us about your menu, volumes, and delivery window.
          </p>

          {/* Replace action with your Formspree/endpoint */}
          <form
            className="mt-6 space-y-4"
            action=""
            method="POST"
          >
            <div>
              <label className="block text-sm font-medium">Restaurant Name</label>
              <input
                className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
                name="restaurant"
                required
              />
            </div>

            <div className="grid gap-4 md:grid-cols-2">
              <div>
                <label className="block text-sm font-medium">Contact Name</label>
                <input
                  className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
                  name="name"
                  required
                />
              </div>
              <div>
                <label className="block text-sm font-medium">Email</label>
                <input
                  type="email"
                  className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2"
                  name="email"
                  required
                />
              </div>
            </div>

            <div>
              <label className="block text-sm font-medium">What do you need?</label>
              <textarea
                className="mt-1 w-full rounded-xl border border-gray-300 px-3 py-2 h-28"
                name="message"
                placeholder="Example: 2× weekly delivery, 10 lb little gem, 20 lb tomatoes..."
              />
            </div>

            <button
              className="inline-flex items-center rounded-xl bg-green-700 px-5 py-2.5 text-white hover:bg-green-800"
            >
              Send
            </button>
          </form>

          <p className="mt-3 text-sm text-gray-500">
            Prefer email? zachchandra@gmail.com
          </p>
        </div>

        <div className="rounded-2xl border border-gray-200 bg-white p-6 shadow-sm">
          <h3 className="text-lg font-semibold">Logistics</h3>
          <ul className="mt-3 space-y-2 text-gray-700">
            <li>Service area: Jabodetabek Area</li>
            <li>Deliveries: Mon–Sat</li>
            <li>Cold chain: 34–38°F</li>
            <li>Order cutoff: 6pm for next-day</li>
          </ul>
          <div className="mt-6 aspect-[4/3] rounded-2xl overflow-hidden">
            <img
              src={jabodetabek}
              alt="Service area map covering Jakarta, Bogor, Depok, Tangerang, and Bekasi"
              className="h-full w-full object-cover"
            />
          </div>
        </div>
      </div>
    </section>
  );
}
