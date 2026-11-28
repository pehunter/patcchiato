import { CollectionsBookmarkOutlined } from "@mui/icons-material";
import { LatLng } from "leaflet";

export function kanayaText(rawString: string) {
    return rawString
        .split(" ")
        .map((str: string) => {
            if (str === "with") {
                return str;
            }
            return str.charAt(0).toUpperCase() + str.slice(1);
        })
        .join(" ");
}

type AddressResult = {
    latlng: LatLng
    address: string
}

export async function getAddressLatLong(address: string): Promise<AddressResult | null> {
    const url = new URL("https://nominatim.openstreetmap.org/search");
    url.search = new URLSearchParams({
        "format": "json",
        "limit": "1",
        "q": address
    }).toString();
    
    const req = await fetch(url);    
    const body = await req.json();
    
    if (body && body.length <= 0) {
        return null
    }
    
    const entry = body[0];
    
    //IF request was successful
    if ("lat" in entry && "lon" in entry && "display_name" in entry) {
        return {
            latlng: new LatLng(parseFloat(entry["lat"]), parseFloat(entry["lon"])),
            address: entry["display_name"]
        }

    }
    return null;
}