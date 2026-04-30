// ZZJT Products - Hat Manufacturing & Custom Packaging
export interface Product {
  id: string;
  name: string;
  category: string;
  description: string;
  minOrder: string;
  leadTime: string;
  image: string;
}

export interface ProductCategory {
  id: string;
  name: string;
  description: string;
  items: Product[];
}

export const productCategories: ProductCategory[] = [
  {
    id: "caps",
    name: "Caps & Headwear",
    description: "Premium baseball caps, snapbacks, beanies, and bucket hats with custom embroidery and rhinestone decoration.",
    items: [
      { id: "cap-001", name: "Baseball Cap - Classic 6-Panel", category: "Caps", description: "Traditional 6-panel baseball cap with curved visor. Cotton twill, embroidered logo area.", minOrder: "300 pcs", leadTime: "15 days", image: "/images/products/cap-baseball.svg" },
      { id: "cap-002", name: "Snapback - Flat Visor", category: "Caps", description: "Snapback with flat visor, adjustable snap or plastic strap. Premium cotton twill.", minOrder: "300 pcs", leadTime: "15 days", image: "/images/products/cap-snapback.svg" },
      { id: "cap-003", name: "Dad Cap - Washed Fabric", category: "Caps", description: "Vintage washed cotton dad cap with low-profile structure. Soft hand feel.", minOrder: "300 pcs", leadTime: "15 days", image: "/images/products/cap-dad.svg" },
      { id: "cap-004", name: "Sports Cap - Moisture-Wicking", category: "Caps", description: "Performance sports cap with mesh panels and sweatband. Polyester blend.", minOrder: "500 pcs", leadTime: "20 days", image: "/images/products/cap-sports.svg" },
      { id: "cap-005", name: "Beanie - Knit Cuffed", category: "Caps", description: "Soft acrylic knit beanie with cuff. Classic fold-over style, one-size-fits-most.", minOrder: "500 pcs", leadTime: "15 days", image: "/images/products/beanie-knit.svg" },
      { id: "cap-006", name: "Bucket Hat - Cotton Canvas", category: "Caps", description: "Lightweight cotton canvas bucket hat. Wide brim, breathable. Outdoor style.", minOrder: "300 pcs", leadTime: "15 days", image: "/images/products/bucket-hat.svg" },
      { id: "cap-007", name: "Trucker Cap - Mesh Back", category: "Caps", description: "Foam front trucker cap with mesh back. Six-panel structured.", minOrder: "500 pcs", leadTime: "15 days", image: "/images/products/trucker-cap.svg" },
      { id: "cap-008", name: "Visor - Headband Style", category: "Caps", description: "Visor without crown. Elastic headband. Golf/tennis style.", minOrder: "500 pcs", leadTime: "15 days", image: "/images/products/visor.svg" },
    ],
  },
  {
    id: "embroidery",
    name: "Embroidery Services",
    description: "Intricate embroidery with multi-head computerized machines. From simple logos to complex 3D puff designs.",
    items: [
      { id: "emb-001", name: "Logo Embroidery - Flat Stitch", category: "Embroidery", description: "Standard flat stitch embroidery on cap panels. Up to 12 colors.", minOrder: "100 pcs", leadTime: "10 days", image: "/images/products/emb-flat.svg" },
      { id: "emb-002", name: "3D Puff Embroidery", category: "Embroidery", description: "Raised foam-backed 3D puff effect. Premium dimensional look.", minOrder: "100 pcs", leadTime: "15 days", image: "/images/products/emb-puff.svg" },
      { id: "emb-003", name: "Tackle Twill Appliqué", category: "Embroidery", description: "Felt letters sewn onto cap panels. Vintage style.", minOrder: "100 pcs", leadTime: "12 days", image: "/images/products/tackle-twill.svg" },
      { id: "emb-004", name: " chenille Embroidery", category: "Embroidery", description: "Chenille letterman style. Chunky chenille tufted embroidery.", minOrder: "100 pcs", leadTime: "15 days", image: "/images/products/chenille.svg" },
      { id: "emb-005", name: "Multi-Color Stitching", category: "Embroidery", description: "Complex multi-color designs with up to 15 color changes.", minOrder: "100 pcs", leadTime: "12 days", image: "/images/products/emb-multicolor.svg" },
      { id: "emb-006", name: "Cap Panel Back Embroidery", category: "Embroidery", description: "Small text or logo on cap opening panel. Name, date, or number.", minOrder: "100 pcs", leadTime: "10 days", image: "/images/products/emb-back.svg" },
    ],
  },
  {
    id: "rhinestone",
    name: "Hot-Fix Rhinestones",
    description: "Crystal rhinestones applied with heat press. Various sizes from SS6 to SS30. Custom patterns and logos.",
    items: [
      { id: "rs-001", name: "Crystal Rhinestones - SS6/SS10/SS16", category: "Rhinestones", description: "Flat-back hot-fix crystals in SS6 (2mm), SS10 (3mm), SS16 (4mm). Crystal AB, opaque, metallic.", minOrder: "50 pcs", leadTime: "7 days", image: "/images/products/rs-crystal.svg" },
      { id: "rs-002", name: "Metallic Studs - Screw Fix", category: "Rhinestones", description: "Metal studs with threaded post. Permanent application for heavy-duty wear.", minOrder: "50 pcs", leadTime: "10 days", image: "/images/products/rs-stud.svg" },
      { id: "rs-003", name: "Chaton Stones - No-Hot-Fix", category: "Rhinestones", description: "Pre-set chaton stones in metal settings. Crystal Cut (XILION).", minOrder: "50 pcs", leadTime: "10 days", image: "/images/products/rs-chaton.svg" },
      { id: "rs-004", name: "Custom Rhinestone Pattern", category: "Rhinestones", description: "Custom graphic patterns applied via digital plotter-cut film transfer.", minOrder: "50 pcs", leadTime: "10 days", image: "/images/products/rs-pattern.svg" },
      { id: "rs-005", name: "3D Crystal Cup Chains", category: "Rhinestones", description: "Connected crystal cup chains for decorative borders and edge details.", minOrder: "50 pcs", leadTime: "10 days", image: "/images/products/rs-chain.svg" },
    ],
  },
  {
    id: "packaging",
    name: "Perfume & Packaging",
    description: "Premium rigid boxes, folding cartons, and luxury packaging with foil stamping and embossing.",
    items: [
      { id: "pkg-001", name: "Rigid Gift Box - Magnetic Closure", category: "Packaging", description: "Premium rigid board box with velvet interior and magnetic flap. Custom size.", minOrder: "500 pcs", leadTime: "20 days", image: "/images/products/box-rigid.svg" },
      { id: "pkg-002", name: "Folding Carton - Paper Box", category: "Packaging", description: "Flat-pack corrugated or art-paper folding carton. CMYK print.", minOrder: "1,000 pcs", leadTime: "15 days", image: "/images/products/box-folding.svg" },
      { id: "pkg-003", name: "Window Box - PVC Window", category: "Packaging", description: "Box with clear PVC window to showcase product inside.", minOrder: "500 pcs", leadTime: "18 days", image: "/images/products/box-window.svg" },
      { id: "pkg-004", name: "Drawer Box - Sleeve Style", category: "Packaging", description: "Slide-out drawer with outer sleeve. Premium unboxing experience.", minOrder: "500 pcs", leadTime: "20 days", image: "/images/products/box-drawer.svg" },
      { id: "pkg-005", name: "Foil Stamping & Embossing", category: "Packaging", description: "Gold, silver, or colored foil stamping. Debossed/embossed text effects.", minOrder: "500 pcs", leadTime: "15 days", image: "/images/products/box-foil.svg" },
      { id: "pkg-006", name: "Hang Tab & Blister Card", category: "Packaging", description: "Retail-ready hang tab packaging. PVC blister sealed to cardboard.", minOrder: "2,000 pcs", leadTime: "15 days", image: "/images/products/box-hangtab.svg" },
      { id: "pkg-007", name: "Eco-Friendly Box - Recycled", category: "Packaging", description: "Kraft paper and recycled cardboard boxes. Soy-based inks.", minOrder: "1,000 pcs", leadTime: "18 days", image: "/images/products/box-eco.svg" },
    ],
  },
  {
    id: "custom-design",
    name: "Custom Design & OEM",
    description: "Full customization from concept to production. Sample development, material selection, and brand packaging design.",
    items: [
      { id: "cds-001", name: "Custom Cap Design - From Sketch", category: "Custom", description: "Full custom cap from your sketch or reference. Pattern making + sample production.", minOrder: "200 pcs", leadTime: "25 days", image: "/images/products/custom-cap.svg" },
      { id: "cds-002", name: "Custom Branding Package", category: "Custom", description: "Complete brand identity on packaging: logo design, box structure, print files.", minOrder: "1 set", leadTime: "30 days", image: "/images/products/custom-brand.svg" },
      { id: "cds-003", name: "Private Label - Your Brand", category: "Custom", description: "Add your own brand label/tags to existing products. Custom neck labels.", minOrder: "200 pcs", leadTime: "15 days", image: "/images/products/custom-label.svg" },
      { id: "cds-004", name: "Seasonal/Holiday Collection", category: "Custom", description: "Limited edition seasonal themes. Holiday, sports, events.", minOrder: "300 pcs", leadTime: "20 days", image: "/images/products/custom-seasonal.svg" },
    ],
  },
];