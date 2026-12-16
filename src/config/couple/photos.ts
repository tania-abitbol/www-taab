/** Free-licence Unsplash photos, served by Unsplash's own CDN. They illustrate an idea, never an exact product. */
const PHOTOS = {
  // Article covers
  coverQuestions: "1758522490273-83abd2c9c3d4",
  coverDaily: "1575390130709-7b5fee2919e4",
  coverBoyfriend: "1649509542992-776555f476dd",
  coverGirlfriend: "1758523673378-425e731aace6",
  coverWhoIsMore: "1787724777728-220ea9321653",
  coverRather: "1787724778907-fc8f1f9cc0f0",
  coverSpicy: "1579326882518-21eaa7893b02",
  coverDistance: "1602009178093-743e06d91af4",
  coverDates: "1529175283207-194a414b9ffa",
  coverGifts: "1758874089799-2ab9dafc10ef",
  coverApp: "1758876200754-17a09a6c2728",
  coverCommunication: "1758523416144-d100288c5451",
  coverSilence: "1758524944637-a515455f95ec",
  coverArgument: "1758524944737-fb8a4034541b",
  coverRoutine: "1758522484059-eb221a79af3a",
  coverTest: "1758523417921-0f4884c38481",
  coverBae: "1758522483509-c9744843d7fd",
  // Gift ideas
  cards: "1605420801008-456056f2c700",
  boardGame: "1677024486583-5539ae4cfc67",
  puzzle: "1707769775446-f5663e2f3936",
  notebook: "1586380951230-e6703d9f6833",
  album: "1528569937393-ee892b976859",
  stars: "1599499463092-7e8a7f5b59d0",
  camera: "1683821291910-aeedb9619d85",
  book: "1514480941181-059274803e24",
  weekend: "1500662434123-4d06b56a762f",
  cabin: "1759422782314-1e5eed0df228",
  toast: "1771508558545-b1fa9f647a13",
  pinMap: "1511068797325-6083f0f872b1",
  massage: "1672015521020-ab4f86d5cc00",
  cooking: "1556911261-6bd341186b2f",
  bathrobes: "1661023178485-95a0654b62aa",
  jewellery: "1588575788949-dc6e8d9f76c9",
  bracelet: "1786335203967-c56ff8c22751",
  lamp: "1700059424471-ee27392baf90",
  messageBox: "1777451440796-b57e5bc84928",
  worldMap: "1524661135-423995f22d0b",
  dinner: "1611765083444-a3ce30f1c885",
  lake: "1510926928520-87c5867a1157",
  workshop: "1556909114-f6e7ad7d3136",
  cheers: "1550060237-db30899a0745",
} as const;

export type PhotoId = keyof typeof PHOTOS;

export const photoUrl = (id: PhotoId, width: number, height: number) =>
  `https://images.unsplash.com/photo-${PHOTOS[id]}?auto=format&fit=crop&q=70&w=${width}&h=${height}`;
