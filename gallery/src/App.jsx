import { useEffect, useState } from "react";
import { ACCESS_KEY } from "./config";
import Card from "./components/Card";
import CustomButton from "./components/CustomButton";

function App() {
  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState(null);
  const [page, setPage] = useState(1);

  useEffect(() => {
    const fetchImages = async () => {
      try {
        const res = await fetch(
          `https://api.unsplash.com/photos?per_page=10&page=${page}&client_id=${ACCESS_KEY}`
        );

        if (!res.ok) throw new Error(`HTTP ${res.status}`);

        const data = await res.json();
        setImages((prevImages) => [...prevImages, ...data]);
        setLoading(false);
      } catch (err) {
        setError(err.message);
        setLoading(false);
      }
    };

    fetchImages();
  }, [page]);

  if (loading && images.length === 0) return <p>Loading initial images...</p>;
  if (error) return <p className="text-red-500">Error: {error}</p>;

  return (
    <div className="p-6 max-w-6xl mx-auto">
      <h1 className="text-3xl font-bold mb-6 text-center">Image Gallery</h1>

      <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6">
        {images.map((photo) => (
          <Card key={photo.id} photo={photo} />
        ))}
      </div>

      <CustomButton
        onClick={() => setPage((prevPage) => prevPage + 1)}
        loading={loading}
      />
    </div>
  );
}

export default App;
