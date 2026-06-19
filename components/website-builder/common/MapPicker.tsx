"use client";
import "leaflet/dist/leaflet.css";
import { MapContainer, TileLayer, useMapEvents, Marker } from "react-leaflet";
import { useState } from "react";
type Props = {
  onLocationSelect: (iframe: string) => void;
};
function LocationMarker({
  onLocationSelect,
}: {
  onLocationSelect: (iframe: string) => void;
}) {
  const [position, setPosition] = useState<[number, number] | null>(null);
  useMapEvents({
    click(e) {
      const lat = e.latlng.lat;
      const lng = e.latlng.lng;
      setPosition([lat, lng]);
      const iframe = `<iframe
        src="https://maps.google.com/maps?q=${lat},${lng}&z=15&output=embed"
        width="100%"
        height="450"
        style="border:0;"
        loading="lazy">
      </iframe>`;
      console.log('MapPicker generated iframe:', iframe);
      onLocationSelect(iframe);
    },
  });
  return position ? <Marker position={position} /> : null;
}
export default function MapPicker({ onLocationSelect }: Props) {
  return (
    <MapContainer
      center={[27.7172, 85.324]}
      zoom={13}
      style={{ height: "400px", width: "100%" }}
    >
      <TileLayer
        attribution="OpenStreetMap"
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      />
      <LocationMarker onLocationSelect={onLocationSelect} />
    </MapContainer>
  );
}