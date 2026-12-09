type PlaceLike = {
  readonly city: string
  readonly country?: string
}

/** "Bandung, Indonesia" when a country is present, otherwise just the city. */
export const formatPlace = (place: PlaceLike): string =>
  place.country === undefined ? place.city : `${place.city}, ${place.country}`
