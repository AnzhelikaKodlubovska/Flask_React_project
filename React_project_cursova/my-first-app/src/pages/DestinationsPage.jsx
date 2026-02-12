import React, { useState } from "react";
import { tours } from "../data/mockTours";
import DestinationFilter from "../components/destinations/DestinationFilter";
import TourList from "../components/destinations/TourList";

function DestinationsPage() {
  const [filter, setFilter] = useState("");
  const filteredTours = filter
    ? tours.filter((t) => t.country === filter)
    : tours;

  return (
    <main>
      <DestinationFilter onFilter={setFilter} />
      <TourList tours={filteredTours} />
    </main>
  );
}

export default DestinationsPage;
