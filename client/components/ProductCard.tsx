"use client";

import { useState } from "react";
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
} from "@/components/ui/dialog";

interface ProductCardProps {
  id?: string;
  image: string;
  name: string;
  description: string;
  price: string;
}

export default function ProductCard({
  image,
  name,
  description,
  price,
}: ProductCardProps) {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <>
      <div className="bg-white rounded-3xl overflow-hidden shadow-lg hover:shadow-xl transition-all hover:scale-105 duration-300">
        {/* Image Container */}
        <div className="relative bg-gradient-to-br from-pastel-pink/30 to-pastel-lilac/30 aspect-square overflow-hidden">
          <img
            src={image}
            alt={name}
            className="w-full h-full object-cover"
          />
        </div>

        {/* Content */}
        <div className="p-5 md:p-6">
          {/* Product Name */}
          <h3 className="text-lg md:text-xl font-bold text-foreground mb-2 font-display">
            {name}
          </h3>

          {/* Description */}
          <p className="text-sm md:text-base text-muted-foreground mb-4 line-clamp-2">
            {description}
          </p>

          {/* Price and Button */}
          <div className="flex items-center justify-between">
            <span className="text-lg md:text-xl font-bold text-primary">
              {price}
            </span>
            <button
              onClick={() => setIsOpen(true)}
              className="bg-gradient-to-r from-primary to-secondary text-primary-foreground px-5 py-2 rounded-full font-semibold text-sm hover:shadow-lg transition-all hover:scale-105 active:scale-95"
            >
              Lihat Detail
            </button>
          </div>
        </div>
      </div>

      {/* Product Detail Modal */}
      <Dialog open={isOpen} onOpenChange={setIsOpen}>
        <DialogContent className="max-w-2xl max-h-[90vh] overflow-y-auto p-0">
          <div className="sticky top-0 z-50 bg-background border-b p-6">
            <DialogTitle className="text-2xl font-bold font-display text-foreground">{name}</DialogTitle>
          </div>

          {/* Scrollable Content */}
          <div className="p-6 space-y-6">
            {/* Product Image */}
            <div className="relative bg-gradient-to-br from-pastel-pink/30 to-pastel-lilac/30 aspect-video overflow-hidden rounded-2xl">
              <img
                src={image}
                alt={name}
                className="w-full h-full object-cover"
              />
            </div>

            {/* Product Info Card */}
            <div className="bg-gradient-to-br from-pastel-pink/10 to-pastel-lilac/10 rounded-2xl p-6 space-y-4">
              {/* Price Section */}
              <div className="space-y-1">
                <p className="text-sm font-semibold text-muted-foreground uppercase tracking-wide">Harga</p>
                <p className="text-3xl font-bold bg-gradient-to-r from-primary via-secondary to-accent bg-clip-text text-transparent">
                  {price}
                </p>
              </div>

              {/* Divider */}
              <div className="h-px bg-gradient-to-r from-transparent via-primary/30 to-transparent" />

              {/* Description Section */}
              <div className="space-y-3">
                <p className="text-sm font-semibold text-foreground uppercase tracking-wide">Deskripsi Produk</p>
                <p className="text-base text-muted-foreground leading-relaxed">
                  {description}
                </p>
              </div>
            </div>

            {/* Features/Benefits (optional) */}
            <div className="space-y-3">
              <p className="text-sm font-semibold text-foreground uppercase tracking-wide">Kenapa Pilih Produk Ini?</p>
              <ul className="space-y-2">
                <li className="flex items-start gap-3">
                  <span className="text-primary text-lg mt-0.5">✨</span>
                  <span className="text-sm text-muted-foreground">Dibuat dengan tangan berkualitas tinggi</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-lg mt-0.5">🎨</span>
                  <span className="text-sm text-muted-foreground">Desain unik dan trendy</span>
                </li>
                <li className="flex items-start gap-3">
                  <span className="text-primary text-lg mt-0.5">❤️</span>
                  <span className="text-sm text-muted-foreground">Dibuat dengan penuh cinta untuk kamu</span>
                </li>
              </ul>
            </div>

            {/* Action Button */}
            <div className="pt-6 border-t">
              <button
                onClick={() => setIsOpen(false)}
                className="w-full bg-gradient-to-r from-primary to-secondary text-primary-foreground py-4 rounded-full font-bold text-base hover:shadow-lg transition-all hover:scale-105 active:scale-95"
              >
                Tutup
              </button>
            </div>
          </div>
        </DialogContent>
      </Dialog>
    </>
  );
}
