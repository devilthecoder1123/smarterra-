const EARTH_RADIUS_M = 6_371_000;
const toRad = (deg) => (deg * Math.PI) / 180;

export const haversineMeters = ([lng1, lat1], [lng2, lat2]) => {
  const dLat = toRad(lat2 - lat1);
  const dLng = toRad(lng2 - lng1);
  const a =
    Math.sin(dLat / 2) ** 2 +
    Math.cos(toRad(lat1)) * Math.cos(toRad(lat2)) * Math.sin(dLng / 2) ** 2;
  return 2 * EARTH_RADIUS_M * Math.asin(Math.min(1, Math.sqrt(a)));
};

export const polylineLengthMeters = (coordinates) => {
  let total = 0;
  for (let i = 1; i < coordinates.length; i += 1) {
    total += haversineMeters(coordinates[i - 1], coordinates[i]);
  }
  return total;
};

export const projectPointOnSegment = (p, a, b) => {
  const mPerDegLat = 111_320;
  const mPerDegLng = 111_320 * Math.cos(toRad(a[1]));

  const toXY = ([lng, lat]) => [(lng - a[0]) * mPerDegLng, (lat - a[1]) * mPerDegLat];
  const [px, py] = toXY(p);
  const [bx, by] = toXY(b);

  const segLenSq = bx * bx + by * by;
  const t = segLenSq === 0 ? 0 : Math.max(0, Math.min(1, (px * bx + py * by) / segLenSq));

  const closest = [a[0] + t * (b[0] - a[0]), a[1] + t * (b[1] - a[1])];
  return { point: closest, t, distance: haversineMeters(p, closest) };
};

export const nearestPointOnPolyline = (p, coordinates) => {
  let best = null;
  for (let i = 1; i < coordinates.length; i += 1) {
    const projection = projectPointOnSegment(p, coordinates[i - 1], coordinates[i]);
    if (!best || projection.distance < best.distance) {
      best = { ...projection, segmentIndex: i - 1 };
    }
  }
  if (!best) {
    return { point: coordinates[0], segmentIndex: 0, distance: 0, fraction: 0 };
  }

  const lengthBefore = polylineLengthMeters(coordinates.slice(0, best.segmentIndex + 1));
  const segmentLength = haversineMeters(
    coordinates[best.segmentIndex],
    coordinates[best.segmentIndex + 1],
  );
  const totalLength = polylineLengthMeters(coordinates);
  const distanceAlong = lengthBefore + segmentLength * best.t;
  const fraction = totalLength === 0 ? 0 : distanceAlong / totalLength;

  return { point: best.point, segmentIndex: best.segmentIndex, distance: best.distance, fraction };
};

export const splitPipeGeometry = (pipe, splitPoint, segmentIndex, fraction) => {
  const coords = pipe.coordinates;
  const firstCoords = [...coords.slice(0, segmentIndex + 1), splitPoint];
  const secondCoords = [splitPoint, ...coords.slice(segmentIndex + 1)];
  return {
    firstCoords,
    secondCoords,
    firstLength: Number((pipe.length * fraction).toFixed(2)),
    secondLength: Number((pipe.length * (1 - fraction)).toFixed(2)),
  };
};
