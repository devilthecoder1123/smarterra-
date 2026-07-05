import { featureCollectionToElements } from '@/domain/network/geojson';
import { fromElements } from '@/domain/network/network';

export const SEED_FEATURE_COLLECTION = Object.freeze({
  type: 'FeatureCollection',
  features: [
    {
      type: 'Feature',
      properties: { id: 'R1', type: 'reservoir', head: 250 },
      geometry: { type: 'Point', coordinates: [77.593, 12.97] },
    },
    {
      type: 'Feature',
      properties: { id: 'J1', type: 'junction', elevation: 210, demand: 5 },
      geometry: { type: 'Point', coordinates: [77.5946, 12.9716] },
    },
    {
      type: 'Feature',
      properties: { id: 'J2', type: 'junction', elevation: 208, demand: 8 },
      geometry: { type: 'Point', coordinates: [77.5966, 12.9726] },
    },
    {
      type: 'Feature',
      properties: { id: 'J3', type: 'junction', elevation: 205, demand: 3 },
      geometry: { type: 'Point', coordinates: [77.5986, 12.9736] },
    },
    {
      type: 'Feature',
      properties: {
        id: 'V1',
        type: 'valve',
        valveType: 'PRV',
        diameter: 250,
        setting: 40,
        status: 'active',
      },
      geometry: { type: 'Point', coordinates: [77.5976, 12.9731] },
    },
    {
      type: 'Feature',
      properties: {
        id: 'P1',
        type: 'pipe',
        start: 'R1',
        end: 'J1',
        length: 500,
        diameter: 300,
        roughness: 130,
        status: 'open',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [77.593, 12.97],
          [77.5946, 12.9716],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'P2',
        type: 'pipe',
        start: 'J1',
        end: 'J2',
        length: 350,
        diameter: 250,
        roughness: 130,
        status: 'open',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [77.5946, 12.9716],
          [77.5966, 12.9726],
        ],
      },
    },
    {
      type: 'Feature',
      properties: {
        id: 'P3',
        type: 'pipe',
        start: 'J2',
        end: 'J3',
        length: 300,
        diameter: 250,
        roughness: 130,
        status: 'open',
      },
      geometry: {
        type: 'LineString',
        coordinates: [
          [77.5966, 12.9726],
          [77.5986, 12.9736],
        ],
      },
    },
  ],
});

export const createSeedNetwork = () =>
  fromElements(featureCollectionToElements(SEED_FEATURE_COLLECTION));

export const SEED_MAP_CENTER = Object.freeze({ lat: 12.9723, lng: 77.5966, zoom: 15 });
