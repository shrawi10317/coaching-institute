// Builds map links for a branch.
// If the branch has its own exact link (mapEmbed / mapLink), that is used.
// Otherwise we search Google Maps by address only (NOT the business name,
// because both branches share the same name).

const searchText = (place) => place.mapQuery || place.address;

export const directionsLink = (place) =>
  place.mapLink ||
  `https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
    searchText(place)
  )}`;

export const embedLink = (place) =>
  place.mapEmbed ||
  `https://www.google.com/maps?q=${encodeURIComponent(
    searchText(place)
  )}&output=embed`;