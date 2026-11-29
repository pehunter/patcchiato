import "leaflet/dist/leaflet.css";
import { useContext } from "react";
import {
    MapContainer,
    TileLayer,
} from "react-leaflet";
// import "./dark-leaflet.css";
import LocationMarker from "./CafeMarker";
import { DataContext } from "../util/DataProvider";
import LocationAssist from "./LocationAssist";



//Map display for location markers
function LocationMap() {
    //Current retrieved locations
    const { locations } = useContext(DataContext);

    return (
        <MapContainer
            style={{ height: "100%", width: "100%" }}
            center={[40.7128, -74.006]}
            zoom={13}
            zoomControl={false}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations &&
                locations.map((location) => (
                    <LocationMarker location={location} />
                ))}
            <LocationAssist />
        </MapContainer>
    );
}

export default LocationMap;
