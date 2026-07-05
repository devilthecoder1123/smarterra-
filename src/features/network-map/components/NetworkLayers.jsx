import { CircleMarker, Polyline, Tooltip } from 'react-leaflet';
import L from 'leaflet';

import { getNodes, getPipes } from '@/domain/network/network';
import { ELEMENT_LABEL } from '@/shared/constants/elementTypes';
import { nodeStyle, pipeStyle, toLatLng, lineToLatLngs } from '@/features/network-map/mapStyle';

export function NetworkLayers({
  network,
  selectedElementId,
  connectStartId,
  diffByElement,
  onNodeClick,
  onPipeClick,
}) {
  return (
    <>
      {getPipes(network).map((pipe) => (
        <Polyline
          key={pipe.id}
          positions={lineToLatLngs(pipe.coordinates)}
          pathOptions={pipeStyle(pipe, {
            selected: pipe.id === selectedElementId,
            diffKind: diffByElement[pipe.id],
          })}
          eventHandlers={{
            click: (event) => {
              L.DomEvent.stopPropagation(event);
              onPipeClick(pipe.id, event.latlng);
            },
          }}
        >
          <Tooltip>
            {ELEMENT_LABEL[pipe.type]} {pipe.id} · Ø{pipe.diameter}mm · {pipe.status}
          </Tooltip>
        </Polyline>
      ))}

      {getNodes(network).map((node) => {
        const style = nodeStyle(node, {
          selected: node.id === selectedElementId || node.id === connectStartId,
          diffKind: diffByElement[node.id],
        });
        return (
          <CircleMarker
            key={node.id}
            center={toLatLng(node.coordinates)}
            radius={style.radius}
            pathOptions={style.pathOptions}
            eventHandlers={{
              click: (event) => {
                L.DomEvent.stopPropagation(event);
                onNodeClick(node.id);
              },
            }}
          >
            <Tooltip>
              {ELEMENT_LABEL[node.type]} {node.id}
            </Tooltip>
          </CircleMarker>
        );
      })}
    </>
  );
}
