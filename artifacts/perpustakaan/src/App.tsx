import { Switch, Route, Router as WouterRouter, Redirect, useLocation } from "wouter";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { Toaster } from "@/components/ui/toaster";
import { createContext, useContext } from "react";
import NotFound from "@/pages/not-found";
import { Layout } from "@/components/layout";
import { useGetCurrentUser, getGetCurrentUserQueryKey } from "@workspace/api-client-react";

import Login from "@/pages/login";
import Home from "@/pages/home";
import Struktur from "@/pages/struktur";
import Pertanyaan from "@/pages/pertanyaan";
import Kategori from "@/pages/kategori";
import Buku from "@/pages/buku";
import Anggota from "@/pages/anggota";
import Peminjaman from "@/pages/peminjaman";
import Aktivitas from "@/pages/aktivitas";

const queryClient = new QueryClient({
  defaultOptions: {
    queries: {
      retry: false,
    },
  },
});

type AuthUser = { id: number; name: string; email: string; role: string };
const AuthContext = createContext<{ user: AuthUser | undefined; isLoading: boolean }>({ user: undefined, isLoading: true });

function useAuth() {
  return useContext(AuthContext);
}

function ProtectedRoute({ component: Component }: { component: React.ComponentType }) {
  const { user, isLoading } = useAuth();

  if (isLoading) {
    return (
      <div className="d-flex justify-content-center align-items-center vh-100">
        <div className="spinner-border text-primary" role="status">
          <span className="visually-hidden">Loading...</span>
        </div>
      </div>
    );
  }

  if (!user) {
    return <Redirect to="/login" />;
  }

  return (
    <Layout user={user}>
      <Component />
    </Layout>
  );
}

function Router() {
  const { user, isLoading } = useAuth();

  return (
    <Switch>
      <Route path="/login">
        {!isLoading && user ? <Redirect to="/" /> : <Login />}
      </Route>
      <Route path="/" component={() => <ProtectedRoute component={Home} />} />
      <Route path="/struktur-organisasi" component={() => <ProtectedRoute component={Struktur} />} />
      <Route path="/pertanyaan" component={() => <ProtectedRoute component={Pertanyaan} />} />
      <Route path="/kategori-buku" component={() => <ProtectedRoute component={Kategori} />} />
      <Route path="/buku" component={() => <ProtectedRoute component={Buku} />} />
      <Route path="/anggota" component={() => <ProtectedRoute component={Anggota} />} />
      <Route path="/peminjaman" component={() => <ProtectedRoute component={Peminjaman} />} />
      <Route path="/aktivitas" component={() => <ProtectedRoute component={Aktivitas} />} />
      <Route component={NotFound} />
    </Switch>
  );
}

function AuthProvider({ children }: { children: React.ReactNode }) {
  const { data: user, isLoading } = useGetCurrentUser({
    query: {
      queryKey: getGetCurrentUserQueryKey(),
      retry: false,
    },
  });

  return (
    <AuthContext.Provider value={{ user: user as AuthUser | undefined, isLoading }}>
      {children}
    </AuthContext.Provider>
  );
}

function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <WouterRouter base={import.meta.env.BASE_URL.replace(/\/$/, "")}>
        <AuthProvider>
          <Router />
        </AuthProvider>
      </WouterRouter>
      <Toaster />
    </QueryClientProvider>
  );
}

export default App;
