import { createContext, useCallback, useState } from "react";
import type { ReviewData } from "../access/ReviewData";
import {
    retrieveReviewsForLocation,
    searchLocations,
    type LocationData,
    type QueryParameters,
} from "../access/LocationData";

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

    const setNewLocations = useCallback(
        (locs: LocationData[]) => {
            setLocations(locs);
        },
        [setLocations],
    );

    const onNewLocation = async (location: LocationData) => {
        let revs = await retrieveReviewsForLocation(location.id);
        setReviews(revs);
        setActiveLocation(location);

        //Show locations near active
        onSearch({ latitude: location.lat, longitude: location.long });
    };

    const onSearch = async (query: QueryParameters) => {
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
