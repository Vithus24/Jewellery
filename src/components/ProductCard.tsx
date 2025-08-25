import Image from "next/image";
import { motion } from "framer-motion";

interface Product {
  id: string;
  name: string;
  price: number;
  image: string;
}

export default function ProductCard({ name, price, image }: Product) {
  return (
    <motion.div
      whileHover={{ scale: 1.05 }}
      className="border rounded overflow-hidden shadow-md cursor-pointer"
    >
      <Image
        src={image}
        alt={name}
        width={300}
        height={300}
        className="w-full h-48 sm:h-56 md:h-64 object-cover"
      />
      <div className="p-3 sm:p-4">
        <h3 className="text-base sm:text-lg font-serif truncate">{name}</h3>
        <p className="text-gold text-sm sm:text-base mt-1">${price.toFixed(2)}</p>
        <button className="bg-gold text-white px-3 py-1 sm:px-4 sm:py-2 mt-2 rounded text-xs sm:text-sm w-full">
          Add to Cart
        </button>
      </div>
    </motion.div>
  );
}