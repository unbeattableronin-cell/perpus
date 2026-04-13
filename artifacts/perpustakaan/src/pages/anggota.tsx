import { useState } from "react";
import { useGetMembers, getGetMembersQueryKey, useCreateMember } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { format } from "date-fns";

export default function Anggota() {
  const [search, setSearch] = useState("");
  const { data: members, isLoading } = useGetMembers({ search }, {
    query: {
      queryKey: getGetMembersQueryKey({ search })
    }
  });

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [email, setEmail] = useState("");
  const [phone, setPhone] = useState("");
  const [address, setAddress] = useState("");
  
  const createMember = useCreateMember();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createMember.mutate({ data: { name, email, phone, address } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetMembersQueryKey() });
        setShowModal(false);
        setName(""); setEmail(""); setPhone(""); setAddress("");
        toast({ title: "Anggota Berhasil Ditambahkan" });
      },
      onError: (err: any) => {
        toast({ title: "Gagal Menambahkan Anggota", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Data Anggota</h1>
        <button className="btn btn-primary fw-bold" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Tambah Anggota
        </button>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-3">
          <div className="row">
            <div className="col-md-6 col-lg-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
                <input 
                  type="text" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="Cari nama, email, telepon..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="ps-4">Profil</th>
                    <th scope="col">Kontak</th>
                    <th scope="col">Terdaftar</th>
                    <th scope="col" className="text-center">Pinjaman Aktif</th>
                    <th scope="col" className="text-end pe-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {members?.map((member) => (
                    <tr key={member.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-primary text-white rounded-circle d-flex align-items-center justify-content-center me-3 fw-bold" style={{ width: "40px", height: "40px" }}>
                            {member.name.charAt(0).toUpperCase()}
                          </div>
                          <div>
                            <div className="fw-bold">{member.name}</div>
                            <div className="small text-muted">ID: MMB-{member.id.toString().padStart(4, '0')}</div>
                          </div>
                        </div>
                      </td>
                      <td>
                        <div><a href={`mailto:${member.email}`} className="text-decoration-none">{member.email}</a></div>
                        <div className="small text-muted">{member.phone || '-'}</div>
                      </td>
                      <td>
                        {member.memberSince ? format(new Date(member.memberSince), 'dd MMM yyyy') : '-'}
                      </td>
                      <td className="text-center">
                        <span className={`badge ${member.activeLoans ? 'bg-warning text-dark' : 'bg-light text-secondary'} rounded-pill px-3`}>
                          {member.activeLoans || 0} Buku
                        </span>
                      </td>
                      <td className="text-end pe-4">
                        <button className="btn btn-sm btn-light text-secondary me-2"><i className="bi bi-pencil"></i></button>
                      </td>
                    </tr>
                  ))}
                  {!members?.length && (
                    <tr>
                      <td colSpan={5} className="text-center py-5 text-muted">Data anggota tidak ditemukan.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>

      {showModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">Tambah Anggota Baru</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Nama Lengkap</label>
                    <input type="text" className="form-control" required value={name} onChange={e => setName(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Email</label>
                    <input type="email" className="form-control" required value={email} onChange={e => setEmail(e.target.value)} />
                  </div>
                  <div className="mb-3">
                    <label className="form-label fw-bold">No. Telepon</label>
                    <input type="tel" className="form-control" value={phone} onChange={e => setPhone(e.target.value)} />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Alamat</label>
                    <textarea className="form-control" rows={2} value={address} onChange={e => setAddress(e.target.value)}></textarea>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light fw-bold" onClick={() => setShowModal(false)}>Batal</button>
                    <button type="submit" className="btn btn-primary fw-bold" disabled={createMember.isPending}>
                      {createMember.isPending ? 'Menyimpan...' : 'Simpan'}
                    </button>
                  </div>
                </form>
              </div>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}