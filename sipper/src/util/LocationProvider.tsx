import type { LatLng } from "leaflet";
import { createContext, useState } from "react";

type LocationContextType = {
    requestedLocation: boolean;
    clientLocation: LatLng | null;
    setClientLocation: (loc: LatLng) => void;
    setRequestedLocation: (requested: boolean) => void;
};

export const LocationContext = createContext<LocationContextType>({
    requestedLocation: false,
    clientLocation: null,
    setClientLocation: (loc: LatLng) => {},
    setRequestedLocation: (requested: boolean) => {},
});

const LocationProvider = ({ children }: { children: React.ReactNode }) => {
    const [requestedLocation, setRequestedLocation] = useState<boolean>(false);
    const [clientLocation, setClientLocation] = useState<LatLng | null>(null);

    return (
        <LocationContext.Provider
            value={{
                requestedLocation,
                clientLocation,
                setClientLocation,
                setRequestedLocation,
            }}
        >
            {children}
        </LocationContext.Provider>
    );
};

export default LocationProvider;
