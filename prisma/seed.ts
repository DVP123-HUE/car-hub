import { PrismaClient, CarStatus } from '@prisma/client';
import * as dotenv from 'dotenv';

// 1. Nạp biến môi trường từ file .env
dotenv.config();

const prisma = new PrismaClient();

// Interface cho dữ liệu API
interface ApiCar {
  make: string;
  model: string;
  year: number;
  fuel_type: string;
  transmission: string;
  class: string;
}

// Hàm lấy ảnh xe ngẫu nhiên nhưng chất lượng từ Unsplash
const getImageUrl = () => {
  // Dùng bộ sưu tập siêu xe và thêm random seed để ảnh không bị trùng
  const carImages = [
    "https://images.unsplash.com/photo-1503376760367-158a14b0df14", // Porsche
    "https://images.unsplash.com/photo-1560958089-b8a1929cea89", // Tesla
    "https://images.unsplash.com/photo-1520031441872-265e4ff70366", // Mercedes
    "https://images.unsplash.com/photo-1621007947382-bb3c3994e3fd", // Lamborghini
    "https://images.unsplash.com/photo-1618151313441-bc79b11e5090", // BMW
    "https://images.unsplash.com/photo-1603584173870-7f23fdae1b7a"  // Audi
  ];
  const randomImg = carImages[Math.floor(Math.random() * carImages.length)];
  return `${randomImg}?auto=format&fit=crop&q=80&w=800&sig=${Math.random()}`;
};

async function fetchRealCars(make: string): Promise<ApiCar[]> {
  const apiKey = process.env.CAR_API_KEY;

  if (!apiKey) {
    throw new Error('❌ CAR_API_KEY is missing in your .env file!');
  }

  // FIXED: Đã bỏ tham số "limit=5" để tránh lỗi 400 cho tài khoản Free
  const response = await fetch(`https://api.api-ninjas.com/v1/cars?make=${make}`, {
    headers: { 'X-Api-Key': apiKey },
  });

  if (!response.ok) {
    const errorBody = await response.text();
    throw new Error(`API Error ${response.status}: ${errorBody}`);
  }

  return await response.json() as ApiCar[];
}

async function main() {
  console.log('🚀 Starting Real-World Data Seeding...');

  // 1. Làm sạch Database trước khi bơm mới
  await prisma.car.deleteMany();
  console.log('🧹 Cleaned existing car data.');

  // 2. Danh sách các hãng siêu xe
  const brands = ['porsche', 'lamborghini', 'tesla', 'bmw', 'mercedes'];
  
  for (const brand of brands) {
    console.log(`\n--- Fetching ${brand.toUpperCase()} data ---`);
    
    try {
      const allCars = await fetchRealCars(brand);

      // Vì tài khoản Free trả về nhiều xe, mình chủ động lấy 5 chiếc đầu tiên bằng code
      const limitedCars = allCars.slice(0, 5);

      if (limitedCars.length === 0) {
        console.log(`⚠️ No cars found for brand: ${brand}`);
        continue;
      }

      for (const car of limitedCars) {
        const newCar = await prisma.car.create({
          data: {
            make: car.make.charAt(0).toUpperCase() + car.make.slice(1),
            model: car.model.charAt(0).toUpperCase() + car.model.slice(1),
            year: car.year,
            // Tính giá thuê hợp lý (trong khoảng 150$ - 500$)
            price: Math.floor(Math.random() * (500 - 150) + 150),
            fuel: car.fuel_type.charAt(0).toUpperCase() + car.fuel_type.slice(1),
            transmission: car.transmission === 'a' ? 'Automatic' : 'Manual',
            seats: (brand === 'porsche' || brand === 'lamborghini') ? 2 : 5,
            image: getImageUrl(),
            mileage: Math.floor(Math.random() * 5000),
            category: car.class.charAt(0).toUpperCase() + car.class.slice(1),
            description: `Experience this premium ${car.year} ${car.make} ${car.model}. High-end ${car.class} performance with top-tier comfort.`,
            status: CarStatus.AVAILABLE
          }
        });
        console.log(`✅ Imported: ${newCar.make} ${newCar.model}`);
      }
    } catch (error) {
      console.error(`❌ Error fetching ${brand}:`, error instanceof Error ? error.message : error);
    }
  }

  console.log('\n✨ Database is now loaded with real vehicles!');
}

main()
  .catch((e) => {
    console.error('💥 Fatal Seed Error:', e);
    process.exit(1);
  })
  .finally(async () => {
    await prisma.$disconnect();
  });