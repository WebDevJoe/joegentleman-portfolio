import { Hero, Work } from "@/components/folio/Home";
import { Divider, Shell } from "@/components/folio/Shell";

export default function HomePage() {
  return (
    <Shell page="Home">
      <Hero />
      <Divider />
      <Work />
    </Shell>
  );
}
