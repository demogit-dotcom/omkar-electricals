import { Header } from '@/components/header'
import { Footer } from '@/components/footer'
import { HeroSection } from '@/components/home/hero-section'
import { TrustedTeamSection } from '@/components/home/trusted-team-section'
import { NoJobBanner } from '@/components/home/no-job-banner'
import { ProcessSteps } from '@/components/home/process-steps'
import { WeCareBanner } from '@/components/home/we-care-banner'

export default function Home() {
  return (
    <>
      <Header />
      <main>
        <HeroSection />
        <TrustedTeamSection />
        <NoJobBanner />
        <ProcessSteps />
        <WeCareBanner />
      </main>
      <Footer />
    </>
  )
}
