import Image from 'next/image';

const images = [
  { src: 'https://placehold.co/600x400.png', alt: 'Students collaborating in a lab', hint: 'students lab', className: 'col-span-2 row-span-2' },
  { src: 'https://placehold.co/600x400.png', alt: 'University library interior', hint: 'library modern', className: 'col-span-1 row-span-1' },
  { src: 'https://placehold.co/600x400.png', alt: 'Outdoor view of the campus', hint: 'university campus', className: 'col-span-1 row-span-1' },
  { src: 'https://placehold.co/600x400.png', alt: 'A lecture in progress', hint: 'lecture hall', className: 'col-span-1 row-span-1' },
  { src: 'https://placehold.co/600x400.png', alt: 'Students at a sports event', hint: 'students sports', className: 'col-span-2 row-span-1' },
];

export function Gallery() {
  return (
    <section id="gallery" className="py-16 sm:py-24">
      <div className="container">
        <div className="text-center">
          <h2 className="font-headline text-3xl font-bold sm:text-4xl">Vibrant Campus Life</h2>
          <p className="mt-4 max-w-2xl mx-auto text-muted-foreground">
            Experience a rich and diverse environment that fosters growth, creativity, and community.
          </p>
        </div>
        <div className="mt-12 grid grid-cols-2 md:grid-cols-3 gap-4 auto-rows-[200px]">
          {images.map((image, index) => (
            <div key={index} className={image.className}>
              <div  className="overflow-hidden rounded-lg shadow-lg group h-full w-full">
                <Image
                  src={image.src}
                  alt={image.alt}
                  width={600}
                  height={400}
                  className="h-full w-full object-cover transition-transform duration-300 group-hover:scale-105"
                  data-ai-hint={image.hint}
                />
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
