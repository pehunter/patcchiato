import "leaflet/dist/leaflet.css";
import { useEffect } from "react";
import { MapContainer, Marker, Popup, TileLayer } from "react-leaflet";
import "./dark-leaflet.css";
import CafeMarker from "./CafeMarker";
function LocationMap() {
  return (
    <MapContainer
      style={{ height: "100vh", width: "100%" }}
      center={[51.505, -0.09]}
      zoom={13}
      scrollWheelZoom={false}
    >
      {/* <TileLayer
        attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
        url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
      /> */}
      <CafeMarker name="Tamp" location={[51.505, -0.09]} />
    </MapContainer>
  );
}

export default LocationMap;
