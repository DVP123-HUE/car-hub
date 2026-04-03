import React from 'react';
import { Fuel, Settings2, Users } from 'lucide-react';

// Khai báo kiểu dữ liệu cho Xe (Giống như tạo Class Car trong Java)
export interface CarProps {
  id: number;
  make: string;
  model: string;
  year: number;
  price: number;
  fuel: string;
  transmission: string;
  seats: number;
  image: string;
}

const CarCard = ({ car }: { car: CarProps }) => {
  return (
    <div className="bg-surface-container-lowest rounded-2xl p-5 border border-outline-variant/30 hover:shadow-xl transition-shadow group flex flex-col">
        <div className="mb-4">
            <h3 className="font-headline text-xl font-bold">{car.make} {car.model}</h3>
            <p className="text-on-surface-variant text-sm">{car.year}</p>
        </div>
        
        {/* Hình ảnh xe */}
        <div className="relative h-48 w-full mb-6 rounded-xl overflow-hidden bg-surface-container">
            <img 
                src={car.image} 
                alt={`${car.make} ${car.model}`}
                className="object-cover w-full h-full group-hover:scale-105 transition-transform duration-300"
            />
        </div>

        {/* Thông số kỹ thuật */}
        <div className="flex items-center justify-between text-on-surface-variant mb-6 px-2">
            <div className="flex flex-col items-center gap-1">
                <Settings2 className="w-5 h-5 text-primary" />
                <span className="text-[11px] font-label uppercase">{car.transmission}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
                <Fuel className="w-5 h-5 text-primary" />
                <span className="text-[11px] font-label uppercase">{car.fuel}</span>
            </div>
            <div className="flex flex-col items-center gap-1">
                <Users className="w-5 h-5 text-primary" />
                <span className="text-[11px] font-label uppercase">{car.seats} Seats</span>
            </div>
        </div>

        {/* Giá và nút Đặt xe */}
        <div className="mt-auto flex items-center justify-between pt-4 border-t border-outline-variant/20">
            <div className="font-headline font-bold text-2xl">
                ${car.price} <span className="text-sm font-body text-on-surface-variant font-normal">/ day</span>
            </div>
            <button className="bg-primary text-on-primary px-5 py-2.5 rounded-lg font-label font-bold text-sm hover:bg-primary-container transition-colors">
                View Details
            </button>
        </div>
    </div>
  );
};

export default CarCard;