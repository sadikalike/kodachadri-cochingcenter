import Hero from "@/components/Hero";
import About from "@/components/About";
import Courses from "@/components/Courses";
import Faculty from "@/components/Faculty";
import GalleryPreview from "@/components/GalleryPreview"; // ಹೊಸ ಗ್ಯಾಲರಿ ಪ್ರಿವ್ಯೂ
import FeedbackPreview from "@/components/FeedbackPreview";
import Contact from "@/components/Contact";

export default function Home() {
  return (
    <main>
      <Hero />
      <About />
      <Courses />
      <Faculty />
      <GalleryPreview /> {/* ಇಲ್ಲಿ ಗ್ಯಾಲರಿ ಪ್ರಿವ್ಯೂ ಸೇರಿಸಲಾಗಿದೆ */}
      <FeedbackPreview />
      <Contact />
    </main>
  );
}