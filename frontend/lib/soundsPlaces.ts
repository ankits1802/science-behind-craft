export type Place = { mapKey: string; name: string; region: string };

export const PLACES = {
  nizamabad: { mapKey: "district-123", name: "Nizamabad", region: "Azamgarh, Uttar Pradesh" },
  tripura: { mapKey: "state-16", name: "Tripura", region: "Shown at the state. The craft map lists bamboo root carving under Manipur; the carvers cited here work in Tripura." },
  bhubaneswar: { mapKey: "district-362", name: "Bhubaneswar", region: "Odisha. Two sentences document Bhubaneswar’s carvers; the polishing and the maker’s words are from Odisha carvers at the Centre’s workshop." },
  andhra: { mapKey: "state-28", name: "Andhra Pradesh", region: "Udayagiri, shown at the state" },
  channapatna: { mapKey: "district-631", name: "Channapatna", region: "Karnataka" },
  bidar: { mapKey: "district-529", name: "Bidar", region: "Karnataka" },
  ajrakhpur: { mapKey: "district-449", name: "Ajrakhpur", region: "Kachchh, Gujarat" },
  jaipur: { mapKey: "district-102", name: "Jaipur and Sanganer", region: "Rajasthan. The craft map marks this district as Bagru." },
  agra: { mapKey: "district-118", name: "Agra", region: "Uttar Pradesh" }
} satisfies Record<string, Place>;

export type PlaceKey = keyof typeof PLACES;
