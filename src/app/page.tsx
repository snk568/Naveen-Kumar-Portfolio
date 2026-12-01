import { Navbar } from "@/components/Navbar";
import { Hero } from "@/components/Hero";
import { About } from "@/components/About";
import { Experience } from "@/components/Experience";
import { Projects } from "@/components/Projects";
import { Skills } from "@/components/Skills";
import { Contact } from "@/components/Contact";
import { experienceLabel, portfolioData } from "@/data/portfolioData";

const { name, title, siteUrl, contact, experience, education, skills } = portfolioData;

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name,
  jobTitle: title,
  url: siteUrl,
  worksFor: { "@type": "Organization", name: experience[0].company },
  address: { "@type": "PostalAddress", addressLocality: "Chennai", addressRegion: "Tamil Nadu", addressCountry: "IN" },
  alumniOf: { "@type": "CollegeOrUniversity", name: education[0].institution },
  knowsAbout: skills.flatMap((group) => group.items).slice(0, 30),
  sameAs: [contact.github, contact.linkedin, contact.leetcode, contact.hackerrank],
};

export default function Home() {
  // Rendered at build time, so the label refreshes on every deploy.
  const experienceText = experienceLabel(experience[0].startDate);

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <Navbar />
      <main id="main" className="flex-1">
        <Hero experience={experienceText} />
        <About />
        <Experience experience={experienceText} />
        <Projects />
        <Skills />
      </main>
      <Contact />
    </>
  );
}
