import { Link, useLocation } from "wouter";
import { useLogout } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { cn } from "@/lib/utils";
import { Avatar, AvatarFallback } from "@/components/ui/avatar";
import { Button } from "@/components/ui/button";
import { 
  BookOpen, 
  Users, 
  ArrowLeftRight, 
  BookMarked, 
  Home, 
  GitBranch, 
  HelpCircle, 
  Activity, 
  LogOut 
} from "lucide-react";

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
    { path: "/", label: "Beranda", icon: Home },
    { path: "/struktur-organisasi", label: "Struktur Organisasi", icon: GitBranch },
    { path: "/pertanyaan", label: "Pertanyaan", icon: HelpCircle },
    { path: "/kategori-buku", label: "Kategori Buku", icon: BookMarked },
    { path: "/buku", label: "Buku", icon: BookOpen },
    { path: "/anggota", label: "Anggota", icon: Users },
    { path: "/peminjaman", label: "Peminjaman", icon: ArrowLeftRight },
    { path: "/aktivitas", label: "Aktivitas", icon: Activity }
  ];

  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Sidebar */}
      <div className="flex flex-col w-64 bg-sidebar text-sidebar-foreground flex-shrink-0">
        <div className="flex items-center h-16 px-6 border-b border-sidebar-border">
          <BookOpen className="w-6 h-6 mr-3 text-sidebar-primary" />
          <span className="text-lg font-bold">Perpustakaan</span>
        </div>
        
        <div className="flex items-center px-6 py-4 border-b border-sidebar-border">
          <Avatar className="h-10 w-10 mr-3 border border-sidebar-border bg-sidebar-primary text-sidebar-primary-foreground">
            <AvatarFallback>{user.name.charAt(0).toUpperCase()}</AvatarFallback>
          </Avatar>
          <div className="flex flex-col">
            <span className="text-sm font-bold truncate">{user.name}</span>
            <span className="text-xs text-sidebar-foreground/70">
              {user.role === 'admin' ? 'Admin' : 'Pustakawan'}
            </span>
          </div>
        </div>

        <div className="flex-1 overflow-y-auto py-4">
          <nav className="px-3 space-y-1">
            {navItems.map((item) => {
              const Icon = item.icon;
              const isActive = location === item.path;
              return (
                <Link 
                  key={item.path}
                  href={item.path} 
                  className={cn(
                    "flex items-center px-3 py-2 text-sm font-medium rounded-md transition-colors",
                    isActive 
                      ? "bg-sidebar-primary text-sidebar-primary-foreground" 
                      : "text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
                  )}
                >
                  <Icon className="w-5 h-5 mr-3" />
                  {item.label}
                </Link>
              );
            })}
          </nav>
        </div>

        <div className="p-4 border-t border-sidebar-border">
          <Button 
            variant="ghost" 
            className="w-full justify-start text-sidebar-foreground hover:bg-sidebar-accent hover:text-sidebar-accent-foreground"
            onClick={handleLogout}
          >
            <LogOut className="w-5 h-5 mr-3" />
            Keluar
          </Button>
        </div>
      </div>

      {/* Main Content */}
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden bg-muted/30">
        <main className="flex-1 p-6 overflow-y-auto">
          <div className="mx-auto max-w-7xl">
            {children}
          </div>
        </main>
      </div>
    </div>
  );
}