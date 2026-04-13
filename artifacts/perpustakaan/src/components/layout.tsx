import { Link, useLocation } from "wouter";
import { useLogout } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";

interface LayoutProps {
  children: React.ReactNode;
  user: { name: string; email: string; role: string };
}

export function Layout({ children, user }: LayoutProps) {
  const [location] = useLocation();
  const logout = useLogout();
  const queryClient = useQueryClient();

  const handleLogout = () => {
    logout.mutate(undefined, {
      onSuccess: () => {
        queryClient.clear();
        window.location.href = "/login";
      }
    });
  };

  const navItems = [
    { path: "/", label: "Beranda", icon: "bi-house-door" },
    { path: "/struktur-organisasi", label: "Struktur Organisasi", icon: "bi-diagram-3" },
    { path: "/pertanyaan", label: "Pertanyaan", icon: "bi-question-circle" },
    { path: "/kategori-buku", label: "Kategori Buku", icon: "bi-bookmarks" },
    { path: "/buku", label: "Buku", icon: "bi-book" },
    { path: "/anggota", label: "Anggota", icon: "bi-people" },
    { path: "/peminjaman", label: "Peminjaman", icon: "bi-arrow-left-right" },
    { path: "/aktivitas", label: "Aktivitas", icon: "bi-activity" }
  ];

  return (
    <div className="d-flex" style={{ height: "100vh", overflow: "hidden" }}>
      {/* Sidebar */}
      <div className="sidebar d-flex flex-column text-white" style={{ width: "280px", backgroundColor: "#2c3e50" }}>
        <div className="p-3 border-bottom border-secondary d-flex align-items-center">
          <i className="bi bi-book-half fs-4 me-2"></i>
          <span className="fs-5 fw-bold">Perpustakaan</span>
        </div>
        
        <div className="p-3 border-bottom border-secondary d-flex align-items-center">
          <div className="bg-light rounded-circle text-dark d-flex align-items-center justify-content-center me-3" style={{ width: "40px", height: "40px" }}>
            <i className="bi bi-person-fill fs-4"></i>
          </div>
          <div>
            <div className="fw-bold">{user.name}</div>
            <div className="small text-white-50">{user.role === 'admin' ? 'Admin' : 'Pustakawan'}</div>
          </div>
        </div>

        <div className="flex-grow-1 overflow-auto py-2">
          <ul className="nav nav-pills flex-column mb-auto">
            {navItems.map((item) => (
              <li className="nav-item" key={item.path}>
                <Link 
                  href={item.path} 
                  className={`nav-link text-white rounded-0 px-4 py-2 ${location === item.path ? 'active bg-primary' : ''}`}
                >
                  <i className={`${item.icon} me-2`}></i>
                  {item.label}
                </Link>
              </li>
            ))}
          </ul>
        </div>

        <div className="p-3 border-top border-secondary">
          <button onClick={handleLogout} className="btn btn-outline-light w-100 text-start">
            <i className="bi bi-box-arrow-right me-2"></i> Keluar
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-grow-1 d-flex flex-column bg-light" style={{ overflow: "hidden" }}>
        <main className="flex-grow-1 p-4" style={{ overflowY: "auto" }}>
          {children}
        </main>
      </div>
    </div>
  );
}
