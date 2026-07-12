import Image from "next/image";

const images = [
  "/images/gallery/1.jpeg",
  "/images/gallery/2.jpeg",
  "/images/gallery/3.jpeg",
  "/images/gallery/4.jpeg",
  "/images/gallery/5.jpeg",
  
];

export default function GalleryPage() {
  return (
    <main className="bg-orange-50 min-h-screen py-20">
      <div className="max-w-7xl mx-auto px-6">

        <h1 className="text-5xl font-bold text-center text-red-900">
          Temple Gallery
        </h1>

        <p className="text-center mt-4 text-gray-600">
          Divine moments from Sree Samundeswari Amman Temple
        </p>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-8 mt-14">

          {images.map((img, index) => (
            <div
              key={index}
              className="overflow-hidden rounded-2xl shadow-xl group"
            >
              <Image
                src={img}
                alt="Temple"
                width={600}
                height={400}
                className="w-full h-72 object-cover group-hover:scale-110 transition duration-500"
              />
            </div>
          ))}

        </div>

      </div>
    </main>
  );
}