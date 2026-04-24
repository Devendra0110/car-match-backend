const express = require('express');
const cors = require('cors');
const dotenv = require('dotenv');

dotenv.config();

const app = express();
const PORT = 8000;

// Middleware
app.use(cors());
app.use(express.json());

// Sample Car Dataset (You can later connect to MongoDB / PostgreSQL)
const cars = [
  {
    id: 1,
    make: "Tata",
    model: "Punch",
    variant: "Pure MT",
    price: 6.5,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 20,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["5-Star Safety", "360° Camera", "Touchscreen"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Punch/13243/1768986024623/front-left-side-47.jpg",
    pros: ["Excellent safety", "Great value"],
    cons: ["Rear space average"]
  },
  {
    id: 2,
    make: "Tata",
    model: "Nexon",
    variant: "Smart Plus",
    price: 8.5,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 17,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["5-Star Safety", "ADAS", "Sunroof"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Nexon/11571/1770888172165/front-left-side-47.jpg",
    pros: ["Top safety", "Feature rich"],
    cons: ["Slightly expensive"]
  },
  {
    id: 3,
    make: "Maruti Suzuki",
    model: "Swift",
    variant: "LXi",
    price: 6.5,
    bodyType: "Hatchback",
    fuelType: "Petrol",
    mileage: 24,
    safetyRating: 4,
    seating: 5,
    keyFeatures: ["High Mileage", "Fun to drive", "Reliable"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Swift/9226/1755777061785/front-left-side-47.jpg",
    pros: ["Best mileage", "Easy to drive"],
    cons: ["Safety in base variant"]
  },
  {
    id: 4,
    make: "Hyundai",
    model: "Creta",
    variant: "EX",
    price: 11.5,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 16,
    safetyRating: 4,
    seating: 5,
    keyFeatures: ["Premium Interior", "ADAS", "Big Boot"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Hyundai/Creta/8667/1755765115423/front-left-side-47.jpg",
    pros: ["Feature loaded", "Comfortable"],
    cons: ["Higher price"]
  },
  {
    id: 5,
    make: "Mahindra",
    model: "XUV 3XO",
    variant: "MX2 Pro",
    price: 9.0,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 18,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["Panoramic Sunroof", "Dual Screens"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Mahindra/XUV-3XO/10184/1758199247932/front-left-side-47.jpg",
    pros: ["5-Star safety", "Tech heavy"],
    cons: ["Service network"]
  },
  {
    id: 6,
    make: "Kia",
    model: "Seltos",
    variant: "HTK",
    price: 11.0,
    bodyType: "SUV",
    fuelType: "Petrol",
    mileage: 17,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["Bold Design", "ADAS", "Ventilated Seats"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Kia/Seltos-2026/12770/1766479168733/front-left-side-47.jpg",
    pros: ["Stylish", "Good drive"],
    cons: ["Average mileage"]
  },
  {
    id: 7,
    make: "Maruti Suzuki",
    model: "Dzire",
    variant: "LXi",
    price: 7.0,
    bodyType: "Sedan",
    fuelType: "Petrol",
    mileage: 24,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["5-Star Safety", "High Mileage"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Maruti/Dzire/12186/1771935643542/front-left-side-47.jpg",
    pros: ["Excellent mileage", "Spacious"],
    cons: ["Boot space average"]
  },
  {
    id: 8,
    make: "Tata",
    model: "Harrier",
    variant: "Smart",
    price: 15.5,
    bodyType: "SUV",
    fuelType: "Diesel",
    mileage: 15,
    safetyRating: 5,
    seating: 5,
    keyFeatures: ["Powerful Engine", "Premium Feel"],
    image: "https://stimg.cardekho.com/images/carexteriorimages/630x420/Tata/Harrier/9368/1766125794560/front-left-side-47.jpg",
    pros: ["Strong build", "Comfort"],
    cons: ["Fuel efficiency"]
  }
];

// ====================== ROUTES ======================

// Get all cars with optional filters
app.get('/api/cars', (req, res) => {
  const {
    bodyType,
    fuelType,
    minPrice,
    maxPrice,
    minSafety,
    minMileage,
    search
  } = req.query;

  let filteredCars = [...cars];

  // Filter by body type
  if (bodyType) {
    filteredCars = filteredCars.filter(car =>
      car.bodyType.toLowerCase() === bodyType.toLowerCase()
    );
  }

  // Filter by fuel type
  if (fuelType) {
    filteredCars = filteredCars.filter(car =>
      car.fuelType.toLowerCase() === fuelType.toLowerCase()
    );
  }

  if (maxPrice) {
    filteredCars = filteredCars.filter(car => car.price <= parseFloat(maxPrice));
  }

  // Safety rating
  if (minSafety) {
    filteredCars = filteredCars.filter(car => car.safetyRating >= parseFloat(minSafety));
  }

  // Mileage
  if (minMileage) {
    filteredCars = filteredCars.filter(car => car.mileage >= parseFloat(minMileage));
  }

  // Search by make or model
  if (search) {
    const searchTerm = search.toLowerCase();
    filteredCars = filteredCars.filter(car =>
      car.make.toLowerCase().includes(searchTerm) ||
      car.model.toLowerCase().includes(searchTerm)
    );
  }

  res.json({
    success: true,
    count: filteredCars.length,
    data: filteredCars
  });
});

// Get single car by ID
app.get('/api/cars/:id', (req, res) => {
  const car = cars.find(c => c.id === parseInt(req.params.id));

  if (!car) {
    return res.status(404).json({
      success: false,
      message: "Car not found"
    });
  }

  res.json({
    success: true,
    data: car
  });
});

// Get recommended cars (simple logic - can be improved later)
app.post('/api/recommend', (req, res) => {
  const { budget, familySize, priority } = req.body;

  let recommended = cars.filter(car => {
    return car.price <= budget &&
           car.seating >= Math.max(4, familySize);
  });

  // Sort based on priority
  if (priority === 'Safety') {
    recommended.sort((a, b) => b.safetyRating - a.safetyRating);
  } else if (priority === 'Mileage') {
    recommended.sort((a, b) => b.mileage - a.mileage);
  } else if (priority === 'Space') {
    recommended.sort((a, b) => b.seating - a.seating);
  }

  res.json({
    success: true,
    count: recommended.length,
    data: recommended.slice(0, 8)
  });
});

// Health check
app.get('/api/health', (req, res) => {
  res.json({ status: "Server is running ✅", timestamp: new Date().toISOString() });
});

// Start Server
app.listen(PORT, () => {
  console.log(`🚗 CarMatch Backend running on http://localhost:${PORT}`);
  console.log(`📡 API Endpoints:`);
  console.log(`   GET  /api/cars`);
  console.log(`   GET  /api/cars/:id`);
  console.log(`   POST /api/recommend`);
});
