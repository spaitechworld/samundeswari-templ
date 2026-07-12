import ContactForm from "@/components/ContactForm";
import GoogleMap from "@/components/GoogleMap";

export default function ContactPage() {
  return (
    <main className="min-h-screen bg-gray-50">
      {/* Page Header */}
      <section className="bg-red-900 text-white py-16">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h1 className="text-5xl font-bold">
            Contact Us
          </h1>

          <p className="mt-4 text-lg">
            Sree Samundeswari Amman Temple, Elavuvilai
          </p>
        </div>
      </section>

      {/* Contact Form */}
      <section className="py-16">
        <div className="max-w-7xl mx-auto px-6">
          <ContactForm />
        </div>
      </section>

      {/* Google Map */}
      <section className="pb-20">
        <div className="max-w-7xl mx-auto px-6">
          <GoogleMap />
        </div>
      </section>
    </main>
  );
}