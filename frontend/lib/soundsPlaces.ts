export type Place = { name: string; region: string; latitude: number; longitude: number; stateOnly: boolean };

export const PLACES = {
  nizamabad: { name: "Nizamabad", region: "Azamgarh, Uttar Pradesh", latitude: 26.132, longitude: 83.041, stateOnly: false },
  agra: { name: "Agra", region: "Uttar Pradesh", latitude: 26.95, longitude: 78.07, stateOnly: false },
  jaipur: { name: "Jaipur and Sanganer", region: "Rajasthan", latitude: 26.817, longitude: 75.589, stateOnly: false },
  ajrakhpur: { name: "Ajrakhpur", region: "Kachchh, Gujarat", latitude: 23.464, longitude: 69.843, stateOnly: false },
  bengal: { name: "West Bengal", region: "Shown at the state, no town named", latitude: 23.0, longitude: 87.9, stateOnly: true },
  tripura: { name: "Tripura", region: "Shown at the state, no town named", latitude: 23.736, longitude: 91.692, stateOnly: true },
  bhubaneswar: { name: "Bhubaneswar", region: "Odisha", latitude: 20.208, longitude: 85.61, stateOnly: false },
  bidar: { name: "Bidar", region: "Karnataka", latitude: 17.766, longitude: 77.144, stateOnly: false },
  andhra: { name: "Andhra Pradesh", region: "Udayagiri, shown at the state", latitude: 15.892, longitude: 79.372, stateOnly: true },
  channapatna: { name: "Channapatna", region: "Karnataka", latitude: 12.689, longitude: 77.34, stateOnly: false }
} satisfies Record<string, Place>;

export type PlaceKey = keyof typeof PLACES;
