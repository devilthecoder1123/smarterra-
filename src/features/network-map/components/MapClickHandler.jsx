import { useMapEvents } from 'react-leaflet';

export function MapClickHandler({ onMapClick }) {
  useMapEvents({
    click: (event) => onMapClick(event.latlng),
  });
  return null;
}
