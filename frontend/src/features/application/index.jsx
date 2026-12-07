import { ExternalLink, Globe } from "lucide-react";
import { useEffect, useState } from "react";
import bannerAplikasi from "../../assets/4_11zon.webp";
import { getApplications } from "../../services/application";
import { API_BASE_URL } from "../../services/apiBaseUrl";

const Application = () => {
  const [applications, setApplications] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    let isActive = true;
    getApplications({ publicOnly: true })
      .then((response) => {
        if (isActive) setApplications(response.data || []);
      })
      .catch((fetchError) => {
        if (isActive) setError(fetchError.message || "Gagal memuat daftar aplikasi.");
      })
      .finally(() => {
        if (isActive) setLoading(false);
      });

    return () => {
      isActive = false;
    };
  }, []);

  const getImageUrl = (image) => {
    if (!image) return "";
    if (/^https?:\/\//i.test(image)) return image;
    if (image.startsWith("/uploads/")) return `${API_BASE_URL}/api${image}`;
    if (image.startsWith("/")) return `${import.meta.env.BASE_URL}${image.slice(1)}`;
    return `${import.meta.env.BASE_URL}${image}`;
  };

  return (
    <div className="bg-white min-h-screen">
      {/* Banner */}
      <img
        className="w-full h-[50vh] md:h-[60vh] object-cover"
        src={bannerAplikasi}
        alt="Aplikasi Terkait"
      />

      <div className="max-w-7xl mx-auto px-4 py-16">
        {/* Header */}
        <div className="text-center mb-16">
          <p className="text-sm font-semibold uppercase tracking-widest text-gray-400 mb-2">
            Daftar
          </p>
          <h1 className="text-4xl font-extrabold text-gray-900 tracking-tight mb-4">
            Aplikasi Terkait
          </h1>
          <div className="h-1 w-20 bg-indigo mx-auto mb-4"></div>
          <p className="text-gray-500 text-lg">
            Portal aplikasi & sistem informasi pendukung BBWS Sumatera VIII
          </p>
        </div>

        {/* Grid Aplikasi */}
        {loading && <p className="text-center text-gray-500">Memuat daftar aplikasi...</p>}
        {error && <p role="alert" className="text-center text-red-600">{error}</p>}
        {!loading && !error && applications.length === 0 && (
          <p className="text-center text-gray-500">Belum ada aplikasi yang ditampilkan.</p>
        )}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {applications.map((item) => (
            <a
              key={item.id}
              href={item.url}
              target="_blank"
              rel="noopener noreferrer"
              className="block h-full"
            >
              <div className="flex flex-col items-center text-center p-8 border border-gray-100 rounded-xl shadow-sm hover:shadow-md hover:-translate-y-1 transition-all group relative h-full justify-between bg-white">
                {/* Badge Platform */}
                {item.platform && (
                  <span className="absolute top-3 right-3 text-[10px] font-bold uppercase tracking-wider bg-indigo-50 text-indigo-700 px-2.5 py-1 rounded-full">
                    {item.platform}
                  </span>
                )}

                <div className="flex flex-col items-center w-full">
                  {/* Visual Gambar apa adanya (tanpa rounded/crop) */}
                  <div className="mb-4 flex items-center justify-center">
                    {item.img ? (
                      <img
                        src={getImageUrl(item.img)}
                        alt={item.title}
                        className="max-h-24 w-auto object-contain"
                      />
                    ) : (
                      <div className="w-16 h-16 bg-indigo-50 flex items-center justify-center">
                        <Globe className="w-7 h-7 text-indigo-600" />
                      </div>
                    )}
                  </div>

                  <h2 className="text-lg font-bold text-gray-800 group-hover:text-indigo transition-colors flex items-center gap-1">
                    {item.title}
                    <ExternalLink className="w-3.5 h-3.5 text-gray-400 group-hover:text-indigo" />
                  </h2>

                  <p className="text-sm text-gray-500 mt-2 leading-relaxed line-clamp-3">
                    {item.description}
                  </p>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </div>
  );
};

export default Application;