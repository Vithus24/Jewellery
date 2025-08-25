import Image from "next/image";

interface EventCategoryProps {
  name: string;
  image: string;
}

export default function EventCategory({ name, image }: EventCategoryProps) {
  return (
    <div className="relative rounded overflow-hidden cursor-pointer">
      <Image
        src={image}
        alt={name}
        width={400}
        height={300}
        className="w-full h-48 sm:h-56 md:h-64 object-cover"
      />
      <div className="absolute inset-0 bg-black bg-opacity-40 flex flex-col justify-center items-center text-white">
        <h3 className="text-xl sm:text-2xl font-serif">{name}</h3>
        <button className="mt-2 bg-gold px-3 py-1 sm:px-4 sm:py-1 rounded text-xs sm:text-sm">
          Explore Gifts
        </button>
      </div>
    </div>
  );
}