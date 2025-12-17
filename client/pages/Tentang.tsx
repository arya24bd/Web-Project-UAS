import Layout from "@/components/Layout";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

export default function Tentang() {
  return (
    <Layout>
      <div className="w-full px-4 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
        <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-secondary mb-8">
          <ArrowLeft className="w-4 h-4" />
          Kembali ke Beranda
        </Link>
        
        <div className="max-w-3xl mx-auto space-y-8">
          <div className="text-center space-y-4">
            <h1 className="text-4xl md:text-5xl font-bold text-foreground font-display">
              Tentang BunnyBeads
            </h1>
          </div>

          <div className="bg-gradient-to-br from-pastel-pink/20 to-pastel-lilac/20 rounded-3xl p-8 md:p-10">
            <p className="text-base md:text-lg text-foreground leading-relaxed space-y-4">
              <span className="block mb-4">
                Hai, Bestie! Selamat datang di BunnyBeads. 🐰✨
              </span>

              <span className="block">
                Kami adalah UMKM lokal yang percaya bahwa aksesoris kecil bisa bikin hari kamu makin berwarna. Di sini, kamu bisa menemukan koleksi gelang lucu, unik, dan aesthetic yang pas banget buat dipakai sehari-hari atau hangout bareng teman.
              </span>

              <span className="block">
                Yuk, temukan gelang favoritmu dan pesan dengan mudah lewat toko resmi kami di Tokopedia dan Shopee!
              </span>
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 pt-8">
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent">100%</p>
              <p className="text-sm text-muted-foreground">Handmade dengan Cinta</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold bg-gradient-to-r from-secondary to-accent bg-clip-text text-transparent">∞</p>
              <p className="text-sm text-muted-foreground">Warna Pilihan</p>
            </div>
            <div className="text-center space-y-2">
              <p className="text-3xl font-bold bg-gradient-to-r from-accent to-primary bg-clip-text text-transparent">💜</p>
              <p className="text-sm text-muted-foreground">Dibuat Dengan Hati</p>
            </div>
          </div>
        </div>
        </div>
      </div>
    </Layout>
  );
}
