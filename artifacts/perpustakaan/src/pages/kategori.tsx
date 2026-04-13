import { useState } from "react";
import { useGetCategories, getGetCategoriesQueryKey, useCreateCategory } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Kategori() {
  const { data: categories, isLoading } = useGetCategories({
    query: {
      queryKey: getGetCategoriesQueryKey()
    }
  });

  const [showModal, setShowModal] = useState(false);
  const [name, setName] = useState("");
  const [description, setDescription] = useState("");
  
  const createCategory = useCreateCategory();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createCategory.mutate({ data: { name, description } }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetCategoriesQueryKey() });
        setShowModal(false);
        setName("");
        setDescription("");
        toast({ title: "Kategori Berhasil Ditambahkan" });
      },
      onError: (err: any) => {
        toast({ title: "Gagal Menambahkan Kategori", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Kategori Buku</h1>
        <button className="btn btn-primary fw-bold" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Tambah Kategori
        </button>
      </div>

      <div className="card shadow-sm border-0">
        <div className="card-body p-0">
          {isLoading ? (
            <div className="text-center py-5">
              <div className="spinner-border text-primary" role="status"></div>
            </div>
          ) : (
            <div className="table-responsive">
              <table className="table table-hover table-striped align-middle mb-0">
                <thead className="table-light">
                  <tr>
                    <th scope="col" className="ps-4">No</th>
                    <th scope="col">Nama Kategori</th>
                    <th scope="col">Deskripsi</th>
                    <th scope="col" className="text-center">Jumlah Buku</th>
                    <th scope="col" className="text-end pe-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {categories?.map((cat, index) => (
                    <tr key={cat.id}>
                      <td className="ps-4">{index + 1}</td>
                      <td className="fw-bold">{cat.name}</td>
                      <td className="text-secondary">{cat.description || '-'}</td>
                      <td className="text-center">
                        <span className="badge bg-info text-dark rounded-pill px-3">{cat.bookCount || 0}</span>
                      </td>
                      <td className="text-end pe-4">
                        <button className="btn btn-sm btn-outline-secondary me-2">
                          <i className="bi bi-pencil"></i>
                        </button>
                      </td>
                    </tr>
                  ))}
                  {!categories || categories.length === 0 && (
                    <tr>
                      <td colSpan={5} className="text-center py-4 text-muted">Belum ada kategori.</td>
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
                <h5 className="modal-title fw-bold">Tambah Kategori Baru</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="mb-3">
                    <label className="form-label fw-bold">Nama Kategori</label>
                    <input 
                      type="text" 
                      className="form-control" 
                      required 
                      value={name}
                      onChange={e => setName(e.target.value)}
                      placeholder="Misal: Fiksi, Sains, Sejarah"
                    />
                  </div>
                  <div className="mb-4">
                    <label className="form-label fw-bold">Deskripsi</label>
                    <textarea 
                      className="form-control" 
                      rows={3}
                      value={description}
                      onChange={e => setDescription(e.target.value)}
                      placeholder="Deskripsi singkat tentang kategori ini"
                    ></textarea>
                  </div>
                  <div className="d-flex justify-content-end gap-2">
                    <button type="button" className="btn btn-light fw-bold" onClick={() => setShowModal(false)}>Batal</button>
                    <button type="submit" className="btn btn-primary fw-bold" disabled={createCategory.isPending}>
                      {createCategory.isPending ? 'Menyimpan...' : 'Simpan'}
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