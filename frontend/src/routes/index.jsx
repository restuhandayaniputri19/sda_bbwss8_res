import Application from "../features/application";
import ApplicationAdmin from "../features/admin/application";
import BannerAdmin from "../features/admin/banner";
import BeritaAdmin from "../features/admin/berita";
import BeritaTerkini from "../features/berita";
import Contact from "../features/contact";
import DashboardPage from "../features/admin/dashboard";
import DipaAdmin from "../features/admin/dipa";
import DipaPage from "../features/dipa";
import GaleriPage from "../features/galeri";
import GalleryAdmin from "../features/admin/gallery";
import HomePage from "../features/home";
import InfografisAdmin from "../features/admin/infografis";
import InfografisPage from "../features/infografis";
import InformasiAdmin from "../features/admin/informasi";
import InformasiPage from "../features/informasi";
import LayananTerpaduAdmin from "../features/admin/layanan-terpadu";
import Layout from "../layout";
import LayoutAdmin from "../layout/layout-admin";
import LoginPage from "../features/login";
import LokasiKantor from "../features/profil/LokasiKantor";
import MajalahAdmin from "../features/admin/majalah";
import PengumumanAdmin from "../features/admin/pengumuman";
import PeraturanAdmin from "../features/admin/peraturan";
import PeraturanPage from "../features/peraturan";
import PetaGeospasialAdmin from "../features/admin/peta-geospasial";
import PolaRencana from "../features/profil/PolaRencana";
import PolaRpsda from "../features/pola-rpsda";
import KesiapsiagaanBencana from "../features/kesiapsiagaan-bencana/KesiapsiagaanBencana";
import KesiapsiagaanBencanaAdmin from "../features/admin/kesiapsiagaan_bencana";
import PolaRencanaAdmin from "../features/admin/pola-rencana";
import Product from "../features/product";
import Profil from "../features/profil";
import ProtectedRoutes from "./protectedRoutes";
import Publication from "../features/publication";
import Sejarah from "../features/profil/Sejarah";
import TentangKami from "../features/profil/TentangKami";
import VisiMisi from "../features/profil/VisiMisi";
import StrukturOrganisasi from "../features/profil/StrukturOrganisasi";
import SatkerPage from "../features/satker";
import ProfilePejabat from "../features/profil/pejabat";
import StrukturOrganisasiAdmin from "../features/admin/struktur-organisasi";
import Tkpsda from "../features/tkpsda";
import TugasFungsi from "../features/profil/TugasFungsi";
import TugasFungsiAdmin from "../features/admin/tugas-fungsi";
import YoutubeAdmin from "../features/admin/youtube";
import { createBrowserRouter } from "react-router-dom";
import GeospasialPage from "../features/geospasial";
import RpsdaAdmin from "../features/admin/rpsda";
import RpsdaPage from "../features/rpsda";
import PrakiraanCuacaPage from "../features/prakiraan-cuaca";
import InformasiBerkalaPage from "../features/informasi-berkala";
import MajalahUser from "../features/majalah";
import KontakLokasi from "../features/profil/KontakLokasi";
import PermintaanDataPage from "../features/layanan/permintaan-data";
import AdminPermintaan from "../features/admin/permintaan-data";
import AdminDetailPermintaanData from "../features/admin/permintaan-data/detail";
import AdminPengaduanMasyarakat from "../features/admin/pengaduan-masyarakat";
import AdminDetailPengaduanMasyarakat from "../features/admin/pengaduan-masyarakat/detail";
import SatuanKerja from "../features/profil/SatuanKerja";
import PoskoBanjirPage from "../features/layanan/poskobanjir";
import RekomtekPage from "../features/layanan/rekomtek";
import WhistleblowingPage from "../features/layanan/whistleblowing";
import PengaduanMasyarakatPage from "../features/layanan/pengaduan-masyarakat";
import LayananTerpaduPage from "../features/layanan/layanan-terpadu";
import WaGwAdmin from "../features/admin/whatsapp-gw";
import InformasiSertaMertaPage from "../features/informasi-serta-merta";
import InformasiSetiapSaatPage from "../features/informasi-tersedia";
import AdminLogsPage from "../features/admin/AdminLogs";
import AdminUsersPage from "../features/admin/ManageUserPage";

