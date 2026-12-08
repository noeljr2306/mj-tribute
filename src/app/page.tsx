import { FilmGrain } from "@/components/ui/FilmGrain";
import { ExhibitionPreloader } from "@/components/ui/ExhibitionPreloader";
import { ScrollProgressHairline } from "@/components/ui/ScrollProgressHairline";
import { ExhibitionRail } from "@/components/ui/ExhibitionRail";
import { KeyboardChapterNav } from "@/components/ui/KeyboardChapterNav";
import { ExhibitionCursor } from "@/components/ui/ExhibitionCursor";
import { SoundscapeController } from "@/components/ui/SoundscapeController";
import { PrologueHero } from "@/components/sections/PrologueHero";
import { OriginBridge } from "@/components/sections/OriginBridge";
import { SplitActSection } from "@/components/sections/SplitActSection";
import { WidescreenActThree } from "@/components/sections/WidescreenActThree";
import { EpilogueSection } from "@/components/sections/EpilogueSection";
import { ACT_ONE, ACT_TWO } from "@/data/chapters";

export default function HomePage() {
  return (
    <main className="relative min-h-screen bg-[#050505] text-[#edeae2]">
      <ExhibitionPreloader />
      <ScrollProgressHairline />
      <KeyboardChapterNav />
      <ExhibitionCursor />
      <SoundscapeController />
      <FilmGrain />
      <ExhibitionRail />
      <PrologueHero />
      <OriginBridge />
      <SplitActSection act={ACT_ONE} />
      <SplitActSection act={ACT_TWO} />
      <WidescreenActThree />
      <EpilogueSection />
    </main>
  );
}