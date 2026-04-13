import { useState } from "react";
import { useGetBooks, getGetBooksQueryKey, useCreateBook, useGetCategories, getGetCategoriesQueryKey } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";

export default function Buku() {
  const [search, setSearch] = useState("");
  const { data: booksData, isLoading } = useGetBooks({ search }, {
    query: {
      queryKey: getGetBooksQueryKey({ search })
    }
  });

  const { data: categories } = useGetCategories({
    query: { queryKey: getGetCategoriesQueryKey() }
  });

  const [showModal, setShowModal] = useState(false);
  const [title, setTitle] = useState("");
  const [author, setAuthor] = useState("");
  const [isbn, setIsbn] = useState("");
  const [categoryId, setCategoryId] = useState("");
  const [stock, setStock] = useState("1");
  const [publishedYear, setPublishedYear] = useState("");
  
  const createBook = useCreateBook();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    createBook.mutate({ 
      data: { 
        title, 
        author, 
        isbn, 
        categoryId: Number(categoryId), 
        stock: Number(stock),
        publishedYear: publishedYear ? Number(publishedYear) : undefined
      } 
    }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetBooksQueryKey() });
        setShowModal(false);
        setTitle(""); setAuthor(""); setIsbn(""); setCategoryId(""); setStock("1"); setPublishedYear("");
        toast({ title: "Buku Berhasil Ditambahkan" });
      },
      onError: (err: any) => {
        toast({ title: "Gagal Menambahkan Buku", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Data Buku</h1>
        <button className="btn btn-primary fw-bold" onClick={() => setShowModal(true)}>
          <i className="bi bi-plus-lg me-2"></i>Tambah Buku
        </button>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-3">
          <div className="row g-3">
            <div className="col-md-6 col-lg-4">
              <div className="input-group">
                <span className="input-group-text bg-light border-end-0"><i className="bi bi-search text-muted"></i></span>
                <input 
                  type="text" 
                  className="form-control border-start-0 ps-0" 
                  placeholder="Cari judul, pengarang, ISBN..." 
                  value={search}
                  onChange={(e) => setSearch(e.target.value)}
                />
              </div>
            </div>
            <div className="col-md-6 col-lg-3">
              <select className="form-select bg-light">
                <option value="">Semua Kategori</option>
                {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
              </select>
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
                    <th scope="col" className="ps-4">Info Buku</th>
                    <th scope="col">Kategori</th>
                    <th scope="col">Stok</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="text-end pe-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {booksData?.books?.map((book) => (
                    <tr key={book.id}>
                      <td className="ps-4">
                        <div className="d-flex align-items-center">
                          <div className="bg-light rounded d-flex align-items-center justify-content-center me-3" style={{ width: "40px", height: "55px" }}>
                            <i className="bi bi-book text-secondary fs-4"></i>
                          </div>
                          <div>
                            <div className="fw-bold">{book.title}</div>
                            <div className="small text-muted">{book.author} &bull; ISBN: {book.isbn}</div>
                          </div>
                        </div>
                      </td>
                      <td><span className="badge bg-secondary rounded-pill fw-normal">{book.categoryName}</span></td>
                      <td>
                        <div className="fw-bold">{book.available} / {book.stock}</div>
                        <div className="small text-muted">Tersedia</div>
                      </td>
                      <td>
                        {book.available > 0 ? (
                          <span className="badge bg-success bg-opacity-10 text-success border border-success-subtle">Tersedia</span>
                        ) : (
                          <span className="badge bg-danger bg-opacity-10 text-danger border border-danger-subtle">Dipinjam</span>
                        )}
                      </td>
                      <td className="text-end pe-4">
                        <button className="btn btn-sm btn-light text-primary me-2"><i className="bi bi-eye"></i></button>
                        <button className="btn btn-sm btn-light text-secondary"><i className="bi bi-pencil"></i></button>
                      </td>
                    </tr>
                  ))}
                  {!booksData?.books?.length && (
                    <tr>
                      <td colSpan={5} className="text-center py-5 text-muted">Data buku tidak ditemukan.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
        {booksData && booksData.total > (booksData.limit || 10) && (
          <div className="card-footer bg-white py-3 d-flex justify-content-between align-items-center">
            <span className="text-muted small">Menampilkan 1-10 dari {booksData.total} buku</span>
            <ul className="pagination pagination-sm mb-0">
              <li className="page-item disabled"><a className="page-link" href="#">Batal</a></li>
              <li className="page-item active"><a className="page-link" href="#">1</a></li>
              <li className="page-item"><a className="page-link" href="#">2</a></li>
              <li className="page-item"><a className="page-link" href="#">Lanjut</a></li>
            </ul>
          </div>
        )}
      </div>

      {showModal && (
        <div className="modal show d-block" tabIndex={-1} style={{ backgroundColor: 'rgba(0,0,0,0.5)' }}>
          <div className="modal-dialog modal-dialog-centered modal-lg">
            <div className="modal-content border-0 shadow">
              <div className="modal-header border-bottom-0 pb-0">
                <h5 className="modal-title fw-bold">Tambah Buku Baru</h5>
                <button type="button" className="btn-close" onClick={() => setShowModal(false)}></button>
              </div>
              <div className="modal-body">
                <form onSubmit={handleSubmit}>
                  <div className="row g-3 mb-3">
                    <div className="col-md-12">
                      <label className="form-label fw-bold">Judul Buku</label>
                      <input type="text" className="form-control" required value={title} onChange={e => setTitle(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Pengarang</label>
                      <input type="text" className="form-control" required value={author} onChange={e => setAuthor(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">ISBN</label>
                      <input type="text" className="form-control" required value={isbn} onChange={e => setIsbn(e.target.value)} />
                    </div>
                    <div className="col-md-6">
                      <label className="form-label fw-bold">Kategori</label>
                      <select className="form-select" required value={categoryId} onChange={e => setCategoryId(e.target.value)}>
                        <option value="">Pilih Kategori</option>
                        {categories?.map(c => <option key={c.id} value={c.id}>{c.name}</option>)}
                      </select>
                    </div>
                    <div className="col-md-3">
                      <label className="form-label fw-bold">Tahun Terbit</label>
                      <input type="number" className="form-control" value={publishedYear} onChange={e => setPublishedYear(e.target.value)} />
                    </div>
                    <div className="col-md-3">
                      <label className="form-label fw-bold">Stok Awal</label>
                      <input type="number" className="form-control" min="1" required value={stock} onChange={e => setStock(e.target.value)} />
                    </div>
                  </div>
                  <div className="d-flex justify-content-end gap-2 mt-4">
                    <button type="button" className="btn btn-light fw-bold" onClick={() => setShowModal(false)}>Batal</button>
                    <button type="submit" className="btn btn-primary fw-bold" disabled={createBook.isPending}>
                      {createBook.isPending ? 'Menyimpan...' : 'Simpan Buku'}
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