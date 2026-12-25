import { DEMO_CARS } from "@/data/cars";
import { CarsCatalog } from "@/components/CarsCatalog";

export default function CarsPage() {
  return <CarsCatalog initialCars={DEMO_CARS} />;
}
