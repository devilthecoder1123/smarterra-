import { isNodeType } from '@/shared/constants/elementTypes';

export const featureToElement = (feature) => ({
  ...feature.properties,
  coordinates: feature.geometry.coordinates,
});

export const elementToFeature = (element) => {
  const { coordinates, ...properties } = element;
  return {
    type: 'Feature',
    properties,
    geometry: {
      type: isNodeType(element.type) ? 'Point' : 'LineString',
      coordinates,
    },
  };
};

export const featureCollectionToElements = (collection) =>
  collection.features.map(featureToElement);

export const elementsToFeatureCollection = (elements) => ({
  type: 'FeatureCollection',
  features: elements.map(elementToFeature),
});
