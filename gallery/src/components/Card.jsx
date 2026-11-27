export default function Card({ photo }) {
  return (
    <div className="bg-white rounded-xl shadow-md overflow-hidden hover:shadow-lg hover:shadow-gray-600 transition-shadow duration-300">
      <img
        src={photo.urls.regular}
        alt={photo.alt_description || "Unsplash photo"}
        className="w-full h-64 object-cover"
      />
      <div className="p-4 bg-gray-50">
        <p className="text-sm font-semibold text-gray-800">
          {photo.user.name}
        </p>
      </div>
    </div>
  );
}
