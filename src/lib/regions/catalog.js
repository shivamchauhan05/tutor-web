import india from "./india";
import unitedStates from "./united-states";
import unitedKingdom from "./united-kingdom";
import canada from "./canada";
import australia from "./australia";
import uae from "./uae";
import europe from "./europe";
import asia from "./asia";
import worldwide from "./worldwide";

export const regionGuides = [
  india,
  unitedStates,
  unitedKingdom,
  canada,
  australia,
  uae,
  europe,
  asia,
  worldwide,
];

export function regionPath(region) {
  return `/regions/${region.slug}`;
}

export const regionLinks = regionGuides.map((region) => ({
  label: region.name,
  href: regionPath(region),
}));
