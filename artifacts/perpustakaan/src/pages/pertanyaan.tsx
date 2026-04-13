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
    <div>
      <nav aria-label="breadcrumb">
        <ol className="breadcrumb">
          <li className="breadcrumb-item"><a href="#" className="text-decoration-none">Bantuan</a></li>
          <li className="breadcrumb-item active" aria-current="page">Pertanyaan Umum</li>
        </ol>
      </nav>

      <div className="d-flex justify-content-between flex-wrap flex-md-nowrap align-items-center pt-3 pb-2 mb-4 border-bottom">
        <h1 className="h2 fw-bold">Pertanyaan Umum</h1>
      </div>

      <div className="row">
        <div className="col-lg-8">
          <div className="card shadow-sm border-0">
            <div className="card-body p-4">
              {faqs.map((faq, index) => (
                <div key={index} className="mb-4 pb-4 border-bottom">
                  <h5 className="fw-bold d-flex align-items-start mb-3">
                    <span className="badge bg-primary rounded-circle p-2 me-3 fs-6 d-flex align-items-center justify-content-center" style={{ width: "32px", height: "32px" }}>
                      {index + 1}
                    </span>
                    {faq.q}
                  </h5>
                  <div className="bg-light p-3 rounded text-secondary ms-5 border border-light-subtle">
                    {faq.a}
                  </div>
                </div>
              ))}
            </div>
          </div>
        </div>
        <div className="col-lg-4">
          <div className="card shadow-sm border-0 bg-primary text-white mt-4 mt-lg-0">
            <div className="card-body p-4 text-center">
              <i className="bi bi-headset display-4 mb-3 d-block"></i>
              <h5 className="fw-bold">Butuh Bantuan Lain?</h5>
              <p className="small mb-4 opacity-75">Silakan hubungi pustakawan atau admin yang bertugas di perpustakaan.</p>
              <button className="btn btn-light text-primary fw-bold w-100">Hubungi Admin</button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}