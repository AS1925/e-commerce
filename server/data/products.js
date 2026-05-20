const products = [
  {
    title: "ASUS Vivobook 15 Laptop",
    description: "15.6-inch FHD laptop with Intel Core i5, 8GB RAM, 512GB SSD, Windows 11, and a comfortable keyboard for study and office work.",
    price: 42999,
    discountPercent: 10,
    image: "/uploads/catalog/laptop-asus.svg",
    category: "Laptop",
    stock: 12
  },
  {
    title: "HP Pavilion 14 Notebook",
    description: "Slim 14-inch notebook with AMD Ryzen 5, 16GB RAM, 512GB SSD, fast Wi-Fi, and long battery life for travel-friendly productivity.",
    price: 47999,
    discountPercent: 12,
    image: "/uploads/catalog/laptop-hp.svg",
    category: "Laptop",
    stock: 8
  },
  {
    title: "Dell Inspiron 15 3000",
    description: "Reliable everyday laptop with Intel Core i3, 8GB RAM, 256GB SSD, numeric keypad, and a sturdy build for daily tasks.",
    price: 35999,
    discountPercent: 8,
    image: "/uploads/catalog/laptop-dell.svg",
    category: "Laptop",
    stock: 15
  },
  {
    title: "Lenovo IdeaPad Slim 5",
    description: "Lightweight laptop with Ryzen 7 performance, 16GB RAM, 1TB SSD, backlit keyboard, and crisp display for creators and multitaskers.",
    price: 58999,
    discountPercent: 14,
    image: "/uploads/catalog/laptop-lenovo.svg",
    category: "Laptop",
    stock: 9
  },
  {
    title: "Samsung Galaxy S24 FE",
    description: "Powerful Android phone with 6.4-inch AMOLED display, 8GB RAM, 128GB storage, and sharp triple-camera performance.",
    price: 52999,
    discountPercent: 15,
    image: "/uploads/catalog/mobile-samsung.svg",
    category: "Mobile",
    stock: 20
  },
  {
    title: "Apple iPhone 15",
    description: "Premium iPhone with A16 Bionic chip, Dynamic Island, excellent cameras, USB-C charging, and a polished glass design.",
    price: 69999,
    discountPercent: 5,
    image: "/uploads/catalog/mobile-iphone.svg",
    category: "Mobile",
    stock: 10
  },
  {
    title: "OnePlus 12R Smartphone",
    description: "High-performance phone with a bright AMOLED display, 12GB RAM, 256GB storage, flagship-grade speed, and super fast charging.",
    price: 44999,
    discountPercent: 18,
    image: "/uploads/catalog/mobile-oneplus.svg",
    category: "Mobile",
    stock: 18
  },
  {
    title: "Nothing Phone 2a Plus",
    description: "Distinctive Android phone with Glyph lighting, 120Hz display, 50MP dual cameras, and a clean everyday software experience.",
    price: 27999,
    discountPercent: 9,
    image: "/uploads/catalog/mobile-nothing.svg",
    category: "Mobile",
    stock: 16
  },
  {
    title: "Sony WH-1000XM5 Headphones",
    description: "Wireless noise-cancelling headphones with plush comfort, long battery life, rich sound, and clear calling for travel or work.",
    price: 29999,
    discountPercent: 16,
    image: "/uploads/catalog/audio-sony.svg",
    category: "Audio",
    stock: 11
  },
  {
    title: "Apple AirPods Pro 2",
    description: "Compact earbuds with active noise cancellation, adaptive transparency, spatial audio, and a MagSafe charging case.",
    price: 24999,
    discountPercent: 7,
    image: "/uploads/catalog/audio-airpods.svg",
    category: "Audio",
    stock: 14
  },
  {
    title: "Samsung Galaxy Watch 6",
    description: "Smartwatch with AMOLED display, fitness tracking, sleep insights, Bluetooth calling, and a lightweight everyday design.",
    price: 18999,
    discountPercent: 13,
    image: "/uploads/catalog/watch-galaxy.svg",
    category: "Wearable",
    stock: 13
  },
  {
    title: "Logitech MX Master 3S Mouse",
    description: "Quiet wireless mouse with precision tracking, ergonomic shape, multi-device pairing, and fast MagSpeed scrolling.",
    price: 8999,
    discountPercent: 11,
    image: "/uploads/catalog/accessory-mouse.svg",
    category: "Accessories",
    stock: 25
  }
];

module.exports = products;
