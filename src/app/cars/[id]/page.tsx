import { notFound } from "next/navigation";
import { DEMO_CARS, getCarById } from "@/data/cars";
import { CarDetailClient } from "@/components/CarDetailClient";

export function generateStaticParams() {
  return DEMO_CARS.map((car) => ({ id: car.id }));
}

export default async function CarDetailPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;
  const car = getCarById(id);

  if (!car) {
    notFound();
  }

  return <CarDetailClient car={car} />;
}
