import "leaflet/dist/leaflet.css";
import { useContext, useEffect, useState } from "react";
import { MapContainer, Marker, Popup, TileLayer, useMap } from "react-leaflet";
// import "./dark-leaflet.css";
import LocationMarker from "./CafeMarker";
import { DataContext } from "../util/DataProvider";
import { type LocationData } from "../access/LocationData";


//Centers the map display onto the new active location if it is changed
function CenterLocation() {
  const [lastLocation, setLastLocation] = useState<LocationData | null>(null);
  const {activeLocation} = useContext(DataContext);
  const map = useMap();
  
  useEffect(() => {
    if(activeLocation && lastLocation !== activeLocation) {
      //Offset marker center so it centers at 70% width
      const viewBounds = map.getBounds();
      const longOffset = (viewBounds.getEast() - viewBounds.getWest())*0.15;

      //Pan to location
      map.panTo([activeLocation.lat, activeLocation.long + longOffset])
      
      //Update last location so double-panning is prevented
      setLastLocation(activeLocation);
    }
  }, [activeLocation, lastLocation, setLastLocation])
  
  return <></>
}

//Map display for location markers
function LocationMap() {
  //Current retrieved locations
  const {locations} = useContext(DataContext);
  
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
