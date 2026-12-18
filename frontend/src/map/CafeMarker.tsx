import { type LeafletEventHandlerFnMap } from "leaflet";
import { useContext } from "react";
import { Marker, Tooltip } from "react-leaflet";
import { ModeContext } from "../util/ModeProvider";
import type { LocationData } from "../access/LocationData";
import { DataContext } from "../util/DataProvider";

type CafeInfo = {
  location: LocationData;
};

//Display marker for location
function LocationMarker({ location }: CafeInfo) {
  const { setMode } = useContext(ModeContext);
  const { setLocation} = useContext(DataContext);

  //Update active location and enter review mode
  const markerEvents: LeafletEventHandlerFnMap = {
    click: (_) => {
      setLocation(location);
      setMode("review");
    },
  };

  //Show marker with tooltip displaying name
  return (
      <Marker
          position={[location.lat, location.long]}
          eventHandlers={markerEvents}
      >
          <Tooltip direction="auto">{location.name}</Tooltip>
      </Marker>
  );
}

export default LocationMarker;
