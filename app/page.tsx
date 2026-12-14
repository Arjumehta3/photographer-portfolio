import Reveal from "@/components/ui/Reveal";
import Hero from "@/components/Hero";
import Intro from "@/components/Intro";
import CategoryCards from "@/components/CategoryCards";
import FeaturedStory from "@/components/FeaturedStory";
import AboutSection from "@/components/AboutSection";
import SectionDivider from "@/components/ui/SectionDivider";
export default function Home() {
  return (
    <main>
      <Hero />

      <SectionDivider />

      <Reveal><Intro /></Reveal>

      <SectionDivider />

      {/* STORIES I TELL */}
      <Reveal><CategoryCards /></Reveal>

      <SectionDivider />

      <Reveal><FeaturedStory /></Reveal>

      <SectionDivider />

      <Reveal><AboutSection /></Reveal>
    </main>
  );
}