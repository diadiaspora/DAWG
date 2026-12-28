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
    id: "yiwu-large-capacity-rolling-carrier",
    name: "Large Capacity Rolling Pet Carrier Backpack",
    price: 0, // Temporary — not ready for sale
    description:
      "A durable Oxford fabric pet carrier with a rolling design, dual compartments, and multiple carrying options for convenient pet travel.",
    image:
      "https://www.yiwupetfactory.com/images/imported-yiwupets/pet-travel-supplies-005927/1.png",
    supplier: "Yiwu Pet Factory",
    supplierSku: "YP-PET-TRAVEL-SUPPLIES-",
    supplierCost: 39.9,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-warm-pet-shoulder-carrier",
    name: "Warm Reversible Pet Shoulder Carrier",
    price: 0, // Temporary — not ready for sale
    description:
      "A warm, hands-free, reversible shoulder carrier bag designed for carrying cats and puppies comfortably while traveling.",
    image:
      "https://www.yiwupetfactory.com/images/imported/warm-pet-shoulder-carrier-bag-for-cats-puppies-hands-free-reversible-pet-papoose-bag/1.avif",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-WARM-PET-SHOULDER-",
    supplierCost: 43.99,
    fulfillmentType: "dropshipping",
    status: "draft",
    collection: "pet-travel-essentials",
  },

  {
    id: "yiwu-pet-out-bag-sling-backpack",
    name: "Pet Out Bag Sling Backpack",
    price: 0, // Temporary — not ready for sale
    description:
      "A lightweight pet sling backpack designed for carrying pets comfortably on walks and while traveling.",
    image:
      "https://www.yiwupetfactory.com/images/imported/pet-out-bag-sling-backpack-pet-backpack-travel-carry-on-backpack-88ru/1.avif",
    supplier: "Yiwu Pet Factory",
    supplierSku: "NP-PET-OUT-BAG-SLING-",
    supplierCost: 46.99,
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
];

export default products;
