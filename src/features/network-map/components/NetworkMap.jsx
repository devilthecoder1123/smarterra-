import { MapContainer, TileLayer } from 'react-leaflet';

import { SEED_MAP_CENTER } from '@/shared/data/seedNetwork';
import { NetworkLayers } from '@/features/network-map/components/NetworkLayers';
import { MapClickHandler } from '@/features/network-map/components/MapClickHandler';
import { MapLegend } from '@/features/network-map/components/MapLegend';

export function NetworkMap({
  network,
  selectedElementId,
  connectStartId,
  diffByElement = {},
  showProposed = false,
  onMapClick = () => {},
  onNodeClick = () => {},
  onPipeClick = () => {},
}) {
  return (
    <div className="relative h-full w-full">
      <MapContainer
        center={[SEED_MAP_CENTER.lat, SEED_MAP_CENTER.lng]}
        zoom={SEED_MAP_CENTER.zoom}
        scrollWheelZoom
        style={{ height: '100%', width: '100%' }}
      >
        <TileLayer
          attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
          url="https://tile.openstreetmap.org/{z}/{x}/{y}.png"
        />
        <MapClickHandler onMapClick={onMapClick} />
        <NetworkLayers
          network={network}
          selectedElementId={selectedElementId}
          connectStartId={connectStartId}
          diffByElement={diffByElement}
          onNodeClick={onNodeClick}
          onPipeClick={onPipeClick}
        />
      </MapContainer>
      <MapLegend showProposed={showProposed} />
    </div>
  );
}
