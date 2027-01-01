import Header from "@/components/header"
import HeroSection from "@/components/hero-section"
import MainContent from "@/components/main-content"
import ProcessSteps from "@/components/process-steps"
import Footer from "@/components/footer"

export default function HomePage() {
  return (
    <div className="min-h-screen bg-white">
      <Header />
      <HeroSection />
      <MainContent />
      <ProcessSteps />
      <Footer />
    </div>
  )
}
