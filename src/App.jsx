import DataImage from "./data";
import { listTools } from "./data";

function App() {
  return (
    <>
    <div className="hero grid md:grid-cols-2 items-center pt-10 xl:gap-0 gap-6 grib-cols-1">
      <div className="animate__animated animate__fadeInUp animate__delay-3s">
        <div className="flex item-center gap-3 mg-6 bg-zinc-800 w-fit p-4 rounded-2xl">
          <img src={DataImage.HeroImage} alt="Hero Image" className="w-10 rounded-md" />
            <q>kode yang indah, lahir dari ketekunan.😊</q>
        </div>
        <h1 className="text-5xl/tight font-bold mb-6">Hi, saya Aswin Ahmad</h1>
        <p className="text-base/loose mb-6 opacity-50">
          Saya mempunyai ketertarikan dalam bidang Programming, terutama pada
           pembuatan Website, ketertarikan saya pada bidang ini sudah berlangsung lebih
            dari 3 bulan untuk semua Bidang.</p>
            <div className=" flex items-center sm:gap-4 gap-2">
              <a href="#" className="bg-violet-700 p-4 rounded-2xl hover:bg-violet-600">
                Download CV <i className="ri-download-cloud-2-line ri-lg"></i></a>
              <a href="#" className="bg-zinc-700 p-4 rounded-2xl hover:bg-zinc-600">
                Lihat Proyek <i className="ri-arrow-down-line ri-lg"></i></a>
            </div>
      </div>
      <img src={DataImage.HeroImage} alt="Hero Image" className="w-[500px] md:ml-auto"
      animate__animated animate__fadeInUp animate__delay-4s />
    </div>

    {/*  tentang */}
    <div className="tentang mt-32 py-10">
      <div className="xl:w-2/3 lg:w-3/4 w-full mx-auto p-7 bg-zinc-800 rounded-lg">
        <img src={DataImage.HeroImage} alt="Image"className="w-12 rounded-md mb-10 sm:hidden" />
        <p className="text-base/loose mb-10">
          "Halo, saya Aswin Ahmad.
           saya adalah seorang Frontend Web Developer muda berusia 14 tahun yang memiliki ketertarikan
           mendalam pada dunia teknologi.Saat ini,saya duduk di bangku kelas 9 SMP dan aktif membangun
           tampilan website yang interaktif dan modern.
           tidak berhenti di tampilan visual,saya kini sedang menantangkan diri sendiri untuk mendalami 
           backend Development guna menjadi seorang Full stack Developer yang handal di masa depan. 
        </p>
        <div className="flex items-center justify-between">
          <img src={DataImage.HeroImage} alt="Image" className="w-12 rounded-md sm:block
            hidden" />
          <div className="flex items-center gap-6">
            <div>
              <h1 className="text-4xl mb-1">
                1<span className="text-violet-500">+</span>
              </h1>
              <p>Proyek Selesai</p>
            </div>
            <div>
              <h1 className="text-4xl mb-1">
                3<span className="text-violet-500">+</span>
              </h1>
              Bulan pengalaman
            </div>
          </div>
        </div>
      </div>

      <div className="tools mt-32">
         <h1 className="text-4xl/snug font-bold mb-4">tools yang di pakai</h1>
         <p className="xl:w-2/5 lg:w-2/4 md:w-2/3 sm:w-3/4 w:full text-base/loose opacity-50">berikut ini beberapa tools yang
          biasa saya pakai buat pembuatan website</p>
          <div className="tools-box mt-14 lg:grid grid-cols-4 md:grid-cols-3 sm:grid-cols-2
          grid-cols-1 gap-4">

          {listTools.map(tool => (
             <div className="flex items-center gap-2 p-3 border border-zinc-600  rounded-md group
               hover:bg-zinc-800" key={tool.id}>
              <img src={tool.gambar} alt="tools Image" className="w-14 bg-zinc-800 p-1 group-hover:bg-zinc-900" />
              <div>
                <h4 className="font-blod">{tool.nama}</h4>
                <p className="opacity-50">{tool.ket}</p>
              </div>
            </div>
           ))}
          </div>
      </div>
    </div>
    {/*  tentang */}
    {/* Kontak */}
    <div className="kontak mt-32 p-10">
      <h1 className="text-4xl mb-2 font-bold text-center">Kontak</h1>
      <p className="text-base/loose text-center mb-10 opacity-50">Mari terhubung dengan saya
      </p>
      <form action="action="https://formsubmit.co/aswinbersawdara@gmail.com" method="POST
       className="bg-zinc-800 p-10 w-fit mx-auto rounded-md" autoComplete="off">
        <div className="flex flex-col gap-6">
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Nama Lengkap</label>
            <input type="text" name="Nama" placeholder="masukan nama... " className="border border-zinc-500 p-2 rounded-md"required />
          </div>
          <div className="flex flex-col gap-2">
            <label className="font-semibold">Emai</label>
            <input type="email" name="email" placeholder="masukan email... " className="border border-zinc-500 p-2 rounded-md" required />
          </div>
          <div className="flex flex-col gap-2">
            <label htmlFor="pesan" className="font-semibold">Pesan</label>
            <textarea name="Pesan" id="Pesan" cols="45" rows="7" placeholder="Pesan..." className="border border-zinc-500 p-2 rounded-md" required></textarea>
          </div>
          <div className="text-center">
            <button type="submit" className="bg-violet-700 p-3 rounded-1g w-full cursor-pointer border
               border-zinc-600 hover:bg-violet-600">Kirim pesan</button>
          </div>
        </div>
      </form>

    </div>
    {/* Kontak */}
    </>
  )
}

export default App;
