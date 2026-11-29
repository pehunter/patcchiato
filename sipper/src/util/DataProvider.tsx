import { createContext, useCallback, useEffect, useState } from "react";
import type { ReviewData } from "../access/ReviewData";
import {
    retrieveReviewsForLocation,
    searchLocations,
    type LocationData,
    type QueryParameters,
} from "../access/LocationData";
import type { LatLng } from "leaflet";

type ReviewStateReturn = ReturnType<typeof useState<ReviewData[]>>;
type LocationStateReturn = ReturnType<typeof useState<LocationData[]>>;

type DataContextType = {
    reviews: ReviewStateReturn[0];
    locations: LocationStateReturn[0];
    activeLocation: LocationData | null;
    setLocation: (location: LocationData) => void;
    searchLocations: (query: QueryParameters) => void;
};

export const DataContext = createContext<DataContextType>({
    reviews: [],
    locations: [],
    activeLocation: null,
    setLocation: () => {},
    searchLocations: () => {},
});

const DataProvider = ({ children }: { children: React.ReactNode }) => {
    const [reviews, setReviews] = useState<ReviewData[]>([]);
    const [locations, setLocations] = useState<LocationData[]>([]);
    const [activeLocation, setActiveLocation] = useState<LocationData | null>(
        null,
    );
    
    const setNewLocations = useCallback((locs: LocationData[]) => {
        setLocations(locs);
        if (locs.length > 0) {
            onNewLocation(locs[0]);
        }
    }, [setActiveLocation, setLocations])
    
    const onNewLocation = async (location: LocationData) => {
        let revs = await retrieveReviewsForLocation(location.id);
        setReviews(revs);
        setActiveLocation(location);
    };

    const onSearch = async (query: QueryParameters) => {
        console.log("--searching--");
        console.log(JSON.stringify(query));
        let locs = await searchLocations(query);
        setNewLocations(locs);
    };
    
    return (
        <DataContext.Provider
            value={{
                reviews,
                locations,
                activeLocation,
                setLocation: onNewLocation,
                searchLocations: onSearch,
            }}
        >
            {children}
        </DataContext.Provider>
    );
};

export default DataProvider;
