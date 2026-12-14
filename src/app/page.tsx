import { HomeHero } from "@/components/home/HomeHero";
import { HomeAbout } from "@/components/home/HomeAbout";
import { HomeWorks } from "@/components/home/HomeWorks";
import { HomeExperience } from "@/components/home/HomeExperience";
import { HomeReviews } from "@/components/home/HomeReviews";

export default function HomePage() {
  return (
    <main className="relative bg-transparent text-white">
      <HomeHero />
      <HomeAbout />
      <HomeWorks />
      <HomeExperience />
      <HomeReviews />
    </main>
  );
}
