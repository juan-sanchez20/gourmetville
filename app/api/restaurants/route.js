import { NextResponse } from 'next/server';

export async function GET() {
  const restaurants = [
    { id: 1, name: "La Piazza", type: "Italiana", price: "$$$", rating: 4.8, img: "https://images.unsplash.com/photo-1555396273-367ea4eb4db5?w=400" },
    { id: 2, name: "Sushi Zen", type: "Japonesa", price: "$$$$", rating: 4.9, img: "https://images.unsplash.com/photo-1579871494447-9811cf80d66c?w=400" },
    { id: 3, name: "Taco Loco", type: "Mexicana", price: "$$", rating: 4.5, img: "https://images.unsplash.com/photo-1565299585323-38d6b0865b47?w=400" }
  ];

  return NextResponse.json(restaurants);
}