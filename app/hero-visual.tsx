import Image from "next/image";

export default function HeroVisual() {
  return (
    <div className="cricket-visual">
      <Image src="/hero-cricket-transparent.png" alt="Cricket batsman playing a shot, surrounded by a blue ribbon and silver casino details" fill sizes="(min-width: 1024px) 58vw, 100vw" preload className="cricket-art" />
    </div>
  );
}
