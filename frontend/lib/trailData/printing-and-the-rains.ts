import type { Trail } from "@/lib/trails";

export const printingAndTheRains: Trail = {
  slug: "printing-and-the-rains",
  title: "What the rains do to the printing",
  idea: "Block-printed cloth, and what the monsoon does to the work.",
  cover: "Bagh-Prints-Of-Madhya-Pradesh",
  kind: "ideas",
  cities: ["ahmedabad", "indore"],
  needsSeason: true,
  made: ["Cloth"],
  choose: [
    { text: "Choose it if you know block printing and want to compare: a cloth that can take 15 to 21 days, a resist of gum and oil boiled for several hours, and a cloth boiled with dhavda flowers and alizarine.", claims: ["bd3a7650-0c02-5396-8303-5be039f3b339", "9a40b2ee-b239-5442-b10e-6a5bf34a921c", "f2dac7cd-4171-5a64-a8c1-aeab41d310e4"] },
    { text: "In all three crafts the rains cut the work short.", claims: ["7310acd2-7f3f-5bba-b69b-a2d05ecdf4a8", "3a8dbd10-0b67-59eb-8606-c6432dc10806", "969a0b11-aa84-5d30-8c7d-e66852dfe61a"] }
  ],
  why: [
    { text: "Three printed cloths, and in each craft the rains interrupt the work: block printing stops in Kachchh, dabu work is not done in the rainy season, and there is very little printing at Bagh.", claims: ["7310acd2-7f3f-5bba-b69b-a2d05ecdf4a8", "3a8dbd10-0b67-59eb-8606-c6432dc10806", "969a0b11-aa84-5d30-8c7d-e66852dfe61a"] },
    { text: "The reasons given differ. Ajrakh follows a long process of washing and open drying, dabu must dry properly before more is applied, and Bagh's printing depends heavily on water in all its stages.", claims: ["6ecd3dab-9cdd-5e23-9330-2399ee81cd46", "3a8dbd10-0b67-59eb-8606-c6432dc10806", "969a0b11-aa84-5d30-8c7d-e66852dfe61a"] },
    { text: "Each also needs water: for washing ajrakh, for rinsing the dabu out, and for the river stage at Bagh.", claims: ["6ecd3dab-9cdd-5e23-9330-2399ee81cd46", "c2251b91-0f40-5daf-9c1d-a7b7072b5fc4", "c54af482-cd1e-5b01-ac56-5ca50dd2c750"] }
  ],
  stops: [
    {
      craft: "Kutch-Ajrakh",
      town: "dhamadka",
      see: ["f2e2e3e9-4136-5d5e-ad9f-02b8a405f8cf", "6b70f138-fea8-5f60-b970-db7107beb21f"],
      tell: [
        { part: "material", title: "A blue that ferments, a red from roots, a black from iron", claims: ["1a394c87-e900-5dd9-bef6-f6eac89dddc8", "cc35c164-2e3d-5920-ba04-4a6cfecfc7e8", "ba5e756e-abc0-593e-9cd0-3852bc0c86b0", "38564577-3b35-5c78-82ee-6a37666bea8d"] },
        { part: "work", title: "Dipped, washed and dipped again", claims: ["9950e260-3a8a-5510-9c1d-75666c16d5e4", "2d68a121-f496-537a-ba39-73094358899c", "18259828-30cc-5e3e-8812-81cf8bb97bf5", "43c95874-db3b-5e1c-bc34-c5d59cd658f1"] },
        { part: "makers", title: "Printers whose blocks come from Pethapur", claims: ["d8f0a7d6-0e77-521d-a18e-688b2489221a", "9fe88ac3-aaa2-5244-be60-832ab4140750"] },
        { part: "look", title: "A design built on a square", claims: ["8693ed9f-a54a-50ad-8b3b-e2b4208e6773", "1d67c573-4e5f-556d-9019-4640cae32881", "b6e541fe-651c-5129-8f06-d3899f24734e"] },
        { part: "place", title: "Sun, sand and rain", claims: ["983f9623-a226-5562-8ca4-c7e6dc6ad738", "8544db9f-52a0-544c-be3d-d6275209e633", "7310acd2-7f3f-5bba-b69b-a2d05ecdf4a8"] }
      ],
      season: { claim: "e591c33b-cb97-521e-887f-a480fd9d826a", tag: "Block printing stops with the monsoon" },
      photo: { id: "2dae1b27-a701-5a59-982b-c64572ad1332", caption: "Two men hold up a finished ajrakh, its dark field framed by several borders." },
      detail: { id: "f0ca37c5-5856-5aa3-bb59-294776f7c903", caption: "Madder roots, a source of red, beside skeins of dyed tasar silk." }
    },
    {
      craft: "Dabu-Hand-Block-Printing",
      town: "akola",
      change: {
        from: "Kutch-Ajrakh",
        said: [
          { text: "Ajrakh and dabu both go into indigo with some parts covered. Lime and gum print the white outline of ajrakh; at Akola, one account has gum and oil boiled for several hours with resist that has been used before.", claims: ["6b70f138-fea8-5f60-b970-db7107beb21f", "8718b8f3-d1d3-5a12-adbb-11b82931ab90", "efaa0585-7a92-59fe-b6fa-fc7f8969d520", "9a40b2ee-b239-5442-b10e-6a5bf34a921c"] },
          { text: "Both wet prints are dusted: in ajrakh against smudging, and at Akola with ash, so that the hot resist does not stick when the cloth is folded.", claims: ["9ba109d9-1d6e-5823-8774-d4cae10113c2", "dcb2a9ef-1fd4-54ec-9f40-cebf1da366aa"] }
        ]
      },
      see: ["dcb2a9ef-1fd4-54ec-9f40-cebf1da366aa", "9a40b2ee-b239-5442-b10e-6a5bf34a921c"],
      tell: [
        { part: "material", title: "In other accounts of dabu, pond mud, lime and gum", claims: ["da08681e-61ea-5632-bc5a-4e1c88cf69a1", "5651e2ea-0456-55cf-a7fe-d586d10fb025", "88fd55fd-c2cf-52b5-a15a-325093593ff3", "46bc1b6c-dc4c-5c42-8559-929f06946062"] },
        { part: "makers", title: "Phetia and nangna, two kinds of the Akola area", claims: ["1d0a13a8-9fb3-5d7a-a510-800a4f8816fb", "a11f62aa-dea1-540d-87a0-c1311d8a33d9", "b5241d71-0c71-511f-986b-7c04760bad04"] },
        { part: "work", title: "Printed, dusted, dried, dyed and washed clean", claims: ["0fb1a461-5563-5e0c-b9fd-0229ec8ea3b7", "7aeefc8f-74aa-5f80-9673-959b35a32d37", "8718b8f3-d1d3-5a12-adbb-11b82931ab90", "c2251b91-0f40-5daf-9c1d-a7b7072b5fc4"] },
        { part: "look", title: "Pale shapes in a run of blues", claims: ["48cd82f9-f02d-572c-aabb-a0279d599fef", "9172be6a-8018-5a8d-92c9-2e050a4bbf24", "69209556-f9f8-52c5-b341-740e10005eb1"] },
        { part: "place", title: "A printing region, and bad groundwater at Pipar City", claims: ["96aff998-e27a-5574-8484-a400b7918fcb", "27f87498-e22c-4ccb-9ec8-35fc285629d0"] }
      ],
      season: { claim: "3a8dbd10-0b67-59eb-8606-c6432dc10806", tag: "Dabu work is not done in the rainy season, by an account of 2011" },
      photo: { id: "2266efe7-6c73-5ddf-aaf9-7f100d80c67b", caption: "Dabu-printed cloth, with white and pale blue motifs on deep indigo." }
    },
    {
      craft: "Bagh-Prints-Of-Madhya-Pradesh",
      town: "bagh",
      change: {
        from: "Dabu-Hand-Block-Printing",
        said: [
          { text: "In ajrakh and in dabu a resist keeps parts of the cloth white. Bagh prints are mainly red and black, predominantly on a white base.", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520", "48cd82f9-f02d-572c-aabb-a0279d599fef", "efc97a55-58d2-5ed2-a170-350a64673ec2"] },
          { text: "Dabu cloth is dipped in indigo; at Bagh the printed cloth is boiled with dhavda flowers and alizarine.", claims: ["8718b8f3-d1d3-5a12-adbb-11b82931ab90", "f2dac7cd-4171-5a64-a8c1-aeab41d310e4"] }
        ]
      },
      see: ["899cc6dc-39ee-54a8-8f4c-148867d24bcf", "f2dac7cd-4171-5a64-a8c1-aeab41d310e4"],
      tell: [
        { part: "material", title: "Alum for the red, iron and jaggery for the black", claims: ["bfe472a6-6aa1-5f52-9add-f807636c0a14", "e87d81aa-2325-5375-ac95-5e71a89f6ba4", "5f3fc031-c4ab-52a9-929f-a89a49f13dc2", "3df3a59c-2f9c-5d66-85cc-0d19a4b08efe"] },
        { part: "makers", title: "Khatri families, and the people they printed for", claims: ["bef7e35f-d4c9-5498-941a-fcbc2601f1c9", "2aad5401-8e85-56b0-8484-6ede51c8f17c", "aa9c30f7-88ec-5fb9-b720-bf0d845ef68b", "571bb58e-c2e1-5a8a-838f-ffd6503268b5"] },
        { part: "work", title: "Days of rest, then the river", claims: ["745db08b-edea-5c96-a809-731bf224cda1", "51cdd243-3b55-5411-adf0-0a7bcab7ad5f", "19a01cbc-b66a-59ad-b82e-dd73be299dc7", "76f415e0-64a0-5cb5-bc64-4f2da8636867"] },
        { part: "look", title: "Black and red by turns on white", claims: ["832b539e-7308-5429-a452-79d3c99c70e9", "5e8326ec-2191-5806-a3c8-193e5e4c7836", "6417e4da-bda2-5a68-bdb0-1bb4c7425efa"] },
        { part: "place", title: "A river that sometimes runs dry", claims: ["431ec322-b9f5-5340-9b21-91c102db4a9c", "3d0453b8-e014-520b-9d5a-e0d9b26ed5d7"] }
      ],
      season: { claim: "969a0b11-aa84-5d30-8c7d-e66852dfe61a", tag: "Very little printing; farming instead" },
      photo: { id: "d45a9cd7-eeda-5e1b-970f-44674efa76c1", caption: "Mohammed Yusuf Khatri turns printed cloth with long sticks in the boiling vat." }
    }
  ],
  asks: [
    {
      ask: "What do the rains do?",
      cells: [
        { text: "Block printing stops", claims: ["7310acd2-7f3f-5bba-b69b-a2d05ecdf4a8"] },
        { text: "Dabu work is not done, by an account of 2011", claims: ["3a8dbd10-0b67-59eb-8606-c6432dc10806"] },
        { text: "Very little is printed, and maize and other crops take over, by a 2014 account", claims: ["969a0b11-aa84-5d30-8c7d-e66852dfe61a"] }
      ]
    },
    {
      ask: "What makes the white?",
      cells: [
        { text: "A printed resist of lime and gum", claims: ["efaa0585-7a92-59fe-b6fa-fc7f8969d520"] },
        { text: "A dabu resist, over the printed part or over the background, by an account of 2011", claims: ["48cd82f9-f02d-572c-aabb-a0279d599fef"] },
        { text: "The base of the cloth, predominantly white by the GI journal of 2015", claims: ["efc97a55-58d2-5ed2-a170-350a64673ec2"] }
      ]
    },
    {
      ask: "What goes in the pot?",
      cells: [
        { text: "Indigo, in a vat dug into the ground, and madder", claims: ["6b70f138-fea8-5f60-b970-db7107beb21f", "cc35c164-2e3d-5920-ba04-4a6cfecfc7e8"] },
        { text: "Indigo, dipped and aired half a dozen times in an account of 2011", claims: ["18da2714-86a7-5abe-b0bb-3838d2205fbd"] },
        { text: "Dhavda flowers and alizarine, with the cloth boiled in them", claims: ["f2dac7cd-4171-5a64-a8c1-aeab41d310e4"] }
      ]
    },
    {
      ask: "Where do the blocks come from?",
      cells: [
        { text: "Pethapur, near Ahmadabad, from makers of the Gajjar community", claims: ["d8f0a7d6-0e77-521d-a18e-688b2489221a"] },
        { text: "Local carpenters called batkare, by a 2011 account of Rajasthan", claims: ["27f549e9-0f1a-56b4-bcfe-4f619f2915fd"] },
        { text: "Pethapur, Gandhinagar and Jaipur", claims: ["315e839a-e05a-5bb8-b389-306dfbf69c5a"] }
      ]
    }
  ],
  leaves: [
    { text: "Bagru and Balotra print with dabu as well; this trail stops at Akola, where one account has the resist boiled from gum, oil and resist already used.", claims: ["10db043f-1ee8-5a86-8877-88e7489b92bc", "624de114-2401-58d2-b453-6732db7e5fde", "9a40b2ee-b239-5442-b10e-6a5bf34a921c"] },
    { text: "Sanganer's printing is on the Jaipur trail, and is not told here.", claims: [] },
    { text: "The rains are given as each source gives them, with no month where the source names none.", claims: [] },
    { text: "No printer's address or working hours are given, and the lines on the map are straight distances, not roads.", claims: [] }
  ]
};
