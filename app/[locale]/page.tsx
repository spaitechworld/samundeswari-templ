import HeroSlider from "@/components/HeroSlider";
import TempleInfo from "@/components/TempleInfo";
import TempleStats from "@/components/TemplesStats";
import UpcomingEvents from "@/components/UpcomingEvents";
import GoogleMap from "@/components/GoogleMap";
import ContactForm from "@/components/ContactForm";
export default function Home() {
  return (
    <>
      {/* Hero Slider */}
      <HeroSlider />

      {/* Temple Information */}
      <TempleInfo />

      {/* Temple Statistics */}
      <TempleStats />

      {/* Upcoming Events */}
      <UpcomingEvents />

      {/* Google Map */}
      <GoogleMap />

      {/* Contact Form */}
      <ContactForm />

      {/* Information Cards */}
      <section className="max-w-7xl mx-auto py-24 px-6">
        <div className="grid md:grid-cols-3 gap-8">
          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-red-900">
              Temple History
            </h2>

            <p className="mt-4 text-gray-600">
              Temple history will be updated soon.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-red-900">
              Daily Pooja
            </h2>

            <p className="mt-4 text-gray-600">
              Morning and evening poojas are conducted daily.
            </p>
          </div>

          <div className="bg-white rounded-2xl shadow-xl p-8">
            <h2 className="text-2xl font-bold text-red-900">
              Festivals
            </h2>

            <p className="mt-4 text-gray-600">
              Annual festival details will be updated soon.
            </p>
          </div>
        </div>
      </section>
    </>
  );
}





