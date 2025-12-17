import { Heart } from "lucide-react";
import { Link } from "react-router-dom";

const socialLogos = [
  {
    name: "Instagram",
    url: "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2Fbee41951e56d4878b07e9615db6dd38c?format=webp&width=800",
    href: "https://www.instagram.com/bunny.beadsstore/",
  },
  {
    name: "TikTok",
    url: "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F18867831943e470aadb2bf841fd50949?format=webp&width=800",
    href: "https://www.tiktok.com/@bunnybeads.store",
  },
  {
    name: "Facebook",
    url: "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2Ff99f9f015a3e4a0b9a750c3362e816ec?format=webp&width=800",
    href: "https://www.facebook.com/people/BunnyBeads/61582238977291/",
  },
  {
    name: "Shopee",
    url: "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2F9b3877d57b84427aac0e67fde21358ac?format=webp&width=800",
    href: "https://shopee.co.id/bunnybeads555",
  },
  {
    name: "Tokopedia",
    url: "https://cdn.builder.io/api/v1/image/assets%2F814e0d4e15334bf4aac9651febe2057a%2Fe00cdf2e83554f5a93488aa54fa3d872?format=webp&width=800",
    href: "https://www.tokopedia.com/bunny-beads-store",
  },
];

export default function Footer() {
  return (
    <footer className="relative w-full overflow-hidden bg-gradient-to-b from-pastel-pink/10 via-white to-pastel-lilac/15 border-t-2 border-gradient-to-r from-transparent via-pink-300 to-transparent">
      {/* Decorative Elements */}
      <div className="absolute top-0 left-0 w-40 h-40 bg-gradient-to-br from-pastel-pink/20 to-transparent rounded-full blur-3xl -translate-x-20 -translate-y-20" />
      <div className="absolute bottom-0 right-0 w-40 h-40 bg-gradient-to-tl from-pastel-lilac/20 to-transparent rounded-full blur-3xl translate-x-20 translate-y-20" />

      <div className="w-full px-4 py-6 relative z-10">
        <div className="max-w-7xl mx-auto">
        {/* Main Footer Content */}
        <div className="flex flex-col items-center justify-center gap-3 mb-4">
          {/* Brand Section */}
          <Link to="/" className="inline-flex items-center gap-2 hover:scale-110 transition-transform">
            <span className="text-3xl">🐰</span>
            <div>
              <p className="text-sm font-bold bg-gradient-to-r from-primary to-secondary bg-clip-text text-transparent leading-tight">
                BunnyBeads
              </p>
              <p className="text-xs text-muted-foreground font-medium">Handmade with Love</p>
            </div>
          </Link>

          {/* Divider with gradient */}
          <div className="h-px w-24 bg-gradient-to-r from-transparent via-pink-400 to-transparent" />

          {/* Tagline */}
          <p className="text-center text-foreground text-xs font-medium max-w-md">
            Dibuat dengan <Heart className="inline w-3 h-3 text-primary animate-pulse" /> untuk
            kamu yang spesial
          </p>

          {/* Social Media Icons */}
          <div className="flex gap-2 flex-wrap justify-center">
            {socialLogos.map((logo) => (
              <a
                key={logo.name}
                href={logo.href}
                target="_blank"
                rel="noopener noreferrer"
                className="group relative w-10 h-10 rounded-full bg-white shadow-md hover:shadow-lg transition-all duration-300 transform hover:scale-110 hover:-translate-y-1 flex items-center justify-center border border-pastel-pink/20 hover:border-primary/40"
                aria-label={logo.name}
                title={logo.name}
              >
                <img
                  src={logo.url}
                  alt={logo.name}
                  className="w-5 h-5 object-cover"
                />
                <div className="absolute -bottom-6 left-1/2 transform -translate-x-1/2 px-2 py-0.5 bg-foreground text-white text-xs font-semibold rounded-lg whitespace-nowrap opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none shadow-lg">
                  {logo.name}
                </div>
              </a>
            ))}
          </div>
        </div>

        {/* Bottom Section */}
        <div className="border-t border-pink-200/50 pt-3 text-center">
          <p className="text-xs text-muted-foreground font-medium leading-tight">
            © 2025 BunnyBeads. Semua hak cipta dilindungi. 🐰✨
          </p>
        </div>
        </div>
      </div>
    </footer>
  );
}
