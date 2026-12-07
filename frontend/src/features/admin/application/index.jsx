import { useCallback, useEffect, useState } from "react";
import {
  createApplication,
  deleteApplication,
  getApplications,
  updateApplication,
} from "../../../services/application";
import { API_BASE_URL } from "../../../services/apiBaseUrl";

const emptyForm = {
  title: "",
  platform: "Web",
  description: "",
  url: "",
  imgUrl: "",
  displayOrder: 0,
  isVisible: true,
};

const fieldClassName =
  "w-full rounded-md border border-gray-300 px-3 py-2 text-sm focus:border-indigo-500 focus:outline-none";
const buttonClassName =
  "rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60";

const getImageUrl = (image) => {
  if (!image) return "";
  if (/^https?:\/\//i.test(image)) return image;
  if (image.startsWith("/uploads/")) return `${API_BASE_URL}/api${image}`;
  if (image.startsWith("/")) return `${import.meta.env.BASE_URL}${image.slice(1)}`;
  return `${import.meta.env.BASE_URL}${image}`;
};

const AdminApplication = () => {
  const [applications, setApplications] = useState([]);
  const [formData, setFormData] = useState(emptyForm);
  const [editingItem, setEditingItem] = useState(null);
  const [imageFile, setImageFile] = useState(null);
  const [previewFileUrl, setPreviewFileUrl] = useState("");
  const [loading, setLoading] = useState(true);
  const [saving, setSaving] = useState(false);
  const [error, setError] = useState("");

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError("");
    try {
      const response = await getApplications();
      setApplications(response.data || []);
    } catch (fetchError) {
      setError(fetchError.message || "Gagal memuat data aplikasi.");
    } finally {
      setLoading(false);
    }
  }, []);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  useEffect(() => {
    if (!imageFile) {
      setPreviewFileUrl("");
      return undefined;
    }

    const objectUrl = URL.createObjectURL(imageFile);
    setPreviewFileUrl(objectUrl);
    return () => URL.revokeObjectURL(objectUrl);
  }, [imageFile]);

  const resetForm = () => {
    setEditingItem(null);
    setFormData(emptyForm);
    setImageFile(null);
  };

  const editItem = (item) => {
    setEditingItem(item);
    setFormData({
      title: item.title,
      platform: item.platform,
      description: item.description,
      url: item.url,
      imgUrl: item.img || "",
      displayOrder: item.displayOrder,
      isVisible: item.isVisible,
    });
    setImageFile(null);
  };

  const handleChange = (event) => {
    const { name, value, type, checked } = event.target;
    setFormData((current) => ({
      ...current,
      [name]: type === "checkbox" ? checked : value,
    }));
  };

  const handleSubmit = async (event) => {
    event.preventDefault();
    setSaving(true);
    setError("");

    const payload = new FormData();
    payload.append("title", formData.title.trim());
    payload.append("platform", formData.platform.trim());
    payload.append("description", formData.description.trim());
    payload.append("url", formData.url.trim());
    payload.append("displayOrder", String(formData.displayOrder));
    payload.append("isVisible", String(formData.isVisible));
    if (imageFile) {
      payload.append("img", imageFile);
    } else if (formData.imgUrl.trim()) {
      payload.append("imgUrl", formData.imgUrl.trim());
    } else if (editingItem?.img) {
      payload.append("clearImg", "true");
    }

    try {
      if (editingItem) {
        await updateApplication(editingItem.id, payload);
      } else {
        await createApplication(payload);
      }
      resetForm();
      await fetchApplications();
    } catch (submitError) {
      setError(
        submitError.response?.data?.message ||
          submitError.message ||
          "Gagal menyimpan aplikasi.",
      );
    } finally {
      setSaving(false);
    }
  };

  const handleDelete = async (item) => {
    if (!window.confirm(`Hapus aplikasi "${item.title}"?`)) return;
    setError("");
    try {
      await deleteApplication(item.id);
      if (editingItem?.id === item.id) resetForm();
      await fetchApplications();
    } catch (deleteError) {
      setError(
        deleteError.response?.data?.message ||
          deleteError.message ||
          "Gagal menghapus aplikasi.",
      );
    }
  };

  const previewImage = previewFileUrl || getImageUrl(formData.imgUrl);

  return (
    <div className="flex flex-col gap-6">
      <div>
        <h1 className="text-2xl font-bold">Kelola Application</h1>
        <p className="mt-1 text-sm text-gray-500">
          Data yang aktif akan ditampilkan di halaman Aplikasi Terkait.
        </p>
      </div>

      {error && (
        <p
          role="alert"
          className="rounded-md border border-red-200 bg-red-50 p-3 text-sm text-red-700"
        >
          {error}
        </p>
      )}

      <form
        onSubmit={handleSubmit}
        className="grid gap-4 rounded-lg border bg-white p-5 md:grid-cols-2"
      >
        <h2 className="text-lg font-semibold md:col-span-2">
          {editingItem ? "Edit aplikasi" : "Tambah aplikasi"}
        </h2>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Nama aplikasi
          <input
            className={fieldClassName}
            name="title"
            value={formData.title}
            onChange={handleChange}
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Platform
          <input
            className={fieldClassName}
            name="platform"
            value={formData.platform}
            onChange={handleChange}
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium md:col-span-2">
          URL aplikasi
          <input
            className={fieldClassName}
            name="url"
            type="url"
            value={formData.url}
            onChange={handleChange}
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium md:col-span-2">
          Deskripsi
          <textarea
            className={fieldClassName}
            name="description"
            rows="3"
            value={formData.description}
            onChange={handleChange}
            required
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          URL/path gambar (opsional)
          <input
            className={fieldClassName}
            name="imgUrl"
            value={formData.imgUrl}
            onChange={(event) => {
              handleChange(event);
              setImageFile(null);
            }}
            placeholder="/images/logo.png atau https://..."
          />
        </label>
        <label className="flex flex-col gap-1 text-sm font-medium">
          Upload gambar (maks. 5 MB)
          <input
            className={fieldClassName}
            key={editingItem?.id || "new"}
            type="file"
            accept="image/*"
            onChange={(event) => {
              const file = event.target.files?.[0] || null;
              setImageFile(file);
              if (file) setFormData((current) => ({ ...current, imgUrl: "" }));
            }}
          />
        </label>
        {previewImage && (
          <div className="md:col-span-2">
            <img
              src={previewImage}
              alt="Pratinjau gambar aplikasi"
              className="max-h-24 w-auto object-contain"
            />
          </div>
        )}
        <label className="flex flex-col gap-1 text-sm font-medium">
          Urutan tampilan
          <input
            className={fieldClassName}
            name="displayOrder"
            type="number"
            min="0"
            step="1"
            value={formData.displayOrder}
            onChange={handleChange}
            required
          />
        </label>
        <label className="flex items-center gap-2 text-sm font-medium">
          <input
            name="isVisible"
            type="checkbox"
            checked={formData.isVisible}
            onChange={handleChange}
          />
          Tampilkan di halaman publik
        </label>
        <div className="flex justify-end gap-3 md:col-span-2">
          {editingItem && (
            <button
              type="button"
              className="rounded-md border px-4 py-2 text-sm"
              onClick={resetForm}
            >
              Batal
            </button>
          )}
          <button type="submit" className={buttonClassName} disabled={saving}>
            {saving
              ? "Menyimpan..."
              : editingItem
                ? "Simpan perubahan"
                : "Tambah aplikasi"}
          </button>
        </div>
      </form>

      <section>
        <h2 className="mb-3 text-lg font-semibold">Daftar aplikasi</h2>
        {loading ? (
          <p className="py-6 text-center text-gray-500">Memuat data...</p>
        ) : applications.length === 0 ? (
          <p className="py-6 text-center text-gray-500">Belum ada data aplikasi.</p>
        ) : (
          <div className="overflow-x-auto rounded-lg border bg-white">
            <table className="w-full min-w-[700px] text-left text-sm">
              <thead className="bg-gray-100 text-gray-700">
                <tr>
                  <th className="p-3">Nama</th>
                  <th className="p-3">Platform</th>
                  <th className="p-3">Urutan</th>
                  <th className="p-3">Status</th>
                  <th className="p-3">Aksi</th>
                </tr>
              </thead>
              <tbody>
                {applications.map((item) => (
                  <tr key={item.id} className="border-t">
                    <td className="p-3">{item.title}</td>
                    <td className="p-3">{item.platform}</td>
                    <td className="p-3">{item.displayOrder}</td>
                    <td className="p-3">
                      {item.isVisible ? "Aktif" : "Disembunyikan"}
                    </td>
                    <td className="p-3">
                      <div className="flex gap-2">
                        <button
                          type="button"
                          className="rounded border px-3 py-1 hover:bg-gray-50"
                          onClick={() => editItem(item)}
                        >
                          Edit
                        </button>
                        <button
                          type="button"
                          className="rounded border border-red-200 px-3 py-1 text-red-700 hover:bg-red-50"
                          onClick={() => handleDelete(item)}
                        >
                          Hapus
                        </button>
                      </div>
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </section>
    </div>
  );
};

export default AdminApplication;