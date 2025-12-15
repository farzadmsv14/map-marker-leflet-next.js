"use client";

import { useEffect, useState } from "react";
import dynamic from "next/dynamic";
import { getCars } from "../services/carService";

const LeafletMap = dynamic(() => import("./LeafletMap.client"), { ssr: false });

export default function MapMarkerClient() {
  const [cars, setCars] = useState([]);
  const [isClosed, setIsClosed] = useState(false);

  useEffect(() => {
    loadCars();
    const interval = setInterval(loadCars, 5000);
    return () => clearInterval(interval);
  }, []);

  const loadCars = async () => {
    const list = await getCars();
    setCars(list);
  };

  return (
    <div dir="rtl" className="relative w-full h-screen">
      <LeafletMap cars={cars} />

      {cars.length > 0 && (
        <div
          className={`
            fixed top-0 right-0 h-full w-75 p-4 overflow-y-auto
            backdrop-blur-md bg-white/10 shadow-lg z-9999
            transition-transform duration-300
            ${isClosed ? "translate-x-full" : ""}
          `}
        >
          {cars.map((car) => (
            <div key={car.id} className="mb-6">
              <h5 className="font-bold mb-3">{car.name}</h5>

              <div className="flex items-center justify-between mb-2">
                <span className="font-bold">پلاک:</span>

                <div className="flex border border-black rounded overflow-hidden w-45 h-11.25 bg-white ltr">
                  <div className="w-8.75 bg-blue-500 border-r-2 border-black flex flex-col justify-center items-center text-white text-xs">
                    IR
                    <span className="text-[10px]">ایران</span>
                  </div>
                  <div className="flex-1 flex items-center justify-center text-black text-lg">{car.plate}</div>
                </div>
              </div>

              <p>
                <strong>توضیحات:</strong> {car.description}
              </p>
              <hr />
            </div>
          ))}
        </div>
      )}

      {/* TOGGLE */}
      <button
        onClick={() => setIsClosed((p) => !p)}
        className={`
          fixed top-1/2 -translate-y-1/2
          ${isClosed ? "right-0" : "right-62.5"}
          bg-white/10 z-10000
          transition-all duration-300
        `}
      >
        <span
          className={`
            text-[35px] text-gray-600 inline-block
            transition-transform duration-300
            ${isClosed ? "rotate-180" : ""}
          `}
        >
          ❮
        </span>
      </button>
    </div>
  );
}
