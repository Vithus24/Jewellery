"use client";

   import { useState } from "react";
   import productsData from "@/data/products.json";
   import eventsData from "@/data/events.json";
import Slider from "@/components/Slider";
import ProductList from "@/components/ProductList";
import EventShop from "@/components/EventShop";

   const slides = [
     {
       image: "/images/s1.webp"
     },
     {
       image: "/images/s2.webp"
     },
     {
       image: "/images/s3.webp"
     },
     {
       image: "/images/s4.webp"
     },
     {
       image: "/images/s5.webp"
     },
     {
       image: "/images/s6.webp"
     },
   ];

   export default function Home() {
     const [currentPage, setCurrentPage] = useState(1);
     const itemsPerPage = 12;

     return (
       <main>
         <Slider slides={slides} />
         <ProductList
           products={productsData}
           currentPage={currentPage}
           itemsPerPage={itemsPerPage}
           onPageChange={setCurrentPage}
         />
         <EventShop events={eventsData} />
       </main>
     );
   }