import { useGetActivities, getGetActivitiesQueryKey } from "@workspace/api-client-react";
import { format } from "date-fns";

export default function Aktivitas() {
  const { data: activities, isLoading } = useGetActivities({ limit: 50 }, {
    query: {
      queryKey: getGetActivitiesQueryKey({ limit: 50 })
    }
  });

  return (
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Beranda</a></li>
          <li className="breadcrumb-item active" aria-current="page">Log Aktivitas</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Log Aktivitas Sistem</h1>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : activities && activities.length > 0 ? (
            <div className="list-group list-group-flush">
              {activities.map((activity) => (
                <div key={activity.id} className="list-group-item list-group-item-action p-4 border-bottom">
                  <div className="d-flex align-items-start">
                    <div className="me-3 mt-1">
                      {activity.type === 'borrow' && <div className="bg-warning bg-opacity-10 text-warning rounded-circle p-2"><i className="bi bi-arrow-up-right fs-5"></i></div>}
                      {activity.type === 'return' && <div className="bg-success bg-opacity-10 text-success rounded-circle p-2"><i className="bi bi-arrow-down-left fs-5"></i></div>}
                      {activity.type === 'new_book' && <div className="bg-primary bg-opacity-10 text-primary rounded-circle p-2"><i className="bi bi-book fs-5"></i></div>}
                      {activity.type === 'new_member' && <div className="bg-info bg-opacity-10 text-info rounded-circle p-2"><i className="bi bi-person-plus fs-5"></i></div>}
                    </div>
                    <div className="flex-grow-1">
                      <div className="d-flex w-100 justify-content-between align-items-center mb-1">
                        <h6 className="mb-0 fw-bold">{activity.description}</h6>
                        <small className="text-muted bg-light px-2 py-1 rounded border">
                          {format(new Date(activity.createdAt), 'dd MMM yyyy, HH:mm')}
                        </small>
                      </div>
                      <div className="text-muted small mt-2">
                        {activity.memberName && (
                          <span className="me-3 border rounded px-2 py-1 bg-light">
                            <i className="bi bi-person me-2"></i>{activity.memberName}
                          </span>
                        )}
                        {activity.bookTitle && (
                          <span className="border rounded px-2 py-1 bg-light">
                            <i className="bi bi-book me-2"></i>{activity.bookTitle}
                          </span>
                        )}
                      </div>
                    </div>
                  </div>
                </div>
              ))}
            </div>
          ) : (
            <div className="text-center py-5 text-muted">
              <i className="bi bi-inbox display-1 text-light mb-3 d-block"></i>
              <p>Belum ada aktivitas terekam di sistem.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}