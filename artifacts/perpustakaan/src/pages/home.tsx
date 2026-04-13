import { useGetDashboardStats, getGetDashboardStatsQueryKey, useGetActivities, getGetActivitiesQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { BookOpen, Users, ArrowLeftRight, User, Book } from "lucide-react";

export default function Home() {
  const { data: stats, isLoading: statsLoading } = useGetDashboardStats({
    query: {
      queryKey: getGetDashboardStatsQueryKey()
    }
  });

  const { data: activities, isLoading: activitiesLoading } = useGetActivities({ limit: 5 }, {
    query: {
      queryKey: getGetActivitiesQueryKey({ limit: 5 })
    }
  });

  return (
    <div className="space-y-8">
      <div>
        <h1 className="text-3xl font-bold tracking-tight">Beranda</h1>
      </div>

      {statsLoading ? (
        <div className="grid gap-4 md:grid-cols-3">
          {[1, 2, 3].map((i) => (
            <Card key={i}>
              <CardHeader className="flex flex-row items-center justify-between space-y-0 pb-2">
                <Skeleton className="h-4 w-24" />
                <Skeleton className="h-4 w-4" />
              </CardHeader>
              <CardContent>
                <Skeleton className="h-8 w-12 mb-2" />
                <Skeleton className="h-3 w-32" />
              </CardContent>
            </Card>
          ))}
        </div>
      ) : stats ? (
        <div className="grid gap-4 md:grid-cols-3">
          <Card className="bg-primary text-primary-foreground shadow-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <BookOpen className="w-5 h-5 mr-2" />
              <CardTitle className="text-sm font-medium">Total Buku</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats.totalBooks}</div>
              <p className="text-sm opacity-80 mt-1">{stats.booksAvailable} Tersedia</p>
            </CardContent>
          </Card>
          
          <Card className="bg-emerald-600 text-white shadow-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <Users className="w-5 h-5 mr-2" />
              <CardTitle className="text-sm font-medium">Total Anggota</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats.totalMembers}</div>
            </CardContent>
          </Card>
          
          <Card className="bg-amber-500 text-white shadow-sm">
            <CardHeader className="flex flex-row items-center space-y-0 pb-2">
              <ArrowLeftRight className="w-5 h-5 mr-2" />
              <CardTitle className="text-sm font-medium">Peminjaman Aktif</CardTitle>
            </CardHeader>
            <CardContent>
              <div className="text-4xl font-bold">{stats.activeLoans}</div>
              <p className="text-sm opacity-80 mt-1">
                {stats.overdueLoans > 0 ? `${stats.overdueLoans} Terlambat` : 'Tidak ada terlambat'}
              </p>
            </CardContent>
          </Card>
        </div>
      ) : null}

      <Card className="shadow-sm">
        <CardHeader>
          <CardTitle className="text-xl">Aktivitas Terkini</CardTitle>
        </CardHeader>
        <CardContent className="p-0">
          {activitiesLoading ? (
            <div className="p-8 space-y-4">
              {[1, 2, 3].map((i) => (
                <div key={i} className="flex items-center space-x-4">
                  <Skeleton className="h-12 w-12 rounded-full" />
                  <div className="space-y-2 flex-1">
                    <Skeleton className="h-4 w-1/3" />
                    <Skeleton className="h-3 w-1/4" />
                  </div>
                </div>
              ))}
            </div>
          ) : activities && activities.length > 0 ? (
            <div className="divide-y">
              {activities.map((activity) => (
                <div key={activity.id} className="p-4 flex justify-between items-center hover:bg-muted/50 transition-colors">
                  <div className="space-y-1">
                    <div className="flex items-center">
                      {activity.type === 'borrow' && <Badge variant="secondary" className="bg-amber-100 text-amber-800 hover:bg-amber-100 mr-2">Pinjam</Badge>}
                      {activity.type === 'return' && <Badge variant="secondary" className="bg-emerald-100 text-emerald-800 hover:bg-emerald-100 mr-2">Kembali</Badge>}
                      {activity.type === 'new_book' && <Badge className="mr-2">Buku Baru</Badge>}
                      {activity.type === 'new_member' && <Badge variant="secondary" className="bg-sky-100 text-sky-800 hover:bg-sky-100 mr-2">Anggota Baru</Badge>}
                      <span className="font-medium text-sm">{activity.description}</span>
                    </div>
                    <div className="flex items-center text-xs text-muted-foreground gap-3">
                      {activity.memberName && (
                        <span className="flex items-center"><User className="w-3 h-3 mr-1" /> {activity.memberName}</span>
                      )}
                      {activity.bookTitle && (
                        <span className="flex items-center"><Book className="w-3 h-3 mr-1" /> {activity.bookTitle}</span>
                      )}
                    </div>
                  </div>
                  <div className="text-xs text-muted-foreground whitespace-nowrap">
                    {format(new Date(activity.createdAt), 'dd MMM yyyy HH:mm')}
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="p-8 text-center text-muted-foreground">
              <p>Belum ada aktivitas.</p>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}