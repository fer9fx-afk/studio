import { MemeGallery } from '@/components/meme-gallery';

export default function MemesPage() {
  return (
    <div className="space-y-8">
      <section className="text-center">
        <h1 className="text-4xl font-bold tracking-tight md:text-5xl font-headline">
          The Meme-etic Legacy
        </h1>
        <p className="mt-3 max-w-2xl mx-auto text-lg text-muted-foreground">
          "Memes, Jack. The DNA of the soul." - A collection of fan-favorite jokes and moments from the Metal Gear universe.
        </p>
      </section>
      <section>
        <MemeGallery />
      </section>
    </div>
  );
}
