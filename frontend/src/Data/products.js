const products = [
  {
    id: "yiwu-pet-travel-carrier",
    name: "Sleek Serene Seclusion Ventilated Pet Carrier",
    price: 44.99,
    description:
      "A spacious pet travel carrier designed to keep pets protected and ventilated while traveling.",
    image: "/blanco crate.png",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-TURN-STRESSFUL-TRIPS",
    supplierCost: 24.99,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },
  {
    id: "moon-flask",
    name: "Hasta Siempre Blue Moon Flask",
    price: 28.0,
    description: "A flask.",
    image: "/White Flask.png",
    collection: "original-designs",
  },

  // {
  //   id: "yiwu-aerofold-comfort-pet-crate",
  //   name: "Folding Space Saver Collapsable Pet Crate",
  //   price: 59.99, // Temporary — not ready for sale
  //   description:
  //     "A foldable pet travel crate featuring a temperature and humidity monitor. Its collapsible design folds from 12.1 inches to 5.5 inches in height for more compact storage and convenient transport.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/aerofold-comfort-foldable-pet-travel-crate-with-temperature-humidity-monitor/1.png",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-AEROFOLD-COMFORT-FOL",
  //   supplierCost: 39.99,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-foldable-soft-sided-carrier",
  //   name: "Foldable Soft-Sided Pet Travel Carrier",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A foldable, soft-sided pet travel carrier measuring 45 × 28 × 28 cm, designed for convenient pet transportation.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-004567/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PET-CARRIER-BAGS-004",
  //   supplierCost: 39.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  {
    id: "accessory-bag",
    name: "Lux Monaco Make Up Bag in Blue",
    price: 18.0,
    description: "Keep your dog's travel essentials organized.",
    image: "/tan blue tote.png",
    collection: "original-designs",
  },

  {
    id: "yiwu-portable-pet-treat-storage-bag",
    name: "Portable Oxford Fabric Pet Treat Storage Bag",
    price: 59.99, // Temporary — not ready for sale
    description:
      "A durable, portable pet treat storage bag made from Oxford fabric. Designed for convenient treat storage during outdoor training, walks, and pet travel.",
    image: "/pet travel bbag white.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PET-CARRIER-BAGS-006",
    supplierCost: 39.9,
    netWeight: 0,
    grossWeight: 0,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "floral-flask",
    name: "Hasta Siempre Coral Peony Floral Flask",
    price: 28.0,
    description: "A Flask",
    image: "/White Floral Flask.png",
    collection: "original-designs",
  },

  {
    id: "yiwu-calmer-roomier-pet-carrier",
    name: "Tinted Window Temp Control Privacy Crate",
    price: 99.99, // Temporary — not ready for sale
    description:
      "A roomy pet travel carrier designed to provide better ventilation, comfort, and visibility while traveling.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/give-your-pet-a-calmer-roomier-view-of-every-journey-without-sacrificing-ventilation-comfort-or-carrying-convenience/1.png",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-GIVE-YOUR-PET-A-CALM",
    supplierCost: 79.99,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-clear-window-pet-carrier-backpack",
    name: "Clear Window Pet Carrier Backpack",
    price: 0, // Temporary — not ready for sale
    description:
      "A lightweight pet carrier backpack featuring a clear window design, giving your pet visibility while traveling. Designed for convenient transport during outings and adventures.",
    image: "/cat%20backpack.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-PET-CARRIER-BACKPA",
    supplierCost: 69.99,
    netWeight: 0.3,
    grossWeight: 0.35,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "vacay-luggage-tag",
    name: "Lux Monaco Make Up Bag in Coral",
    price: 18.0,
    description: "Keep your dog's travel essentials organized.",
    image: "/tan coral tote.png",
    collection: "original-designs",
  },

  {
    id: "yiwu-multifunctional-cat-carrier",
    name: "Multifunctional Cat Carrier Backpack",
    price: 59.99, // Temporary — not ready for sale
    description:
      "A multifunctional cat carrier backpack featuring a built-in litter tray, spacious interior, and breathable design for traveling with cats and small pets.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/multifunctional-cat-carrier-backpack-with-built-in-litter-tray-portable-travel-bag-for-cats-small-pets/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-MULTIFUNCTIONAL-CAT-",
    supplierCost: 39.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  // {
  //   id: "yiwu-transparent-pet-trolley-carrier",
  //   name: "Large-Capacity Transparent Pet Trolley Carrier",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A semi-rigid PVC pet travel carrier featuring a transparent viewing window, adjustable trolley handle, and backpack carrying option.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-005987/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PET-CARRIER-BAGS-005",
  //   supplierCost: 39.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-foldable-crossbody-pet-carrier",
  //   name: "Foldable Crossbody Pet Carrier Bag",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A foldable crossbody pet carrier designed for cats and small dogs, featuring a 4.72-inch-wide shoulder strap for more comfortable carrying.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-004582/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PET-CARRIER-BAGS-004",
  //   supplierCost: 39.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-modular-two-level-pet-carrier",
  //   name: "Modular Two-Level Pet Travel Carrier",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A modular pet travel carrier system featuring two detachable compartments that can be rolled, carried, stacked, or separated to accommodate different travel needs.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/traveling-with-one-or-two-pets-just-got-easier-roll-carry-stack-or-separate-the-carriers-to-match-every-trip/1.png",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-TRAVELING-WITH-ONE-O",
  //   supplierCost: 16.25,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-clear-window-cat-backpack",
  //   name: "Clear-Window Pet Travel Backpack",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A breathable, foldable pet travel backpack featuring a large panoramic transparent front window that lets cats and small dogs see their surroundings while traveling.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/clear-window-cat-backpack-for-travel-breathable-small-dog-carrier-backpack-large-foldable-pet-travel-backpack/1.png",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-CLEAR-WINDOW-CAT-BAC",
  //   supplierCost: 15.99,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-leak-proof-foldable-dog-water-bottle",
  //   name: "Leak-Proof Foldable Silicone Dog Water Bottle",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A foldable silicone dog water bottle with a leak-proof design, available in 550ml and 750ml sizes. Designed for outdoor adventures and travel.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/leak-proof-foldable-silicone-dog-water-bottle-for-outdoor-travel/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-LEAK-PROOF-FOLDABLE-",
  //   supplierCost: 19.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-portable-pet-water-bottle-food-storage",
  //   name: "Portable Pet Water Bottle With Food Storage",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A compact, leakproof pet travel bottle combining water and food storage in one convenient design for dogs and cats.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-pet-water-bottle-with-food-storage-leakproof-travel-drinking-cup-for-dogs-cats-2/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PORTABLE-PET-WATER-B",
  //   supplierCost: 19.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-portable-pet-travel-water-bottle",
  //   name: "Portable Pet Travel Water Bottle",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A portable pet water bottle with an optional food storage feature, designed for outdoor walks and travel with dogs and cats.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-pet-travel-water-bottle-with-food-storage-option/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PORTABLE-PET-TRAVEL-",
  //   supplierCost: 19.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  // {
  //   id: "yiwu-portable-stainless-steel-pet-water-bottle",
  //   name: "Portable Stainless Steel Pet Water Bottle",
  //   price: 0, // Temporary — not ready for sale
  //   description:
  //     "A portable stainless steel water bottle for dogs and cats, featuring a foldable drinking bowl for convenient hydration during outdoor walks and travel.",
  //   image:
  //     "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-stainless-steel-pet-water-bottle-with-foldable-drinking-bowl-for-dogs-cats/1.jpg",
  //   supplier: "Yiwu Pet Factory",
  //   supplierSku: "YP-PORTABLE-STAINLESS-S",
  //   supplierCost: 19.9,
  //   fulfillmentType: "dropshipping",
  //   status: "draft",
  //   collection: "pet-travel-essentials",
  // },

  {
    id: "yiwu-modern-cat-house-side-table",
    name: "Modern Cat House Side Table",
    price: 69.99, // Temporary — not ready for sale
    description:
      "A modern multifunctional piece of cat furniture that combines a cozy hidden cat cave with a side table and integrated sisal scratching pad. Designed to give cats a comfortable place to rest while blending into your home decor.",
    image:
      "https://www.yiwupetfactory.com/images/imported-temu/modern-cat-house-side-table-with-sisal-scratching-pad/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "LP-14823389",
    supplierCost: 44.99,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "home-essentials",
  },

  {
    id: "yiwu-washable-large-dog-sofa-bed",
    name: "Washable Dog Sofa Bed",
    price: 129.99, // Temporary — not ready for sale
    description:
      "A comfortable sofa-style dog bed designed for large dogs, featuring three-sided bolsters, supportive egg-crate foam, and a removable, washable cover.",
    image: "/dog%20safa%20bed.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "12-24-39",
    supplierCost: 110,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "home-essentials",
  },

  {
    id: "yiwu-sisal-cat-scratching-board",
    name: "Cat Scrat Nightstand with Plush Bed & Nook",
    price: 359.99, // Temporary — not ready for sale
    description:
      "A 2-in-1 sisal cat scratching board that doubles as a comfortable round resting bed. Designed to give cats a dedicated scratching surface while helping protect household furniture from scratching.",
    image: "/cat%20nightstand.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-SISAL-CAT-SCRATCHI",
    supplierCost: 339.99,
    netWeight: 0.61,
    grossWeight: 0.7,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "home-essentials",
  },

  {
    id: "yiwu-washable-chenille-dog-sofa-bed",
    name: "Washable Chenille Dog Sofa Bed",
    price: 69.99, // Temporary — not ready for sale
    description:
      "A comfortable chenille dog sofa bed featuring a four-sided bolster, split removable cover, and supportive foam core. Designed for cats and medium-sized dogs, with a washable cover for easier cleaning.",
    image: "/ chenille dog bed.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "12-24-39",
    supplierCost: 39,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "home-essentials",
  },

  {
    id: "yiwu-spacious-rolling-pet-carrier",
    name: "Spacious Rolling Pet Carrier",
    price: 64.99, // Temporary — not ready for sale
    description:
      "A spacious rolling pet carrier designed to make travel more comfortable for pets and their owners. Features a generous enclosed interior measuring approximately 20.1 × 11.6 × 20.1 inches, providing room for cats and small dogs while making transport easier.",
    image: "/rolling.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-TAKE-THE-STRAIN-AND-",
    supplierCost: 41.25,
    netWeight: 0,
    grossWeight: 0,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-warm-pet-shoulder-carrier",
    name: "Warm Pet Shoulder Carrier Bag",
    price: 63.99, // Temporary — not ready for sale
    description:
      "A warm, hands-free shoulder carrier bag for cats and puppies. Features a reversible papoose-style design for comfortable carrying during walks, outings, and travel.",
    image: "/catinbag.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-WARM-PET-SHOULDER-",
    supplierCost: 43.99,
    netWeight: 0.38,
    grossWeight: 0.44,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-pet-out-sling-backpack",
    name: "Pet Out Sling Backpack",
    price: 66.99, // Temporary — not ready for sale
    description:
      "A lightweight pet sling backpack designed for carrying your companion during walks, outings, and travel. Its hands-free design makes it convenient for everyday adventures and on-the-go transport.",
    image: "/sling%20bag.jpeg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-PET-OUT-BAG-SLING-",
    supplierCost: 46.99,
    netWeight: 0.49,
    grossWeight: 0.56,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },
];

export default products;
