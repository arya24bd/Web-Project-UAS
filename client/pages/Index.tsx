import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { Heart, Sparkles } from "lucide-react";
import { useNavigate } from "react-router-dom";

const PRODUCTS = [
  {
    id: "1",
    name: "Gummy Series: burple",
    description: "Tampil kece dengan Gummy Series: Burple! 💜 Gelang manik estetik ini menonjolkan charm beruang gummy (gummy bear) berwarna ungu transparan yang super gemas. Dipadukan dengan manik hati iridescent yang berkilau dan aksen bunga mini hitam-putih yang memberikan kesan edgy. Aksesoris wajib buat kamu pecinta warna ungu!",
    price: "Rp 13.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F1de042b716e84bfb863a4cf283b68937?format=webp&width=800",
  },
  {
    id: "2",
    name: "Gummy Series: cherriest",
    description: "Cherry on top for your outfit! 🍒✨ Berikan sentuhan segar pada gayamu dengan Gummy Series: Cherriest. Gelang manik transparan ini dihiasi dengan detail buah ceri merah mungil yang ikonik. Perpaduan warna merah ceri dan manik bening menciptakan kesan bersih, manis, dan youthful. Sangat pas dipakai sehari-hari untuk boost suasana hati kamu!",
    price: "Rp 13.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F79f7b9a3727a4db385ffa8b992b906a3?format=webp&width=800",
  },
  {
    id: "3",
    name: "Gummy Series: bink",
    description: "Tambahkan sentuhan manis pada harimu dengan Gummy Series: Bink! Gelang manik handmade ini hadir dengan perpaduan beads transparan yang berkilau, dihiasi aksen pita hati berwarna pink dan charm kupu-kupu yang super cute. Dilengkapi detail buah ceri kecil yang bikin tampilanmu makin playful. Aksesoris sempurna untuk melengkapi gaya kasualmu!",
    price: "Rp 13.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2Fbe3ee9cb7a554c179e43ddb78aa4641e?format=webp&width=800",
  },
  {
    id: "4",
    name: "Clay series",
    description: "Bintang kuning cerah dengan manik-manik berwarna untuk petualangan.",
    price: "Rp 14.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2Fde2c89ce1ab2472cb046c52335649875?format=webp&width=800",
  },
  {
    id: "5",
    name: "Evil eye",
    description: "Biru laut dengan aksen hati yang menenangkan dan memikat.",
    price: "Rp 14.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F3888d7b191a14126957004e6456717cd?format=webp&width=800",
  },
  {
    id: "7",
    name: "Encanted",
    description: "Gelang manis bertema fairy aesthetic dengan perpaduan manik bening dan aksen kupu-kupu biru yang berkilau. Desainnya lembut, elegan, dan cocok untuk kamu yang suka gaya cute, simple, dan dreamy.",
    price: "Rp 13.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F5f67c37f0c2c433cbedec32eb9003b79?format=webp&width=800",
  },
  {
    id: "8",
    name: "Cupid",
    description: "Gelang cantik bernuansa soft pink dengan charm kupu-kupu hologram yang memantulkan kilau lembut saat terkena cahaya. Dihiasi manik silver mini, beads bening, serta aksen hati dan batu pink yang memberi sentuhan romantis dan feminin.",
    price: "Rp 13.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F5e3a2f378ed142bcab84c0054578a0be?format=webp&width=800",
  },
  {
    id: "9",
    name: "Smiley Pink",
    description: "Gelang manik colorful yang membawa vibes ceria dan playful! Dipadukan dengan kombinasi manik bening, merah muda, dan biru yang membuatnya terlihat fun dan eye-catching. Dilengkapi charm smiley kuning yang memberi sentuhan cheerful dan bikin mood jadi lebih happy saat dipakai.",
    price: "Rp 9.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F999c8a257e3842ce9b9bae2478bae4ca?format=webp&width=800",
  },
  {
    id: "10",
    name: "Smiley Blue",
    description: "Gelang manik bernuansa ceria dengan perpaduan warna bening, biru, dan sedikit sentuhan pink yang membuat tampilannya playful namun tetap soft. Dilengkapi charm smiley biru yang memberi vibes positif dan fun setiap kali dipakai.",
    price: "Rp 9.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F25f460feecc0432f9de758ebf8797b49?format=webp&width=800",
  },
  {
    id: "11",
    name: "Bzzz Bee",
    description: "Gelang cantik bernuansa fresh dengan perpaduan hijau, putih, dan manik bening yang memberi kesan natural & calm. Dihiasi dua charm bunga biru dan pink serta detail manik hitam-kuning kecil yang menyerupai lebah, membuatnya terlihat playful dan unik.",
    price: "Rp 14.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F837a24202a3445ee89c29902281d97ae?format=webp&width=800",
  },
  {
    id: "12",
    name: "Smile 4 u",
    description: "Gelang bening bernuansa soft dan cheerful, dihiasi kombinasi manik putih–hijau pastel yang memberi kesan fresh dan clean. Dilengkapi charm smiley kuning transparan serta bunga senyum kecil yang membuat gelang ini terlihat lucu, ceria, dan bikin mood langsung naik.",
    price: "Rp 14.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F948fc4e28dcf4c8b9660d844f2d52b1d?format=webp&width=800",
  },
  {
    id: "13",
    name: "Heart Attack",
    description: "Heart Attack ini memiliki desain manis dan playful dengan perpaduan manik-manik silver yang elegan dan charm bertema cinta serta imajinasi. Dua bead berbentuk hati satu merah metalik dan satu pink transparan menjadi highlight yang memberi kesan romantis dan ceria.",
    price: "Rp 14.500",
    image:
      "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F376040a9b7014ded9376df85e8094e74?format=webp&width=800",
  },
];

