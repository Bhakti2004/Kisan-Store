// Returns distance in kilometers using the Haversine formula.
// Coordinates format: [latitude, longitude]
const calculateDistance = ([fromLat, fromLng], [toLat, toLng] = [0, 0]) => {
  const toRadians = (degrees) => degrees * (Math.PI / 180);
  const earthRadius = 6371; // km

  const dLat = toRadians(toLat - fromLat);
  const dLng = toRadians(toLng - fromLng);

  const a =
    Math.sin(dLat / 2) * Math.sin(dLat / 2) +
    Math.cos(toRadians(fromLat)) *
      Math.cos(toRadians(toLat)) *
      Math.sin(dLng / 2) *
      Math.sin(dLng / 2);

  const c = 2 * Math.atan2(Math.sqrt(a), Math.sqrt(1 - a));
  return earthRadius * c;
};


module.exports = {calculateDistance};