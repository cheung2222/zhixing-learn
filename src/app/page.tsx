import { ComparisonTable } from "@/components/home/ComparisonTable";
import { DemoVideo } from "@/components/home/DemoVideo";
import { EndCTA } from "@/components/home/EndCTA";
import { Hero } from "@/components/home/Hero";
import { Philosophy } from "@/components/home/Philosophy";
import { SubjectGrid } from "@/components/home/SubjectGrid";
import { ToolCards } from "@/components/home/ToolCards";

export default function HomePage() {
  return (
    <>
      <Hero />
      <DemoVideo />
      <Philosophy />
      <ToolCards />
      <SubjectGrid />
      <ComparisonTable />
      <EndCTA />
    </>
  );
}
