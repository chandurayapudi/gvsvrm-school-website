import Navbar from "@/components/navbar/Navbar";
import Hero from "@/components/hero/Hero";
import Stats from "@/components/stats/Stats";
import About from "@/components/about/About";
import Facilities from "@/components/facilities/Facilities";
import Gallery from "@/components/gallery/Gallery";
import Notices from "@/components/notices/Notices";
import Contact from "@/components/contact/Contact";
import Footer from "@/components/footer/Footer";
import WhatsApp from "@/components/whatsapp/WhatsApp";
import Chatbot from "@/components/chatbot/Chatbot";

export default function Home() {

  return (
    <main>

      <Navbar />

      <Hero />

      <Stats />

      <About />

      <Facilities />

      <Gallery />

      <Notices />

      <Contact />

      <Footer />

      <Chatbot />

      <WhatsApp />

    </main>
  );

}