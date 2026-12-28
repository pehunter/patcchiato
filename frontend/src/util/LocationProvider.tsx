import type { LatLng } from "leaflet";
import { createContext, useCallback, useState } from "react";

type LocationContextType = {
    requestedLocation: boolean;
    clientLocation: LatLng | null;
    locationFailed: boolean;
    setClientLocation: (loc: LatLng | null) => void;
    setRequestedLocation: (requested: boolean) => void;
    locationFailedTrigger: () => void;
};

export const LocationContext = createContext<LocationContextType>({
    requestedLocation: false,
    clientLocation: null,
    setClientLocation: (_loc: LatLng | null) => {},
    setRequestedLocation: (_requested: boolean) => {},
    locationFailedTrigger: () => {},
    locationFailed: false,
});

const LocationProvider = ({ children }: { children: React.ReactNode }) => {
    const [requestedLocation, setRequestedLocation] = useState<boolean>(false);
    const [clientLocation, setClientLocation] = useState<LatLng | null>(null);
    const [locationFailed, setLocationFailed] = useState<boolean>(false);

    const locationFailedTrigger = useCallback(() => {
        setLocationFailed(true);
        setTimeout(() => setLocationFailed(false), 1000);
    }, []);

    return (
        <LocationContext.Provider
            value={{
                requestedLocation,
                clientLocation,
                locationFailed,
                setClientLocation,
                setRequestedLocation,
                locationFailedTrigger,
            }}
        >
            {children}
        </LocationContext.Provider>
    );
};

export default LocationProvider;
