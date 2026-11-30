const imageMap: Record<string, string> = {
  "Maruti Suzuki Swift": "/cars/maruti-suzuki-swift.webp",
  "Maruti Suzuki Dzire": "/cars/maruti-suzuki-dzire.webp",
  "Hyundai Grand i10 Nios": "/cars/hyundai-grand-i10-nios.webp",
  "Hyundai Aura": "/cars/hyundai-aura.webp",
  "Hyundai i20": "/cars/hyundai-i20.webp",
  "Maruti Suzuki Ertiga": "/cars/maruti-suzuki-ertiga.webp",
  "Maruti Suzuki XL6": "/cars/maruti-suzuki-xl6.webp",
  "Kia Carens": "/cars/kia-carens.webp",
  "Toyota Innova Crysta": "/cars/toyota-innova-crysta.webp",
  "Toyota Innova Hycross": "/cars/innova-hycross.webp",
  "Mahindra Scorpio": "/cars/mahindra-scorpio.webp",
  "Mahindra Scorpio-N": "/cars/mahindra-scorpio-n.webp",
  "Mahindra Thar": "/cars/mahindra-thar.webp",
  "Kia Seltos": "/cars/kia-seltos.webp",
  "Hyundai Creta": "/cars/hyundai-creta.webp",
  "Toyota Fortuner": "/cars/toyota-fortuner.webp"
};

export const seedCars = [
  { name: "Maruti Suzuki Swift", seats: 5, pricePerDay: 1800, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Maruti Suzuki Dzire", seats: 5, pricePerDay: 2000, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Hyundai Grand i10 Nios", seats: 5, pricePerDay: 1700, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Hyundai Aura", seats: 5, pricePerDay: 2000, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Hyundai i20", seats: 5, pricePerDay: 2000, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Maruti Suzuki Ertiga", seats: 7, pricePerDay: 3200, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Maruti Suzuki XL6", seats: 6, pricePerDay: 3200, doors: 4, fuel: "Petrol", transmission: "Manual" },
  { name: "Kia Carens", seats: 7, pricePerDay: 2800, doors: 4, fuel: "Diesel", transmission: "Automatic" },
  { name: "Toyota Innova Crysta", seats: 7, pricePerDay: 3500, doors: 4, fuel: "Diesel", transmission: "Manual" },
  { name: "Toyota Innova Hycross", seats: 7, pricePerDay: 3800, doors: 4, fuel: "Hybrid", transmission: "Automatic" },
  { name: "Mahindra Scorpio", seats: 7, pricePerDay: 4000, doors: 4, fuel: "Diesel", transmission: "Manual" },
  { name: "Mahindra Scorpio-N", seats: 7, pricePerDay: 4000, doors: 4, fuel: "Diesel", transmission: "Automatic" },
  { name: "Mahindra Thar", seats: 4, pricePerDay: 3800, doors: 2, fuel: "Diesel", transmission: "Manual" },
  { name: "Kia Seltos", seats: 5, pricePerDay: 3600, doors: 4, fuel: "Petrol", transmission: "Automatic" },
  { name: "Hyundai Creta", seats: 5, pricePerDay: 2700, doors: 4, fuel: "Petrol", transmission: "Automatic" },
  { name: "Toyota Fortuner", seats: 7, pricePerDay: 4500, doors: 4, fuel: "Diesel", transmission: "Automatic" },
].map((car, i) => ({
  id: String(i + 1),
  image: imageMap[car.name] || "/cars/toyota-fortuner.webp",
  ...car
}));

export const seedBikes = [
  { name: "Royal Enfield Classic 350", pricePerDay: 1200, image: "/bikes/royal-enfield-classic-350.jpg", type: "Cruiser" },
  { name: "Royal Enfield Himalayan", pricePerDay: 1500, image: "/bikes/royal-enfield-himalayan.jpg", type: "Adventure" },
  { name: "Bajaj Pulsar NS200", pricePerDay: 1000, image: "/bikes/bajaj-pulsar-ns200.jpg", type: "Sport" },
  { name: "TVS Apache RTR 160", pricePerDay: 900, image: "/bikes/tvs-apache-rtr-160.jpg", type: "Sport" },
  { name: "Honda Activa 125", pricePerDay: 600, image: "/bikes/honda-activa-125.jpg", type: "Scooter" },
].map((bike, i) => ({ id: `b${i + 1}`, ...bike }));