export default function Index() {
  const navigate = useNavigate();

  return (
    <Layout>
      {/* Hero Section */}
      <section
        className="relative overflow-hidden w-full px-4 py-12 md:py-20"
        style={{
          backgroundImage:
            'url("https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F96e4c11e4f1a4134a4aab8f014a80d11?format=webp&width=800")',
          backgroundSize: "cover",
          backgroundPosition: "center",
          backgroundAttachment: "fixed",
        }}
      >
        {/* Background Dark Overlay */}
        <div className="absolute inset-0 z-0" style={{
          background: 'linear-gradient(to bottom right, rgba(200,180,200,0.6), rgba(220,210,230,0.65), rgba(200,180,200,0.6))'
        }} />
        <div className="absolute top-0 right-0 w-96 h-96 bg-pastel-mint/5 rounded-full -z-10 blur-3xl" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-pastel-pink/5 rounded-full -z-10 blur-3xl" />

        <div className="max-w-7xl mx-auto relative z-10">
          <div className="max-w-3xl mx-auto text-center space-y-6 md:space-y-8">
            {/* Main Title */}
            <div className="space-y-4">
              <h1 className="text-4xl md:text-6xl lg:text-7xl font-bold text-foreground font-display leading-tight">
                Percantik Harimu dengan{" "}
                <span className="bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  BunnyBeads
                </span>{" "}
                ✨
              </h1>
            </div>

            {/* Subtitle */}
            <p className="text-lg md:text-xl text-muted-foreground max-w-2xl mx-auto leading-relaxed">
              Gelang manik-manik lucu buatan tangan untuk melengkapi gayamu.
              Dibuat dengan cinta, dipakai dengan bangga.
            </p>

            {/* CTA Button */}
            <div className="pt-4">
              <button
                onClick={() => navigate("/koleksi")}
                className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-8 py-4 rounded-full font-bold text-lg hover:shadow-xl transition-all hover:scale-105 active:scale-95"
              >
                Jelajahi Koleksi
              </button>
            </div>
          </div>

          {/* Hero Decorative Elements */}
          <div className="mt-16 md:mt-20 flex justify-center items-center gap-8 flex-wrap">
            <div className="flex items-center gap-2 text-sm md:text-base text-foreground">
              <Sparkles className="w-5 h-5 text-primary" />
              <span>100% Handmade</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-foreground">
              <Heart className="w-5 h-5 text-accent" />
              <span>Dibuat dengan Cinta</span>
            </div>
            <div className="flex items-center gap-2 text-sm md:text-base text-foreground">
              <span>🐰</span>
              <span>Gen Z Approved</span>
            </div>
          </div>
        </div>
      </section>

      {/* Product Showcase Section */}
      <section className="w-full px-4 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h2 className="text-3xl md:text-5xl font-bold text-foreground font-display">
              Koleksi Favorit Kami
            </h2>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Pilihan gelang terbaik kami yang akan membuat hari-harimu lebih
              berwarna
            </p>
          </div>

          {/* Product Grid */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 md:gap-8">
            {PRODUCTS.map((product) => (
              <ProductCard
                key={product.id}
                {...product}
              />
            ))}
          </div>
        </div>
      </section>

      {/* About Section */}
      <section className="w-full px-4 py-16 md:py-20 bg-gradient-to-br from-pastel-soft-pink via-background to-pastel-soft-lilac">
        <div className="max-w-7xl mx-auto">
          <div className="max-w-2xl mx-auto text-center space-y-8">
            {/* Decorative Icon */}
            <div className="flex justify-center">
              <div className="text-8xl">🐰</div>
            </div>

            {/* About Content */}
            <div className="space-y-4">
              <h2 className="text-3xl md:text-4xl font-bold text-foreground font-display">
                Tentang BunnyBeads
              </h2>
              <p className="text-lg text-muted-foreground leading-relaxed">
                BunnyBeads lahir dari cinta mendalam untuk fashion yang
                menyenangkan dan berkelanjutan. Setiap gelang dibuat dengan
                tangan dengan perhatian terhadap detail, menggunakan manik-manik
                berkualitas tinggi dan benang yang tahan lama.
              </p>
              <p className="text-lg text-muted-foreground leading-relaxed">
                Kami percaya bahwa setiap orang berhak merasa istimewa dan
                cantik. Gelang kami bukan hanya aksesori, tetapi ekspresi
                personal yang indah untuk budaya Gen Z modern.
              </p>
            </div>

            {/* About Stats or Features */}
            <div className="grid grid-cols-2 gap-6 pt-6">
              <div className="space-y-2">
                <p className="text-2xl md:text-3xl font-bold text-primary">
                  ∞
                </p>
                <p className="text-sm text-muted-foreground">Warna Tersedia</p>
              </div>
              <div className="space-y-2">
                <p className="text-2xl md:text-3xl font-bold text-secondary">
                  ✋
                </p>
                <p className="text-sm text-muted-foreground">100% Handmade</p>
              </div>
            </div>

            {/* Tagline */}
            <p className="text-xl md:text-2xl font-bold text-foreground pt-6">
              Dibuat dengan <Heart className="inline w-6 h-6 text-primary" />{" "}
              untuk kamu yang spesial
            </p>
          </div>
        </div>
      </section>

      {/* Call to Action Section */}
      <section className="w-full px-4 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <div className="bg-gradient-to-r from-primary/30 via-secondary/20 to-accent/30 rounded-3xl p-8 md:p-12 text-center space-y-6">
            <h3 className="text-2xl md:text-4xl font-bold text-foreground font-display">
              Siap Mempercantik Hari-Harimu?
            </h3>
            <p className="text-muted-foreground max-w-xl mx-auto">
              Bergabunglah dengan ribuan pelanggan yang sudah merasakan keindahan
              koleksi BunnyBeads kami
            </p>
            <button
              onClick={() => navigate("/koleksi")}
              className="inline-block bg-gradient-to-r from-primary to-secondary text-white px-8 py-3 rounded-full font-bold hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              Lihat Semua Koleksi
            </button>
          </div>
        </div>
      </section>
    </Layout>
  );
}
