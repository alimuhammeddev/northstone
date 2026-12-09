/**
 * Curated photography (Unsplash licence). All images are illustrative
 * stock photography for this redesign concept — they are NOT photographs of
 * Northstone Construction work (a fictional company) and should be replaced
 * with genuine project photography before any real use.
 */
const u = (id: string) => `https://images.unsplash.com/photo-${id}?auto=format&fit=crop&w=2400&q=80`;

export const img = {
  heroHouse: u("1600585154340-be6161a56a0c"),
  timberExtension: u("1600566753190-17f0baa2a6c3"),
  modernNewBuild: u("1600047509807-ba8f99d2cdde"),
  gardenExtension: u("1600607688969-a5bfcd646154"),
  stoneCottage: u("1588880331179-bc9b93a8cb5e"),
  loftBedroom: u("1595526114035-0d45ed16cfbf"),
  oakKitchen: u("1600585152220-90363fe7e115"),
  joinery: u("1589939705384-5185137a7f0f"),
  brickHouse: u("1449844908441-8829872d2607"),
  duskFamilyHome: u("1568605114967-8130f3a36994"),
  brickDetached: u("1605276374104-dee2a0ed3cd6"),
  darkFacade: u("1600585154526-990dced4db0d"),
  plans: u("1503387762-592deb58ef4e"),
  siteTeam: u("1541888946425-d81bb19240f5"),
  openLiving: u("1600566753086-00f18fb6b3ea"),
  livingWood: u("1600607687939-ce8a6c25118c"),
  livingLounge: u("1600210492486-724fe5c67fb0"),
  bathroomDark: u("1600566752355-35792bedcfea"),
  bathroomLight: u("1620626011761-996317b8d101"),
  whiteKitchen: u("1507089947368-19c1da9775ae"),
  shakerKitchen: u("1484154218962-a197022b5858"),
  dining: u("1617806118233-18e1de247200"),
  hallway: u("1581858726788-75bc0f6a952d"),
  glazedStair: u("1600573472550-8090b5e0745e"),
  calmLounge: u("1631679706909-1844bbd07221"),
} as const;
