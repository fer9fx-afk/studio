import Image from 'next/image';
import { characters } from '@/app/lib/data';
import {
  Card,
  CardContent,
  CardDescription,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';

export function CharacterBios() {
  return (
    <div className="flex flex-wrap justify-center gap-8">
      {characters.map((character) => (
        <Card key={character.id} className="w-full max-w-sm flex-grow transform transition-transform duration-300 hover:scale-105 hover:shadow-2xl bg-secondary">
          <CardHeader className="items-center text-center">
            {character.image && (
              <Image
                src={character.image.imageUrl}
                alt={character.image.description}
                data-ai-hint={character.image.imageHint}
                width={150}
                height={150}
                className="rounded-full border-4 border-primary object-cover"
              />
            )}
            <CardTitle className="pt-4 font-headline">{character.name}</CardTitle>
          </CardHeader>
          <CardContent>
            <CardDescription className="text-center text-muted-foreground">
              {character.bio}
            </CardDescription>
          </CardContent>
        </Card>
      ))}
    </div>
  );
}
