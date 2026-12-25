import { notFound } from "next/navigation";
import { DEMO_CARS } from "@/data/cars";
import { DEMO_SHOWROOMS, getShowroomBySlug } from "@/data/showrooms";
import { ShowroomClient } from "@/components/ShowroomClient";

export function generateStaticParams() {
  return DEMO_SHOWROOMS.map((sr) => ({ slug: sr.slug }));
}

export default async function ShowroomPage({
  params,
}: {
  params: Promise<{ slug: string }>;
}) {
  const { slug } = await params;
  const showroom = getShowroomBySlug(slug);

  if (!showroom) {
    notFound();
  }

  const cars = DEMO_CARS.filter((c) => c.seller.showroomSlug === showroom.slug);

  return <ShowroomClient showroom={showroom} cars={cars} />;
}
