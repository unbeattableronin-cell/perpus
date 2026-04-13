import { useState } from "react";
import { useGetLoans, getGetLoansQueryKey, useReturnLoan, GetLoansStatus } from "@workspace/api-client-react";
import { useQueryClient } from "@tanstack/react-query";
import { useToast } from "@/hooks/use-toast";
import { format, isPast, parseISO } from "date-fns";
import { Button } from "@/components/ui/button";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { Badge } from "@/components/ui/badge";
import { Skeleton } from "@/components/ui/skeleton";
import { Plus, CheckCircle2 } from "lucide-react";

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
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
        <h1 className="text-3xl font-bold tracking-tight">Transaksi Peminjaman</h1>
        <Button>
          <Plus className="mr-2 h-4 w-4" />
          Peminjaman Baru
        </Button>
      </div>

      <div className="p-4 bg-card border rounded-lg shadow-sm">
        <div className="flex flex-wrap gap-2">
          <Button 
            variant={statusFilter === '' ? "default" : "outline"} 
            size="sm"
            className="rounded-full"
            onClick={() => setStatusFilter("")}
          >
            Semua
          </Button>
          <Button 
            variant={statusFilter === 'active' ? "default" : "outline"} 
            size="sm"
            className="rounded-full"
            onClick={() => setStatusFilter("active")}
          >
            Aktif
          </Button>
          <Button 
            variant={statusFilter === 'overdue' ? "destructive" : "outline"} 
            size="sm"
            className="rounded-full"
            onClick={() => setStatusFilter("overdue")}
          >
            Terlambat
          </Button>
          <Button 
            variant={statusFilter === 'returned' ? "secondary" : "outline"} 
            size="sm"
            className={statusFilter === 'returned' ? "bg-emerald-100 text-emerald-800 hover:bg-emerald-200 rounded-full" : "rounded-full"}
            onClick={() => setStatusFilter("returned")}
          >
            Selesai
          </Button>
        </div>
      </div>

      <div className="bg-card border rounded-lg shadow-sm overflow-hidden">
        {isLoading ? (
          <div className="p-8 space-y-4">
            {[1, 2, 3, 4, 5].map((i) => (
              <Skeleton key={i} className="h-12 w-full" />
            ))}
          </div>
        ) : (
          <Table>
            <TableHeader className="bg-muted/50">
              <TableRow>
                <TableHead>Peminjam</TableHead>
                <TableHead>Buku</TableHead>
                <TableHead>Tanggal Pinjam</TableHead>
                <TableHead>Jatuh Tempo</TableHead>
                <TableHead>Status</TableHead>
                <TableHead className="text-right">Aksi</TableHead>
              </TableRow>
            </TableHeader>
            <TableBody>
              {loans?.map((loan) => {
                const isOverdue = loan.status === 'overdue' || (loan.status === 'active' && isPast(parseISO(loan.dueDate)));
                return (
                  <TableRow key={loan.id}>
                    <TableCell className="font-semibold">{loan.memberName}</TableCell>
                    <TableCell>{loan.bookTitle}</TableCell>
                    <TableCell className="text-sm">{format(new Date(loan.borrowDate), 'dd MMM yyyy')}</TableCell>
                    <TableCell className="text-sm">
                      <span className={isOverdue && loan.status !== 'returned' ? 'text-destructive font-semibold' : ''}>
                        {format(new Date(loan.dueDate), 'dd MMM yyyy')}
                      </span>
                    </TableCell>
                    <TableCell>
                      {loan.status === 'returned' && (
                        <Badge variant="outline" className="bg-emerald-50 text-emerald-700 border-emerald-200">Dikembalikan</Badge>
                      )}
                      {(loan.status === 'active' && !isOverdue) && (
                        <Badge>Aktif</Badge>
                      )}
                      {isOverdue && loan.status !== 'returned' && (
                        <Badge variant="destructive">Terlambat</Badge>
                      )}
                    </TableCell>
                    <TableCell className="text-right">
                      {loan.status !== 'returned' && (
                        <Button 
                          variant="outline" 
                          size="sm"
                          className="text-emerald-600 border-emerald-200 hover:bg-emerald-50 hover:text-emerald-700"
                          onClick={() => handleReturn(loan.id)}
                        >
                          <CheckCircle2 className="h-4 w-4 mr-1" />
                          Kembali
                        </Button>
                      )}
                    </TableCell>
                  </TableRow>
                );
              })}
              {!loans?.length && (
                <TableRow>
                  <TableCell colSpan={6} className="h-24 text-center text-muted-foreground">
                    Data peminjaman tidak ditemukan.
                  </TableCell>
                </TableRow>
              )}
            </TableBody>
          </Table>
        )}
      </div>
    </div>
  );
}