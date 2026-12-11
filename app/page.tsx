import Image from "next/image";

export default function Home() {
  return (
    <main className="bg-white">
      <div className="text-blue-950 font-bold flex justify-between items-center gap-20 pl-10 pr-10 bg-white h-20">
        <Image
          src="/logo (1).png"
          alt="log"
          width={150}
          height={150}
        />

        <div className="flex items-center gap-12 pl-40 font-semibold">
          <a href="#" className="hover:text-red-600 transition-colors">Beranda</a>
          <a href="#" className="hover:text-red-600 transition-colors">Profil</a>
          <a href="#" className="hover:text-red-600  transition-colors">Kebijakan</a>
          <a href="#" className="hover:text-red-600  transition-colors">Galeri</a>
          <a href="#" className="hover:text-red-600  transition-colors">Event</a>
          <a href="#" className="hover:text-red-600  transition-colors">Layanan</a>
        </div>

        <input className="bg-gray-200 border-gray-400 pl-2 pt-2 pr-2 flex rounded-full text-black"
          type="text" placeholder="searching..." />
      </div>
      <div>
        <Image src="/hometop-bg.png"
          alt="bg"
          className="pr-60"
          width={1200}
          height={100}
        />
      </div>
      <div className="pl-10 justify-between flex ">
        <Image
          src="/hometop.png"
          alt="orang"
          className="w-auto h-100"
          width={500}
          height={400}
        />
       <div>
      <h1 className="text-3xl font-bold text-[#25286C]">
        BERGERAK,BERSATU,BERPRESTASI <br />
      </h1>

      <p className="mt-3 text-xl text-[#25286C] leading-6">
        Kementerian Pemuda dan Olahraga berfokus pada pengembangan bakat generasi muda, pembinaan prestasi olahraga, dan kemajuan kegiatan kepemudaan di seluruh Indonesia.
      </p>

      <a href="" className="mt-10  bg-[#25286C] text-white px-10 py-4 rounded-full">
        PROFIL KEMENPORA 
      </a>
    </div>
    </div>
     <div>
            <Image 
            src="/olah.jpg" 
            alt="olahraga"
            className="w-full h-150"
            width={1600}
            height={600}
             />
          </div>
      {/* div untuk baris konten */}
      <div className="px-40 py-10 bg-white text-black grid grid-cols-3 gap-10">
        {/* div untuk membuat kontainer item */}
        <div className="bg-white rounded-lg hover:bg-red-600  ">
          <Image src="/o.jpg"
            alt="info"
            width={400}
            height={400}
          />
          <div className="p-4 hover:text-white">

             <div className="items-center justify-center border-black bg-red-600 rounded-full">Berita</div>
            <div>Selasa, 18 Agustus 2026</div>
            <h1>Ikuti Karnaval Bersatu Harmoni Nusantara, Menpora Erick Ingatkan Kerasnya Perjuangan Para Atlet Kibarkan Merah Putih</h1>
            
          </div>

        </div>
        <div className="bg-white rounded-lg  hover:bg-red-600  ">
          <Image src="/o.jpg"
            alt="info"
            width={400}
            height={400}
          />
          <div className="p-4 hover:text-white">

             <div className="items-center justify-center border-black bg-red-600 rounded-full">Berita</div>
            <div>Selasa, 18 Agustus 2026</div>
            <h1>Ikuti Karnaval Bersatu Harmoni Nusantara, Menpora Erick Ingatkan Kerasnya Perjuangan Para Atlet Kibarkan Merah Putih</h1>
            
          </div>

        </div>
        <div className="bg-white rounded-lg  hover:bg-red-600  ">
          <Image src="/o.jpg"
            alt="info"
            width={400}
            height={400}
          />
          <div className="p-4 hover:text-white">

             <div className="items-center justify-center border-black bg-red-600 rounded-full">Berita</div>
            <div>Selasa, 18 Agustus 2026</div>
            <h1>Ikuti Karnaval Bersatu Harmoni Nusantara, Menpora Erick Ingatkan Kerasnya Perjuangan Para Atlet Kibarkan Merah Putih</h1>
            
          </div>

        </div>
        <div>
        </div>
      </div>
    </main>
  );
}