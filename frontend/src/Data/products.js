const products = [
  {
    id: "yiwu-pet-travel-carrier",
    name: "Pet Travel Carrier",
    price: 0,
    description:
      "A spacious pet travel carrier designed to keep pets protected and ventilated while traveling.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/turn-stressful-trips-into-calmer-more-comfortable-adventures-with-a-spacious-carrier-that-keeps-your-pet-protected-ventilated-and-connected-to-you/1.png",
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

  {
    id: "yiwu-foldable-soft-sided-carrier",
    name: "Foldable Soft-Sided Pet Travel Carrier",
    price: 0, // Temporary — not ready for sale
    description:
      "A foldable, soft-sided pet travel carrier measuring 45 × 28 × 28 cm, designed for convenient pet transportation.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-004567/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PET-CARRIER-BAGS-004",
    supplierCost: 39.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "accessory-bag",
    name: "Lux Monaco Make Up Bag in Blue",
    price: 18.0,
    description: "Keep your dog's travel essentials organized.",
    image: "/tan blue tote.png",
    collection: "original-designs",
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
    name: "Pet Travel Carrier",
    price: 0, // Temporary — not ready for sale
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
    price: 0, // Temporary — not ready for sale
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

  {
    id: "yiwu-transparent-pet-trolley-carrier",
    name: "Large-Capacity Transparent Pet Trolley Carrier",
    price: 0, // Temporary — not ready for sale
    description:
      "A semi-rigid PVC pet travel carrier featuring a transparent viewing window, adjustable trolley handle, and backpack carrying option.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-005987/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PET-CARRIER-BAGS-005",
    supplierCost: 39.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-foldable-crossbody-pet-carrier",
    name: "Foldable Crossbody Pet Carrier Bag",
    price: 0, // Temporary — not ready for sale
    description:
      "A foldable crossbody pet carrier designed for cats and small dogs, featuring a 4.72-inch-wide shoulder strap for more comfortable carrying.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-carrier-bags-004582/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PET-CARRIER-BAGS-004",
    supplierCost: 39.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-modular-two-level-pet-carrier",
    name: "Modular Two-Level Pet Travel Carrier",
    price: 0, // Temporary — not ready for sale
    description:
      "A modular pet travel carrier system featuring two detachable compartments that can be rolled, carried, stacked, or separated to accommodate different travel needs.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/traveling-with-one-or-two-pets-just-got-easier-roll-carry-stack-or-separate-the-carriers-to-match-every-trip/1.png",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-TRAVELING-WITH-ONE-O",
    supplierCost: 16.25,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-clear-window-cat-backpack",
    name: "Clear-Window Pet Travel Backpack",
    price: 0, // Temporary — not ready for sale
    description:
      "A breathable, foldable pet travel backpack featuring a large panoramic transparent front window that lets cats and small dogs see their surroundings while traveling.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/clear-window-cat-backpack-for-travel-breathable-small-dog-carrier-backpack-large-foldable-pet-travel-backpack/1.png",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-CLEAR-WINDOW-CAT-BAC",
    supplierCost: 15.99,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-leak-proof-foldable-dog-water-bottle",
    name: "Leak-Proof Foldable Silicone Dog Water Bottle",
    price: 0, // Temporary — not ready for sale
    description:
      "A foldable silicone dog water bottle with a leak-proof design, available in 550ml and 750ml sizes. Designed for outdoor adventures and travel.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/leak-proof-foldable-silicone-dog-water-bottle-for-outdoor-travel/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-LEAK-PROOF-FOLDABLE-",
    supplierCost: 19.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-portable-pet-water-bottle-food-storage",
    name: "Portable Pet Water Bottle With Food Storage",
    price: 0, // Temporary — not ready for sale
    description:
      "A compact, leakproof pet travel bottle combining water and food storage in one convenient design for dogs and cats.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-pet-water-bottle-with-food-storage-leakproof-travel-drinking-cup-for-dogs-cats-2/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PORTABLE-PET-WATER-B",
    supplierCost: 19.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-portable-pet-travel-water-bottle",
    name: "Portable Pet Travel Water Bottle",
    price: 0, // Temporary — not ready for sale
    description:
      "A portable pet water bottle with an optional food storage feature, designed for outdoor walks and travel with dogs and cats.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-pet-travel-water-bottle-with-food-storage-option/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PORTABLE-PET-TRAVEL-",
    supplierCost: 19.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-portable-stainless-steel-pet-water-bottle",
    name: "Portable Stainless Steel Pet Water Bottle",
    price: 0, // Temporary — not ready for sale
    description:
      "A portable stainless steel water bottle for dogs and cats, featuring a foldable drinking bowl for convenient hydration during outdoor walks and travel.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/portable-stainless-steel-pet-water-bottle-with-foldable-drinking-bowl-for-dogs-cats/1.jpg",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PORTABLE-STAINLESS-S",
    supplierCost: 19.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },
];

export default products;
