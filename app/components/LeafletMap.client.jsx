"use client";

import { MapContainer, TileLayer, Marker, Popup } from "react-leaflet";
import L from "leaflet";
import "leaflet/dist/leaflet.css";

const customIcon = new L.Icon({
  iconUrl: "./map7.png",
  iconSize: [50, 35],
  iconAnchor: [25, 50],
  popupAnchor: [0, -50],
});

export default function LeafletMap({ cars }) {
  return (
    <MapContainer center={[32.0279, 55.688]} zoom={6} className="w-full h-full">
      <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" maxZoom={18} />

      {cars.map((car) => (
        <Marker key={car.id} position={[car.lat, car.lng]} icon={customIcon}>
          <Popup>
            <div className="w-50 h-47.5 rounded-2xl bg-linear-to-br from-white to-gray-100 shadow-xl flex flex-col justify-center items-center gap-3">
              <div className="text-sm text-gray-500">{car.name}</div>
              <div className="text-xl font-bold bg-gray-200 px-4 py-2 rounded-lg">{car.plate}</div>
            </div>
          </Popup>
        </Marker>
      ))}
    </MapContainer>
  );
}
