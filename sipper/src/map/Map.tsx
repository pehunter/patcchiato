import "leaflet/dist/leaflet.css";
import { useContext, useEffect, useRef, useState } from "react";
import {
    MapContainer,
    Marker,
    Popup,
    TileLayer,
    useMap,
    useMapEvents,
} from "react-leaflet";
// import "./dark-leaflet.css";
import LocationMarker from "./CafeMarker";
import { DataContext } from "../util/DataProvider";
import { type LocationData } from "../access/LocationData";
import { Snackbar } from "@mui/material";
import { LocationContext } from "../util/LocationProvider";

//Centers the map display onto the new active location if it is changed
function CenterLocation() {
    const [errorSnack, setErrorSnack] = useState<boolean>(true);
    const [lastLocation, setLastLocation] = useState<LocationData | null>(null);
    const { activeLocation } = useContext(DataContext);
    const { requestedLocation, setRequestedLocation, setClientLocation } =
        useContext(LocationContext);
    const issuedLocation = useRef<boolean>(false);
    const map = useMap();

    useMapEvents({
        locationfound: (event) => {
            console.log(event.latlng);
            setClientLocation(event.latlng);
            setRequestedLocation(false);
        },
        locationerror: (event) => {
            setErrorSnack(true);
            setRequestedLocation(false);
        },
    });

    useEffect(() => {
        //Location requested and not issued yet
        if (requestedLocation && !issuedLocation.current) {
            map.locate();
            issuedLocation.current = true;
            //Location request finished
        } else if (!requestedLocation) {
            issuedLocation.current = false;
        }
    }, [map, requestedLocation, setRequestedLocation]);

    useEffect(() => {
        if (activeLocation && lastLocation !== activeLocation) {
            //Offset marker center so it centers at 70% width
            const viewBounds = map.getBounds();
            const longOffset =
                (viewBounds.getEast() - viewBounds.getWest()) * 0.15;

            //Pan to location
            map.panTo([activeLocation.lat, activeLocation.long + longOffset]);

            //Update last location so double-panning is prevented
            setLastLocation(activeLocation);
        }
    }, [map, activeLocation, lastLocation, setLastLocation]);

    return (
        <Snackbar
            open={errorSnack}
            autoHideDuration={5000}
            onClose={() => setErrorSnack(false)}
            message={"Location could not be retrieved."}
        />
    );
}

//Map display for location markers
function LocationMap() {
    //Current retrieved locations
    const { locations } = useContext(DataContext);

    return (
        <MapContainer
            style={{ height: "100vh", width: "100%" }}
            center={[40.7128, -74.006]}
            zoom={13}
        >
            <TileLayer
                attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />
            {locations &&
                locations.map((location) => (
                    <LocationMarker location={location} />
                ))}
            <CenterLocation />
        </MapContainer>
    );
}

export default LocationMap;
