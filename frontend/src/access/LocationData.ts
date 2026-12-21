import { retrieveReview, type ReviewData } from "./ReviewData";

import env from "../util/Injected";
//Location data JSON payload
export type LocationData = {
    id: string;
    name: string;
    lat: number;
    long: number;
    address: string;
};

//Acceptable query parameters for searching locations
export type QueryParameters = {
    name?: string;
    latitude?: number;
    longitude?: number;
};
//Location typeguard
function isLocation(data: unknown): data is LocationData {
    return typeof data == "object" && data !== null && "id" in data;
}

//Retrieve information about a location from its id
export async function retrieveLocationData(
    location_id: number,
): Promise<LocationData | null> {
    const url = new URL(env.api_url + `/location/${location_id}`);
    return await fetch(url)
        .then((value) => value.json())
        .then((locationObj) => {
            if (isLocation(locationObj)) {
                return locationObj;
            } else {
                return null;
            }
        })
        .catch((_) => null);
}

//Retrieve all review IDs associated with this location
async function retrieveReviewIDsForLocation(
    location_id: string,
): Promise<string[]> {
    const url = new URL(env.api_url + `/location/${location_id}/reviews`);
    return await fetch(url)
        .then((value) => value.json())
        .then((reviews) => {
            if (typeof reviews === "object" && reviews !== null) {
                return reviews;
            }
            return [];
        })
        .catch((_) => []);
}

//Retrieve all review data for reviews associated with this location
export async function retrieveReviewsForLocation(
    location_id: string,
): Promise<ReviewData[]> {
    let ids = await retrieveReviewIDsForLocation(location_id);
    let reviews = ids
        .map(async (review_id) => await retrieveReview(review_id))
        .filter(async (value) => (await value) !== null);
    let rereviews = await Promise.all(reviews);
    return rereviews as ReviewData[];
}

//Query locations from given query params
export async function searchLocations(
    params: QueryParameters,
): Promise<LocationData[]> {
    //Reject if invalid long/lat AND name
    if (
        (params.name === undefined || params.name.length <= 3) &&
        (params.latitude === undefined || params.longitude === undefined)
    ) {
        return [];
    }

    //Construct URL with query parameters
    const url = new URL(env.api_url + "/location");

    //Stringify any non-string values
    const convParams = Object.fromEntries(
        Object.entries(params).map((kv, _, __) => [
            kv[0],
            kv[1].toLocaleString(),
        ]),
    );

    url.search = new URLSearchParams(convParams).toString();

    //Fetch locations
    const locations = await fetch(url);
    const data = await locations.json();
    return await data;
}

//Add a new location to server, returning the new object if successful
export async function addLocation(
    location: LocationData,
    token: string
): Promise<LocationData | null> {
    //Construct URL
    const url = new URL(env.api_url + "/location");

    //Stringify new location body and send it over, or return null if it fails.
    return fetch(url, {
        method: "POST",
        headers: {
            "Content-Type": "application/json",
            "Authorization": `Bearer ${token}`
        },
        body: JSON.stringify(location),
    })
        .then((response) => response.json())
        .catch((reason) => {
            console.log(reason);
            return null;
        });
}
