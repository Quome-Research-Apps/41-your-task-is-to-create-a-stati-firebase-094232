import Image from 'next/image';
import { BedDouble, Bath, Ruler } from 'lucide-react';
import {
  Card,
  CardContent,
} from '@/components/ui/card';
import { enhancePropertyDescription } from '@/ai/flows/enhance-property-descriptions';
import type { EnhancePropertyDescriptionInput } from '@/ai/flows/enhance-property-descriptions';

type Property = {
  id: number;
  address: string;
  price: number;
  description: string;
  bedrooms: number;
  bathrooms: number;
  sqft: number;
  imageUrl: string;
  imageAlt: string;
  dataAiHint: string;
};

const propertiesData: Property[] = [
  {
    id: 1,
    address: '123 Ocean View Drive, Malibu, CA',
    price: 4500000,
    description: 'A beautiful beachfront property with stunning ocean views. Includes a large deck and private beach access.',
    bedrooms: 4,
    bathrooms: 5,
    sqft: 3200,
    imageUrl: 'https://picsum.photos/1000/600',
    imageAlt: 'Luxury beachfront home in Malibu',
    dataAiHint: 'beach house',
  },
  {
    id: 2,
    address: '456 Mountain Retreat, Aspen, CO',
    price: 3200000,
    description: 'A cozy cabin perfect for ski lovers. Features a rustic design with modern amenities and a fireplace.',
    bedrooms: 3,
    bathrooms: 3,
    sqft: 2500,
    imageUrl: 'https://picsum.photos/1000/601',
    imageAlt: 'Mountain cabin in Aspen',
    dataAiHint: 'mountain cabin',
  },
  {
    id: 3,
    address: '789 City Loft, New York, NY',
    price: 2100000,
    description: 'A modern loft in the heart of the city. Open floor plan, large windows, and close to all downtown attractions.',
    bedrooms: 2,
    bathrooms: 2,
    sqft: 1800,
    imageUrl: 'https://picsum.photos/1000/602',
    imageAlt: 'Modern city loft in New York',
    dataAiHint: 'city loft',
  },
    {
    id: 4,
    address: '101 Countryside Estate, Napa, CA',
    price: 5600000,
    description: 'Sprawling estate in wine country. Comes with a vineyard, pool, and guest house. Perfect for entertaining.',
    bedrooms: 6,
    bathrooms: 7,
    sqft: 5500,
    imageUrl: 'https://picsum.photos/1000/603',
    imageAlt: 'Napa Valley countryside estate',
    dataAiHint: 'vineyard estate',
  },
];


async function getEnhancedProperty(property: Property): Promise<Property> {
  try {
    const payload: EnhancePropertyDescriptionInput = {
      description: property.description,
      address: property.address,
    };
    const { enhancedDescription } = await enhancePropertyDescription(payload);
    return { ...property, description: enhancedDescription };
  } catch (error) {
    console.error(`Failed to enhance description for property ${property.id}:`, error);
    // Fallback to original description in case of an error
    return property;
  }
}

export default async function Home() {
  const enhancedProperties = await Promise.all(propertiesData.map(getEnhancedProperty));

  return (
    <div className="bg-background min-h-screen">
      <header className="py-16 px-4 sm:px-6 lg:px-8 text-center bg-card/50">
        <h1 className="font-headline text-5xl font-bold tracking-tight text-foreground sm:text-6xl lg:text-7xl">
          EstateView Static Showcase
        </h1>
        <p className="mt-4 text-xl text-muted-foreground font-body max-w-2xl mx-auto">
          Discover your dream home from our exclusive collection of hand-picked properties.
        </p>
      </header>

      <main className="container mx-auto px-4 sm:px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8 lg:gap-12">
          {enhancedProperties.map((property) => (
            <Card key={property.id} className="overflow-hidden rounded-lg shadow-lg hover:shadow-2xl transition-shadow duration-300 ease-in-out flex flex-col">
              <div className="relative aspect-video">
                <Image
                  src={property.imageUrl}
                  alt={property.imageAlt}
                  fill
                  className="object-cover"
                  sizes="(max-width: 768px) 100vw, 50vw"
                  data-ai-hint={property.dataAiHint}
                  priority={property.id === 1}
                />
              </div>
              <CardContent className="p-6 flex flex-col flex-grow">
                <h2 className="font-headline text-3xl font-bold text-foreground leading-tight">
                  {property.address}
                </h2>
                <p className="text-4xl font-bold text-primary my-3">
                  ${property.price.toLocaleString()}
                </p>
                <div className="flex items-center space-x-6 text-muted-foreground my-4 font-body border-y py-3">
                  <div className="flex items-center space-x-2">
                    <BedDouble className="w-5 h-5 text-primary" />
                    <span>{property.bedrooms} Beds</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Bath className="w-5 h-5 text-primary" />
                    <span>{property.bathrooms} Baths</span>
                  </div>
                  <div className="flex items-center space-x-2">
                    <Ruler className="w-5 h-5 text-primary" />
                    <span>{property.sqft.toLocaleString()} sqft</span>
                  </div>
                </div>
                <p className="text-foreground/80 font-body leading-relaxed flex-grow">
                  {property.description}
                </p>
              </CardContent>
            </Card>
          ))}
        </div>
      </main>
      <footer className="text-center py-8 text-muted-foreground font-body">
        <p>&copy; {new Date().getFullYear()} EstateView. All rights reserved.</p>
      </footer>
    </div>
  );
}
