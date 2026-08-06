import Header from "@/components/Header";
import Hero from "@/components/Hero";
import About from "@/components/About";
import AboutInstructor from "@/components/AboutInstructor";
import Offerings from "@/components/Offerings";
import LeadForm from "@/components/LeadForm";
import Testimonials from "@/components/Testimonials";
import Schedule from "@/components/Schedule";
import Contact from "@/components/Contact";
import Footer from "@/components/Footer";

export default function Home() {
  return (
    <>
      <Header />
      <main className="flex flex-col">
        <Hero />
        <About />
        <AboutInstructor />
        <Offerings />
        <LeadForm />
        <Testimonials />
        <Schedule />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
