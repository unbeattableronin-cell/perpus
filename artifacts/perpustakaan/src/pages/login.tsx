import { useState } from "react";
import { useLogin } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Login() {
  const [email, setEmail] = useState("admin@perpustakaan.id");
  const [password, setPassword] = useState("admin123");
  const [rememberMe, setRememberMe] = useState(false);
  const login = useLogin();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    login.mutate({ data: { email, password, rememberMe } }, {
      onSuccess: () => {
        queryClient.invalidateQueries();
        window.location.href = "/";
      },
      onError: (err: any) => {
        toast({
          title: "Login Gagal",
          description: err.message || "Periksa kembali email dan password Anda.",
          variant: "destructive"
        });
      }
    });
  };

  return (
    <div className="vh-100 d-flex align-items-center justify-content-center" style={{ backgroundColor: "#f0f2f5" }}>
      <div className="card shadow-sm" style={{ width: "100%", maxWidth: "400px", borderRadius: "12px" }}>
        <div className="card-body p-4">
          <div className="text-center mb-4">
            <div className="bg-primary text-white rounded-circle d-inline-flex align-items-center justify-content-center mb-3" style={{ width: "60px", height: "60px" }}>
              <i className="bi bi-book-half fs-2"></i>
            </div>
            <h4 className="fw-bold mb-1">MASUK</h4>
            <p className="text-muted small">PERPUSTAKAAN</p>
          </div>

          <form onSubmit={handleSubmit}>
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">Email</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-envelope text-muted"></i></span>
                <input 
                  type="email" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="Masukkan email"
                  value={email}
                  onChange={e => setEmail(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="mb-3">
              <label className="form-label small fw-bold text-muted">Password</label>
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-lock text-muted"></i></span>
                <input 
                  type="password" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="Masukkan password"
                  value={password}
                  onChange={e => setPassword(e.target.value)}
                  required
                />
              </div>
            </div>
            <div className="mb-4 d-flex justify-content-between align-items-center">
              <div className="form-check">
                <input 
                  type="checkbox" 
                  className="form-check-input" 
                  id="rememberMe" 
                  checked={rememberMe}
                  onChange={e => setRememberMe(e.target.checked)}
                />
                <label className="form-check-label small" htmlFor="rememberMe">Ingat Saya</label>
              </div>
            </div>
            <button 
              type="submit" 
              className="btn btn-primary w-100 py-2 fw-bold"
              disabled={login.isPending}
            >
              {login.isPending ? 'Memproses...' : 'MASUK'}
            </button>
          </form>
        </div>
      </div>
    </div>
  );
}