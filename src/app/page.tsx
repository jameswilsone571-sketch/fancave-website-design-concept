import Categories from "@/components/home/Categories";
import Featured from "@/components/home/Featured";
import Framing from "@/components/home/Framing";
import Hero from "@/components/home/Hero";
import {
  Newsletter,
  Nostalgia,
  Statement,
  Story,
  WhyFancave,
} from "@/components/home/Sections";

export const dynamic = "force-dynamic";

export default function HomePage() {
  return (
    <>
      <Hero />
      <Story />
      <Categories />
      <Featured />
      <Nostalgia />
      <Framing />
      <WhyFancave />
      <Statement />
      <Newsletter />
    </>
  );
}
