import Navbar from "@/components/Navbar";
import Hero from "@/components/Hero";
import StatsBar from "@/components/StatsBar";
import Timetable from "@/components/Timetable";
import McqQuiz from "@/components/McqQuiz";
import VideoLessons from "@/components/VideoLessons";
import Resources from "@/components/Resources";
import Results from "@/components/Results";
import FAQ from "@/components/FAQ";
import RegistrationForm from "@/components/RegistrationForm";
import LocationSection from "@/components/LocationSection";
import FloatingWhatsApp from "@/components/FloatingWhatsApp";
import Footer from "@/components/Footer";

export default function HomePage() {
  return (
    <div className="min-h-screen bg-[#0B0F19] text-slate-100">
      <Navbar />
      <main>
        <Hero />
        <StatsBar />
        <Timetable />
        <McqQuiz />
        <VideoLessons />
        <Resources />
        <Results />
        <FAQ />
        <RegistrationForm />
        <LocationSection />
      </main>
      <Footer />
      <FloatingWhatsApp />
    </div>
  );
}
