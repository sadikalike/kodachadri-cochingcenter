import Link from 'next/link';
import Image from 'next/image';
import { ArrowRight, Image as ImageIcon } from 'lucide-react';
import { galleryImages } from '@/data/gallery';

export default function GalleryPreview() {
  // ಮುಖಪುಟದಲ್ಲಿ ಕೇವಲ ಮೊದಲ 3 ಫೋಟೋಗಳನ್ನು ತೋರಿಸೋಣ (ದೊಡ್ಡದಾಗಿ ಕಾಣಲು)
  const previewImages = galleryImages.slice(0, 3);

  return (
    <section id="gallery" className="py-20 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center mb-12">
          <h2 className="text-3xl md:text-4xl font-bold text-[var(--primary-blue)] mb-4">Our Gallery</h2>
          <div className="w-24 h-1 bg-[var(--primary-yellow)] mx-auto rounded-full mb-4"></div>
          <p className="text-gray-600 max-w-2xl mx-auto">
            Glimpses of our academy, events, and student achievements.
          </p>
        </div>

        {/* Image Grid - Mobile ನಲ್ಲಿ 1, ಡೆಸ್ಕ್‌ಟಾಪ್‌ನಲ್ಲಿ 3 */}
        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 gap-6 mb-10">
          {previewImages.map((image) => (
            <div 
              key={image.id} 
              className="relative aspect-[4/5] rounded-xl overflow-hidden group cursor-pointer shadow-md hover:shadow-xl transition-all duration-300"
            >
              <div className="absolute inset-0 flex items-center justify-center bg-gray-100 text-gray-400 z-0">
                <ImageIcon size={40} />
              </div>
              
              <Image
                src={image.src}
                alt={image.alt}
                fill
                className="object-cover group-hover:scale-105 transition-transform duration-500 z-10"
                sizes="(max-width: 768px) 100vw, (max-width: 1200px) 50vw, 33vw"
              />
              
              <div className="absolute inset-0 bg-[var(--primary-blue)]/60 opacity-0 group-hover:opacity-100 transition-opacity duration-300 z-20 flex items-center justify-center">
                <span className="text-white font-semibold border-2 border-white px-4 py-2 rounded-full">View</span>
              </div>
            </div>
          ))}
        </div>

        {/* View All Button */}
        <div className="text-center">
          <Link 
            href="/gallery" 
            className="inline-flex items-center gap-2 bg-[var(--primary-blue)] text-white px-8 py-3 rounded-lg font-semibold hover:bg-blue-900 transition-colors"
          >
            View All Photos
            <ArrowRight size={18} />
          </Link>
        </div>

      </div>
    </section>
  );
}