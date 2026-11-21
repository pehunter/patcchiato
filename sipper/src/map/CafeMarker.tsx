import type { LeafletEventHandlerFnMap } from "leaflet";
import { useContext } from "react";
import { Marker, Popup, Tooltip } from "react-leaflet";
import { ModeContext } from "../util/ModeProvider";

type CafeInfo = {
  name: string;
  location: [number, number];
};

function CafeMarker({ name, location }: CafeInfo) {
  const { setMode } = useContext(ModeContext);
  const markerEvents: LeafletEventHandlerFnMap = {
    click: (e) => {
      console.log("uhh");
      setMode("review");
    },
  };
  return (
    <Marker position={location}>
      <Tooltip direction="auto" eventHandlers={markerEvents}>
        {name}
      </Tooltip>
    </Marker>
  );
}

export default CafeMarker;
