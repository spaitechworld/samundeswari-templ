import PageBanner from "@/components/PageBanner";
import InfoCard from "@/components/InfoCard";
import Image from "next/image";
export default function DeityPage() {
  return (
    <>
      <PageBanner
        title="Samundeswari Amman"
        subtitle="அருள்மிகு ஸ்ரீ சமுண்டீஸ்வரி அம்மன்"
      />

      <section className="max-w-6xl mx-auto py-20 px-6">

        <InfoCard title="Main Deity">

          <div className="text-center">

            <div className="w-64 h-64 bg-gray-200 rounded-xl flex items-center justify-center mx-auto">

              <Image
                src="/images/gallery/1.jpeg"
                 alt="Samundeswari Amman"
                  width={350}
                  height={450}
                  className="mx-auto rounded-xl shadow-2xl object-cover"
                    />
            </div>

            <h2 className="text-3xl mt-8 font-bold text-red-900">

              Samundeswari Amman

            </h2>

            <p className="mt-6">

              Goddess information will be updated soon.

            </p>

          </div>

        </InfoCard>

      </section>
    </>
  );
}