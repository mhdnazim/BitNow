import Footer from "@/components/layouts/Footer";
import Navbar from "@/components/layouts/Navbar";
import Banner from "@/components/pages/Banner";
import FaqSection from "@/components/pages/Faq";
import Platform from "@/components/pages/Platform";
import TestimonialCarousel from "@/components/pages/Testimonials";
import Image from "next/image";

export default function Home() {
  return (
    <>
      <section
      id="Banner-section"
      className="relative min-h-screen bg-cover bg-center"
      style={{
        backgroundImage: `linear-gradient(to bottom, #091D22, rgba(0,0,0,0.8) 20%, transparent 50%), url('/figma/Banner-bg.png')`,
      }}
    >
      <Navbar />
      <Banner />
    </section>
    <section id='platform'>
      <Platform />
      <TestimonialCarousel />
      <FaqSection />
      <Footer />
    </section>
    </>
  );
}
