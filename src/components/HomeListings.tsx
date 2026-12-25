"use client";

import React from "react";
import { CarCard } from "./CarCard";
import { useShortlist } from "@/lib/shortlist";
import type { Car } from "@/types";

interface HomeListingsProps {
  cars: Car[];
  allowFeaturedFirst?: boolean;
}

export function HomeListings({ cars, allowFeaturedFirst = false }: HomeListingsProps) {
  const { isSaved, toggleSave } = useShortlist();

  return (
    <div className="grid grid-cols-1 gap-3 md:grid-cols-2 lg:grid-cols-3">
      {cars.map((car, index) => (
        <CarCard
          key={car.id}
          car={car}
          saved={isSaved(car.id)}
          onToggleSave={toggleSave}
          featured={allowFeaturedFirst && index === 0}
        />
      ))}
    </div>
  );
}
