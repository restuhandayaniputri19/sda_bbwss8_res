import Navbar from "../components/navbar";
import { useEffect } from "react";
import { useNavigate, Outlet } from "react-router-dom";
import Sidebar from "../components/sidebar";
import logo from "../assets/logo.png";
import api from "../services/api";

const LayoutAdmin = () => {
  const navigate = useNavigate();

  useEffect(() => {
// Setiap kali area admin dibuka, tes token ke backend Hono
    api.get("/api/auth/me")
      .then((res) => {
        // Token valid & masuk ke backend Hono
      })
      .catch((err) => {
        // Jika Hono merespons 401 / error, tendang ke login
        localStorage.removeItem("token");
        localStorage.removeItem("auth_source");
        navigate("/login", { replace: true });
      });
  }, [navigate]);

  const sidebar = [
    {
      path: "/admin/infografis",
      label: "Infografis",
    },
    {
      path: "/admin/gallery",
      label: "Gallery",
    },
    {
      path: "/admin/kesiapsiagaan-bencana",
      label: "Kesiapsiagaan Bencana",
    },
    {
      path: "/admin/permintaan-data",
      label: "Permintaan Data",
    },
    {
      path: "/admin/pengaduan-masyarakat",
      label: "Pengaduan Masyarakat",
    },
    {
      path: "/admin/layanan-terpadu",
      label: "Layanan Terpadu",
    },
    {
      path: "/admin/application",
      label: "Application",
    },
    {
      path: "/admin/pola-rencana",
      label: "Pola dan Rencana",
    },
    {
      path: "/admin/dipa",
      label: "Dipa",
    },
    {
      path: "/admin/pengumuman",
      label: "Pengumuman",
    },
    {
      path: "/admin/youtube",
      label: "Youtube",
    },
    {
      path: "/admin/banner",
      label: "Banner",
    },
    {
      path: "/admin/informasi",
      label: "Informasi",
    },
    {
      path: "/admin/geoportal",
      label: "Geoportal",
    },
    {
      path: "/admin/rpsda",
      label: "RPSDA",
    },
    {
      path: "/admin/majalah",
      label: "Majalah",
    },
  ];
  return (
    <div className="flex flex-row h-screen overflow-hidden">
      <Sidebar shadow="shadow-md" items={sidebar} />
      <div className="flex flex-col w-full overflow-hidden">
        <Navbar
          logoIcon={<img src={logo} className="w-9" />}
          shadow="shadow-md"
        />
        <div className="overflow-y-auto h-full p-6">
          <Outlet />
        </div>
      </div>
    </div>
  );
};

export default LayoutAdmin;
