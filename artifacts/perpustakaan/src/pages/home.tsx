import { useGetDashboardStats, getGetDashboardStatsQueryKey, useGetActivities, getGetActivitiesQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";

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
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-3 border-bottom">
        <h1 className="h2">Beranda</h1>
      </div>

      {statsLoading ? (
        <div className="text-center py-5">
          <div className="spinner-border text-primary" role="status"></div>
        </div>
      ) : stats ? (
        <div className="row g-4 mb-4">
          <div className="col-md-4">
            <div className="card text-white bg-primary shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title"><i className="bi bi-book me-2"></i>Total Buku</h5>
                <h2 className="display-4 fw-bold mb-0">{stats.totalBooks}</h2>
                <div className="mt-2 small opacity-75">{stats.booksAvailable} Tersedia</div>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-success shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title"><i className="bi bi-people me-2"></i>Total Anggota</h5>
                <h2 className="display-4 fw-bold mb-0">{stats.totalMembers}</h2>
              </div>
            </div>
          </div>
          <div className="col-md-4">
            <div className="card text-white bg-warning shadow-sm h-100">
              <div className="card-body">
                <h5 className="card-title"><i className="bi bi-arrow-left-right me-2"></i>Peminjaman Aktif</h5>
                <h2 className="display-4 fw-bold mb-0">{stats.activeLoans}</h2>
                <div className="mt-2 small opacity-75">{stats.overdueLoans > 0 ? `${stats.overdueLoans} Terlambat` : 'Tidak ada terlambat'}</div>
              </div>
            </div>
          </div>
        </div>
      ) : null}

      <div className="card shadow-sm">
        <div className="card-header bg-white py-3">
          <h5 className="mb-0 fw-bold">Aktivitas Terkini</h5>
        </div>
        <div className="card-body p-0">
          {activitiesLoading ? (
            <div className="text-center py-4">
              <div className="spinner-border spinner-border-sm text-primary" role="status"></div>
            </div>
          ) : activities && activities.length > 0 ? (
            <div className="list-group list-group-flush">
              {activities.map((activity) => (
                <div key={activity.id} className="list-group-item list-group-item-action p-3">
                  <div className="d-flex w-100 justify-content-between align-items-center">
                    <div>
                      <h6 className="mb-1 fw-bold">
                        {activity.type === 'borrow' && <span className="badge bg-warning text-dark me-2">Pinjam</span>}
                        {activity.type === 'return' && <span className="badge bg-success me-2">Kembali</span>}
                        {activity.type === 'new_book' && <span className="badge bg-primary me-2">Buku Baru</span>}
                        {activity.type === 'new_member' && <span className="badge bg-info text-dark me-2">Anggota Baru</span>}
                        {activity.description}
                      </h6>
                      <small className="text-muted">
                        {activity.memberName && <span className="me-3"><i className="bi bi-person me-1"></i>{activity.memberName}</span>}
                        {activity.bookTitle && <span><i className="bi bi-book me-1"></i>{activity.bookTitle}</span>}
                      </small>
                    </div>
                    <small className="text-muted">{format(new Date(activity.createdAt), 'dd MMM yyyy HH:mm')}</small>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-4 text-muted">
              <p className="mb-0">Belum ada aktivitas.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}