const images = Array.from({ length: 12 });

export default function GallerySection() {
  return (
    <div className="grid md:grid-cols-3 gap-6">
      {images.map((_, index) => (
        <div
          key={index}
          className="h-64 rounded-xl bg-gray-200 flex items-center justify-center shadow-lg"
        >
          Temple Photo {index + 1}
        </div>
      ))}
    </div>
  );
}