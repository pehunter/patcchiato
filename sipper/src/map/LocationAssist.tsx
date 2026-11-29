import { Snackbar } from "@mui/material";
import { useContext, useEffect, useRef, useState } from "react";
import type { LocationData } from "../access/LocationData";
import { DataContext } from "../util/DataProvider";
import { LocationContext } from "../util/LocationProvider";
import { useMap, useMapEvents } from "react-leaflet";
import { ModeContext } from "../util/ModeProvider";

//Centers the map display onto the new active location if it is changed
//Also handles locating client when requested
function LocationAssist() {
    const {setMode} = useContext(ModeContext);
    const [errorSnack, setErrorSnack] = useState<boolean>(true);
    const [lastLocation, setLastLocation] = useState<LocationData | null>(null);
    const { activeLocation, searchLocations } = useContext(DataContext);
    const { requestedLocation, setRequestedLocation, setClientLocation } =
        useContext(LocationContext);
    const issuedLocation = useRef<boolean>(false);
    const map = useMap();

    useMapEvents({
        click: (event) => {
            setMode('map');
        },
        locationfound: (event) => {
            //Update client location
            console.log(event.latlng);
            setClientLocation(event.latlng);
            setRequestedLocation(false);
            
            //Search that location
            searchLocations({latitude: event.latlng.lat, longitude: event.latlng.lng});
        },
        locationerror: (event) => {
            setErrorSnack(true);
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
        if (activeLocation && lastLocation !== activeLocation) {
            //Offset marker center so it centers at 70% width
            // const viewBounds = map.getBounds();
            // const longOffset =
                // (viewBounds.getEast() - viewBounds.getWest()) * 0.15;

            //Pan to location
            map.panTo([activeLocation.lat, activeLocation.long]);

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
            anchorOrigin={{ vertical: "top", horizontal: "center" }}
        />
    );
}

export default LocationAssist;