import { useContext, useEffect, useRef, useState } from "react";
import type { LocationData } from "../access/LocationData";
import { DataContext } from "../util/DataProvider";
import { LocationContext } from "../util/LocationProvider";
import { useMap, useMapEvents } from "react-leaflet";
import { ModeContext } from "../util/ModeProvider";

//Centers the map display onto the new active location if it is changed
//Also handles locating client when requested
function LocationAssist() {
    const { setMode } = useContext(ModeContext);
    const [lastLocation, setLastLocation] = useState<LocationData | null>(null);
    const { activeLocation, searchLocations } = useContext(DataContext);
    const {
        requestedLocation,
        clientLocation,
        setRequestedLocation,
        setClientLocation,
        locationFailedTrigger,
    } = useContext(LocationContext);
    const issuedLocation = useRef<boolean>(false);
    const map = useMap();

    useMapEvents({
        click: (_) => {
            setMode("map");
        },
        locationfound: (event) => {
            //Update client location
            setClientLocation(event.latlng);
            setRequestedLocation(false);

            //Search that location
            searchLocations({
                latitude: event.latlng.lat,
                longitude: event.latlng.lng,
            });
        },
        locationerror: (_) => {
            locationFailedTrigger();
            setRequestedLocation(false);
        },
    });

    //Handle location request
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

    //Handle map panning on new location
    useEffect(() => {
        if (clientLocation) {
            map.panTo(clientLocation);
            setClientLocation(null);
        } else if (activeLocation && lastLocation !== activeLocation) {
            //Pan to location
            map.panTo([activeLocation.lat, activeLocation.long]);

            //Update last location so double-panning is prevented
            setLastLocation(activeLocation);
        }
    }, [
        map,
        activeLocation,
        lastLocation,
        setLastLocation,
        clientLocation,
        setClientLocation,
    ]);

    return <></>;
}

export default LocationAssist;
