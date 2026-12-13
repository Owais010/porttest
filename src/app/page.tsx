import { Navbar } from "@/components/layout/Navbar";
import { ScrollStage } from "@/components/motion/ScrollStage";
import { Scene04Experience } from "@/components/scenes/Scene04Experience";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative z-10 min-h-dvh w-full">
        <ScrollStage />
        <Scene04Experience />
      </main>
    </>
  );
}
