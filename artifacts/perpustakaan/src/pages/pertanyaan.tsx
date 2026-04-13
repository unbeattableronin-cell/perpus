import { Breadcrumb, BreadcrumbItem, BreadcrumbLink, BreadcrumbList, BreadcrumbPage, BreadcrumbSeparator } from "@/components/ui/breadcrumb";
import { Accordion, AccordionContent, AccordionItem, AccordionTrigger } from "@/components/ui/accordion";
import { Card, CardContent } from "@/components/ui/card";
import { Button } from "@/components/ui/button";
import { Headset } from "lucide-react";

export default function Pertanyaan() {
  const faqs = [
    {
      q: "Bagaimana cara mendaftar menjadi anggota perpustakaan?",
      a: "Anda dapat mendaftar dengan membawa kartu identitas diri (KTP/KTM/Kartu Pelajar) ke meja layanan pendaftaran. Admin akan mendaftarkan data diri Anda dan memberikan kartu anggota."
    },
    {
      q: "Berapa lama masa pinjam buku?",
      a: "Masa pinjam buku adalah 7 hari. Anda dapat memperpanjang masa pinjam maksimal 1 kali sebelum tanggal jatuh tempo dengan melapor ke admin."
    },
    {
      q: "Berapa maksimal buku yang dapat dipinjam?",
      a: "Setiap anggota dapat meminjam maksimal 3 buku secara bersamaan."
    },
    {
      q: "Apakah ada denda jika terlambat mengembalikan buku?",
      a: "Sistem belum menerapkan denda otomatis, namun keterlambatan akan dicatat dalam histori peminjaman anggota yang dapat mempengaruhi batas pinjam."
    },
    {
      q: "Bagaimana jika buku yang dipinjam hilang atau rusak?",
      a: "Peminjam wajib mengganti dengan buku yang sama, atau mengganti seharga buku tersebut ditambah biaya administrasi."
    }
  ];

  return (
    <div className="space-y-6">
      <Breadcrumb>
        <BreadcrumbList>
          <BreadcrumbItem>
            <BreadcrumbLink href="/">Bantuan</BreadcrumbLink>
          </BreadcrumbItem>
          <BreadcrumbSeparator />
          <BreadcrumbItem>
            <BreadcrumbPage>Pertanyaan Umum</BreadcrumbPage>
          </BreadcrumbItem>
        </BreadcrumbList>
      </Breadcrumb>

      <div>
        <h1 className="text-3xl font-bold tracking-tight">Pertanyaan Umum</h1>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2">
          <Card>
            <CardContent className="p-6">
              <Accordion type="single" collapsible className="w-full">
                {faqs.map((faq, index) => (
                  <AccordionItem key={index} value={`item-${index}`}>
                    <AccordionTrigger className="text-left font-semibold text-base hover:no-underline hover:text-primary">
                      <div className="flex items-start gap-3">
                        <span className="flex items-center justify-center bg-primary/10 text-primary rounded-full w-6 h-6 text-sm shrink-0">
                          {index + 1}
                        </span>
                        {faq.q}
                      </div>
                    </AccordionTrigger>
                    <AccordionContent className="text-muted-foreground pl-9 leading-relaxed">
                      {faq.a}
                    </AccordionContent>
                  </AccordionItem>
                ))}
              </Accordion>
            </CardContent>
          </Card>
        </div>
        
        <div>
          <Card className="bg-primary text-primary-foreground border-transparent shadow-md">
            <CardContent className="p-8 text-center flex flex-col items-center">
              <Headset className="w-16 h-16 mb-6 opacity-90" />
              <h3 className="text-xl font-bold mb-2">Butuh Bantuan Lain?</h3>
              <p className="text-primary-foreground/80 text-sm mb-8 leading-relaxed">
                Silakan hubungi pustakawan atau admin yang bertugas di perpustakaan jika Anda memiliki pertanyaan spesifik.
              </p>
              <Button variant="secondary" className="w-full font-semibold">
                Hubungi Admin
              </Button>
            </CardContent>
          </Card>
        </div>
      </div>
    </div>
  );
}