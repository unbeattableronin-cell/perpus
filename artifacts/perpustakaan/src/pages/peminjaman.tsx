import { useState } from "react";
import { useGetLoans, getGetLoansQueryKey, useReturnLoan, GetLoansStatus } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { format, isPast, parseISO } from "date-fns";

export default function Peminjaman() {
  const [statusFilter, setStatusFilter] = useState<GetLoansStatus | "">("");
  const { data: loans, isLoading } = useGetLoans(
    { status: statusFilter ? statusFilter : undefined }, 
    { query: { queryKey: getGetLoansQueryKey({ status: statusFilter ? statusFilter : undefined }) } }
  );

  const returnLoan = useReturnLoan();
  const queryClient = useQueryClient();
  const { toast } = useToast();

  const handleReturn = (id: number) => {
    if (!confirm('Tandai buku ini sebagai telah dikembalikan?')) return;
    
    returnLoan.mutate({ id }, {
      onSuccess: () => {
        queryClient.invalidateQueries({ queryKey: getGetLoansQueryKey() });
        toast({ title: "Buku Berhasil Dikembalikan" });
      },
      onError: (err: any) => {
        toast({ title: "Gagal Proses Pengembalian", description: err.message, variant: "destructive" });
      }
    });
  };

  return (
    <div>
      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Transaksi Peminjaman</h1>
        <button className="btn btn-primary fw-bold">
          <i className="bi bi-plus-lg me-2"></i>Peminjaman Baru
        </button>
      </div>

      <div className="card shadow-sm border-0 mb-4">
        <div className="card-body p-3">
          <div className="d-flex gap-2">
            <button 
              className={`btn btn-sm px-4 fw-bold rounded-pill ${statusFilter === '' ? 'btn-dark' : 'btn-outline-secondary'}`}
              onClick={() => setStatusFilter("")}
            >
              Semua
            </button>
            <button 
              className={`btn btn-sm px-4 fw-bold rounded-pill ${statusFilter === 'active' ? 'btn-primary' : 'btn-outline-secondary'}`}
              onClick={() => setStatusFilter("active")}
            >
              Aktif
            </button>
            <button 
              className={`btn btn-sm px-4 fw-bold rounded-pill ${statusFilter === 'overdue' ? 'btn-danger' : 'btn-outline-secondary'}`}
              onClick={() => setStatusFilter("overdue")}
            >
              Terlambat
            </button>
            <button 
              className={`btn btn-sm px-4 fw-bold rounded-pill ${statusFilter === 'returned' ? 'btn-success' : 'btn-outline-secondary'}`}
              onClick={() => setStatusFilter("returned")}
            >
              Selesai
            </button>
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
                    <th scope="col" className="ps-4">Peminjam</th>
                    <th scope="col">Buku</th>
                    <th scope="col">Tanggal Pinjam</th>
                    <th scope="col">Jatuh Tempo</th>
                    <th scope="col">Status</th>
                    <th scope="col" className="text-end pe-4">Aksi</th>
                  </tr>
                </thead>
                <tbody>
                  {loans?.map((loan) => {
                    const isOverdue = loan.status === 'overdue' || (loan.status === 'active' && isPast(parseISO(loan.dueDate)));
                    return (
                      <tr key={loan.id}>
                        <td className="ps-4 fw-bold">{loan.memberName}</td>
                        <td>{loan.bookTitle}</td>
                        <td>{format(new Date(loan.borrowDate), 'dd MMM yyyy')}</td>
                        <td>
                          <span className={isOverdue ? 'text-danger fw-bold' : ''}>
                            {format(new Date(loan.dueDate), 'dd MMM yyyy')}
                          </span>
                        </td>
                        <td>
                          {loan.status === 'returned' && <span className="badge bg-success">Dikembalikan</span>}
                          {(loan.status === 'active' && !isOverdue) && <span className="badge bg-primary">Aktif</span>}
                          {isOverdue && loan.status !== 'returned' && <span className="badge bg-danger">Terlambat</span>}
                        </td>
                        <td className="text-end pe-4">
                          {loan.status !== 'returned' && (
                            <button 
                              className="btn btn-sm btn-outline-success fw-bold"
                              onClick={() => handleReturn(loan.id)}
                            >
                              <i className="bi bi-check2-circle me-1"></i>Kembali
                            </button>
                          )}
                        </td>
                      </tr>
                    );
                  })}
                  {!loans?.length && (
                    <tr>
                      <td colSpan={6} className="text-center py-5 text-muted">Data peminjaman tidak ditemukan.</td>
                    </tr>
                  )}
                </tbody>
              </table>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}