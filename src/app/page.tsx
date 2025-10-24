import Image from 'next/image';
import { CharacterBios } from '@/components/character-bios';
import { FunFacts } from '@/components/fun-facts';
import { heroImage } from '@/app/lib/data';

export default function Home() {
  if (!heroImage) {
    return null;
  }

  return (
    <div className="space-y-16">
      <section className="relative -mx-4 -mt-8 h-[50vh] w-auto sm:w-screen">
        <Image
          src={heroImage.imageUrl}
          alt={heroImage.description}
          data-ai-hint={heroImage.imageHint}
          fill
          className="object-cover"
          priority
        />
        <div className="absolute inset-0 bg-background/70 backdrop-blur-sm" />
        <div className="relative z-10 flex h-full flex-col items-center justify-center text-center text-foreground p-4">
          <h1 className="text-4xl font-bold tracking-tight md:text-6xl font-headline">
            Welcome to the Metal Gear Nexus
          </h1>
          <p className="mt-4 max-w-2xl text-lg text-muted-foreground">
            Your ultimate fan-made hub for everything Metal Gear Solid. Explore character bios, fun facts, and a gallery of iconic memes.
          </p>
        </div>
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Character Dossiers</h2>
        <CharacterBios />
      </section>

      <section>
        <h2 className="text-3xl font-bold text-center mb-8 font-headline">Tactical Espionage Facts</h2>
        <div className="max-w-3xl mx-auto">
          <FunFacts />
        </div>
      </section>
    </div>
  );
}
