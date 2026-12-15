/* Single source of truth. Confirm contact and listing details before publishing. */
const SITE = {
  name: "Red Rock Estate", location: "Port Moresby, Papua New Guinea",
  email: "rcs.prosales@gmail.com", phones: ["73312090", "78534190"], whatsapp: "67572950415",
  social: { tiktok: "https://www.tiktok.com/@red.rock.estate?_r=1&_t=ZS-9CEtkTYVqi1" },
  contactStatus: "WhatsApp supplied in estate media", contactName: "Sarah", updated: "2026-12-15"
};

/* Existing records carried forward exactly as supplied; details remain to be confirmed. */
const BLOCKS = [
  { id: "block-01", name: "Block 1", section: "Not confirmed", size: "Size on request", areaSqm: null, price: "Price on request", pricePng: null, status: "Available", description: "Listing details are being confirmed by estate management.", featured: true, verified: "Pending management confirmation", updated: "2026-12-15" },
  { id: "block-02", name: "Block 2", section: "Not confirmed", size: "Size on request", areaSqm: null, price: "Price on request", pricePng: null, status: "Available", description: "Listing details are being confirmed by estate management.", featured: true, verified: "Pending management confirmation", updated: "2026-12-15" },
  { id: "block-03", name: "Block 3", section: "Not confirmed", size: "Size on request", areaSqm: null, price: "Price on request", pricePng: null, status: "Available", description: "Listing details are being confirmed by estate management.", featured: true, verified: "Pending management confirmation", updated: "2026-12-15" },
  { id: "block-04", name: "Block 4", section: "Not confirmed", size: "Size on request", areaSqm: null, price: "Price on request", pricePng: null, status: "Available", description: "Listing details are being confirmed by estate management.", featured: false, verified: "Pending management confirmation", updated: "2026-12-15" },
  { id: "block-05", name: "Block 5", section: "Not confirmed", size: "Size on request", areaSqm: null, price: "Price on request", pricePng: null, status: "Available", description: "Listing details are being confirmed by estate management.", featured: false, verified: "Pending management confirmation", updated: "2026-12-15" }
];
