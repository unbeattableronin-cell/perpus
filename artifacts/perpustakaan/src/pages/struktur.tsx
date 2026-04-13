import { useGetOrganization, getGetOrganizationQueryKey, OrganizationMember } from "@workspace/api-client-react";

function renderOrgTree(members: OrganizationMember[], parentId: number | null = null): React.ReactNode {
  const children = members.filter(m => m.parentId === parentId);
  if (children.length === 0) return null;

  return (
    <div className="org-children d-flex justify-content-center gap-4 position-relative pt-4">
      {children.map(child => (
        <div key={child.id} className="d-flex flex-column align-items-center position-relative">
          <div className="org-node text-center bg-white border rounded shadow-sm p-3 m-2" style={{ minWidth: "150px", position: 'relative', zIndex: 2 }}>
            <div className="mb-2">
              <div className="bg-light rounded-circle mx-auto d-flex align-items-center justify-content-center overflow-hidden" style={{ width: "50px", height: "50px" }}>
                {child.photoUrl ? (
                  <img src={child.photoUrl} alt={child.name} className="w-100 h-100 object-fit-cover" />
                ) : (
                  <i className="bi bi-person text-secondary fs-3"></i>
                )}
              </div>
            </div>
            <div className="fw-bold text-dark">{child.name}</div>
            <div className="text-muted small text-uppercase">{child.position}</div>
          </div>
          {renderOrgTree(members, child.id)}
        </div>
      ))}
    </div>
  );
}

export default function Struktur() {
  const { data: organization, isLoading } = useGetOrganization({
    query: {
      queryKey: getGetOrganizationQueryKey()
    }
  });

  return (
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Profil</a></li>
          <li className="breadcrumb-item active" aria-current="page">Struktur Organisasi</li>
        </ol>
      </nav>
      
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Struktur Organisasi</h1>
      </div>

      <div className="card shadow-sm border-0 bg-light">
        <div className="card-body p-5 overflow-auto">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : organization && organization.members.length > 0 ? (
            <div className="org-tree-container d-flex justify-content-center" style={{ minWidth: "800px" }}>
              <div className="d-flex flex-column align-items-center">
                {renderOrgTree(organization.members, null)}
              </div>
            </div>
          ) : (
            <div className="text-center py-5 text-muted">
              <p>Struktur organisasi belum diatur.</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}