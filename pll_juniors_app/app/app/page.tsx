
import { HeroSection } from '@/components/hero-section';
import { UpcomingGames } from '@/components/upcoming-games';
import { TeamsOverview } from '@/components/teams-overview';
import { VenuesPreview } from '@/components/venues-preview';
import { ContactCTA } from '@/components/contact-cta';

export default function Home() {
  return (
    <div className="min-h-screen">
      <HeroSection />
      <UpcomingGames />
      <TeamsOverview />
      <VenuesPreview />
      <ContactCTA />
    </div>
  );
}
