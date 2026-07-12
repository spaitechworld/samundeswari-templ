export default function ContactForm() {
  return (
    <section className="py-20 bg-orange-50">

      <div className="max-w-3xl mx-auto px-6">

        <h2 className="text-4xl font-bold text-center text-red-900">
          Contact Us
        </h2>

        <form className="bg-white rounded-xl shadow-xl p-10 mt-10 space-y-6">

          <input
            type="text"
            placeholder="Your Name"
            className="w-full border p-4 rounded-lg"
          />

          <input
            type="email"
            placeholder="Email"
            className="w-full border p-4 rounded-lg"
          />

          <textarea
            rows={5}
            placeholder="Message"
            className="w-full border p-4 rounded-lg"
          />

          <button
            className="bg-red-900 text-white px-8 py-4 rounded-lg hover:bg-red-700"
          >
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}