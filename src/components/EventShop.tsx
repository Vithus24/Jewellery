import EventCategory from "./EventCategory";

interface Event {
  name: string;
  image: string; // Added image for each event
  products: any[]; // For future use
}

interface EventShopProps {
  events: Event[];
}

export default function EventShop({ events }: EventShopProps) {
  return (
    <section className="py-8 px-4 sm:px-6 md:py-10 bg-soft-pastel">
      <h2 className="text-2xl sm:text-3xl font-serif text-center mb-6 sm:mb-8">Shop by Events</h2>
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-3 sm:gap-6">
        {events.map((event) => (
          <EventCategory key={event.name} {...event} />
        ))}
      </div>
    </section>
  );
}