export const router = createBrowserRouter(
  [
    {
      path: "/",
      element: <Layout />,
      children: [
        {
          index: true,
          element: <HomePage />,
        },
        {
          path: "/login",
          element: <LoginPage />,
        },
        {
          path: "/layanan",
          children: [
            {
              path: "permintaan-data",
              element: <PermintaanDataPage />,
            },
            {
              path: "posko-banjir",
              element: <PoskoBanjirPage />,
            },
            {
              path: "rekomtek",
              element: <RekomtekPage />,
            },
            {
              path: "pengaduan-masyarakat",
              element: <PengaduanMasyarakatPage />,
            },
            {
              path: "adm-permintaan-data",
              children: [
                {
                  index: true, // Ini untuk /layanan/adm-permintaan-data (list)
                  element: <AdminPermintaan />,
                },
                {
                  path: ":id", // Ini untuk /layanan/adm-permintaan-data/<id>
                  element: <AdminDetailPermintaanData />,
                },
              ],
            },
          ],
        },
        {
          path: "/satker",
          element: <SatkerPage />,
        },
        {
          path: "/aplikasi",
          element: <Application />,
        },
        {
          path: "/kontak-kami",
          element: <Contact />,
        },
        {
          path: "/publikasi",
          element: <Publication />,
        },
        {
          path: "/tkpsda",
          element: <Tkpsda />,
        },
        {
          path: "/profil",
          element: <Profil />,
        },
        {
          path: "/produk",
          element: <Product />,
        },
        {
          path: "/galeri",
          element: <GaleriPage />,
        },
        {
          path: "/infografis",
          element: <InfografisPage />,
        },
        {
          path: "/berita",
          element: <BeritaTerkini />,
        },
        {
          path: "/tugas-fungsi",
          element: <TugasFungsi />,
        },
        {
          path: "/struktur-organisasi",
          element: <StrukturOrganisasi />,
        },
        {
          path: "/tentang-kami",
          element: <TentangKami />,
        },
        {
          path: "/visi-misi",
          element: <VisiMisi />,
        },
        {
          path: "/sejarah",
          element: <Sejarah />,
        },
        {
          path: "/whistleblowing",
          element: <WhistleblowingPage />,
        },
        {
          path: "/profil-pejabat",
          element: <ProfilePejabat />,
        },
        {
          path: "/lokasi-kantor",
          element: <LokasiKantor />,
        },
        {
          path: "/kontak-lokasi",
          element: <KontakLokasi />,
        },
        {
          path: "/satker",
          element: <SatuanKerja />,
        },
        {
          path: "/pola-rencana",
          element: <PolaRencana />,
        },
        {
          path: "/pola-rpsda",
          element: <PolaRpsda />,
        },
        {
          path: "/kesiapsiagaan-bencana",
          element: <KesiapsiagaanBencana />,
        },
        {
          path: "/dipa",
          element: <DipaPage />,
        },
        {
          path: "/peraturan",
          element: <PeraturanPage />,
        },
        {
          path: "/informasi",
          element: <InformasiPage />,
        },
        {
          path: "/geoportal",
          element: <GeospasialPage />,
        },
        {
          path: "/rpsda",
          element: <RpsdaPage />,
        },
        {
          path: "/prakiraan-cuaca",
          element: <PrakiraanCuacaPage />,
        },
        {
          path: "/informasi-berkala",
          element: <InformasiBerkalaPage />,
        },
        {
          path: "/informasi-serta-merta",
          element: <InformasiSertaMertaPage />,
        },
        {
          path: "/informasi-tersedia",
          element: <InformasiSetiapSaatPage />,
        },
        {
          path: "/majalah",
          element: <MajalahUser />,
        },
        {
          path: "/layanan-terpadu",
          element: <LayananTerpaduPage />,
        },
      ],
    },
    {
      element: <ProtectedRoutes />,
      children: [
        {
          path: "/admin",
          element: <LayoutAdmin />,
          children: [
            {
              index: true,
              element: <DashboardPage />,
            },
            {
              path: "users",
              element: <AdminUsersPage />,
            },
            {
              path: "logs",
              element: <AdminLogsPage />,
            },
            {
              path: "berita",
              element: <BeritaAdmin />,
            },
            {
              path: "majalah",
              element: <MajalahAdmin />,
            },
            {
              path: "youtube",
              element: <YoutubeAdmin />,
            },
            {
              path: "banner",
              element: <BannerAdmin />,
            },
            {
              path: "application",
              element: <ApplicationAdmin />,
            },
            {
              path: "infografis",
              element: <InfografisAdmin />,
            },
            {
              path: "gallery",
              element: <GalleryAdmin />,
            },
            {
              path: "kesiapsiagaan-bencana",
              element: <KesiapsiagaanBencanaAdmin />,
            },
            {
              path: "layanan-terpadu",
              element: <LayananTerpaduAdmin />,
            },
            {
              path: "struktur-organisasi",
              element: <StrukturOrganisasiAdmin />,
            },
            {
              path: "pola-rencana",
              element: <PolaRencanaAdmin />,
            },
            {
              path: "tugas-fungsi",
              element: <TugasFungsiAdmin />,
            },
            {
              path: "dipa",
              element: <DipaAdmin />,
            },
            {
              path: "peraturan",
              element: <PeraturanAdmin />,
            },
            {
              path: "pengumuman",
              element: <PengumumanAdmin />,
            },
            {
              path: "informasi",
              element: <InformasiAdmin />,
            },
            {
              path: "geoportal",
              element: <PetaGeospasialAdmin />,
            },
            {
              path: "rpsda",
              element: <RpsdaAdmin />,
            },
            {
              path: "permintaan-data",
              children: [
                {
                  index: true, // Ini untuk /layanan/adm-permintaan-data (list)
                  element: <AdminPermintaan />,
                },
                {
                  path: ":id", // Ini untuk /layanan/adm-permintaan-data/<id>
                  element: <AdminDetailPermintaanData />,
                },
              ],
            },
            {
              path: "pengaduan-masyarakat",
              children: [
                { index: true, element: <AdminPengaduanMasyarakat /> },
                { path: ":id", element: <AdminDetailPengaduanMasyarakat /> },
              ],
            },
            {
              path: "wa-gw",
              element: <WaGwAdmin />,
            },
          ],
        },
      ],
    },
  ],
  {
    basename: "/balai/bbwssumatera8",
  },
);
