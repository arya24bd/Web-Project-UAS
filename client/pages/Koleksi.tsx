import Layout from "@/components/Layout";
import ProductCard from "@/components/ProductCard";
import { ArrowLeft } from "lucide-react";
import { Link } from "react-router-dom";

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

export default function Koleksi() {
  return (
    <Layout>
      <section className="w-full px-4 py-16 md:py-20">
        <div className="max-w-7xl mx-auto">
          <Link to="/" className="inline-flex items-center gap-2 text-primary hover:text-secondary mb-12">
            <ArrowLeft className="w-4 h-4" />
            Kembali ke Beranda
          </Link>

          {/* Section Header */}
          <div className="text-center mb-12 md:mb-16 space-y-4">
            <h1 className="text-3xl md:text-5xl font-bold text-foreground font-display">
              Koleksi Lengkap
            </h1>
            <p className="text-muted-foreground max-w-2xl mx-auto">
              Temukan gelang manik-manik buatan tangan kami yang penuh warna dan gaya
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
    </Layout>
  );
}
