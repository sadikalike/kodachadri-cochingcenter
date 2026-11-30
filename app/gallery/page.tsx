import Link from 'next/link';
import Image from 'next/image';
import { ArrowLeft, Image as ImageIcon } from 'lucide-react';
import { galleryImages } from '@/data/gallery';

export default function GalleryPage() {
  return (
    <div className="py-20 bg-gray-50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Back Button & Header */}
        <div className="mb-12">
          <Link href="/" className="inline-flex items-center gap-2 text-[var(--primary-blue)] hover:text-[var(--primary-red)] font-medium mb-6 transition-colors">
            <ArrowLeft size={18} />
            Back to Home
          </Link>
          <div className="text-center">
            <h1 className="text-3xl md:text-5xl font-bold text-[var(--primary-blue)] mb-4">Photo Gallery</h1>
            <div className="w-24 h-1 bg-[var(--primary-yellow)] mx-auto rounded-full mb-4"></div>
            <p className="text-gray-600 max-w-2xl mx-auto">
              Explore the moments and memories of Kodachadri Academy.
            </p>
          </div>
        </div>

        {/* All Images Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-4 md:gap-6">
          {galleryImages.map((image) => (
            <div 
              key={image.id} 
              className="relative aspect-[3/4] rounded-xl overflow-hidden group cursor-pointer shadow-sm hover:shadow-xl transition-all duration-300 bg-white"
            >
              {/* Fallback Icon */}
              <div className="absolute inset-0 flex items-center justify-center bg-gray-200 text-gray-400 z-0">
                <ImageIcon size={40} />
              </div>

              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-contain p-2 group-hover:scale-105 transition-transform duration-500 z-10"
                sizes="(max-width: 768px) 50vw, (max-width: 1200px) 33vw, 25vw"
              />
              
              {/* Hover Overlay */}
              <div className="absolute inset-0 bg-[var(--primary-blue)]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                <span className="text-white font-semibold border-2 border-white px-4 py-2 rounded-full">View</span>
              </div>
            </div>
          ))}
        </div>

      </div>
    </div>
  );
}