import { Navbar } from "@/components/layout/Navbar";
import { ScrollStage } from "@/components/motion/ScrollStage";

export default function HomePage() {
  return (
    <>
      <Navbar />
      <main id="main-content" className="relative min-h-dvh w-full">
        <ScrollStage />
      </main>
    </>
  );
}
