import Image from 'next/image';
import { memes } from '@/app/lib/data';
import { Card } from '@/components/ui/card';

export function MemeGallery() {
  return (
    <div className="flex flex-wrap justify-center items-start gap-4">
      {memes.map((meme) => {
        if (!meme.image) return null;
        
        const urlParts = meme.image.imageUrl.split('/');
        const widthStr = urlParts[urlParts.length - 2];
        const heightStr = urlParts[urlParts.length - 1];

        const width = widthStr && !isNaN(parseInt(widthStr)) ? parseInt(widthStr) : 400;
        const height = heightStr && !isNaN(parseInt(heightStr)) ? parseInt(heightStr) : 400;
        
        return (
          <Card key={meme.id} className="overflow-hidden transition-transform duration-300 hover:scale-105 hover:shadow-2xl">
            <Image
              src={meme.image.imageUrl}
              alt={meme.image.description}
              data-ai-hint={meme.image.imageHint}
              width={width}
              height={height}
              className="max-h-[600px] w-auto"
            />
          </Card>
        );
      })}
    </div>
  );
}
