// ██████╗ ███████╗ ██████╗              ██████╗  ██████╗ ██████╗  ██████╗                        
// ██╔══██╗██╔════╝██╔════╝              ╚════██╗██╔═████╗╚════██╗██╔════╝                        
// ██║  ██║█████╗  ██║         █████╗     █████╔╝██║██╔██║ █████╔╝███████╗                        
// ██║  ██║██╔══╝  ██║         ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗                       
// ██████╔╝███████╗╚██████╗              ███████╗╚██████╔╝███████╗╚██████╔╝                       
// ╚═════╝ ╚══════╝ ╚═════╝              ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝                        
                                                                                               
//  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
// ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
// ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
// ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
// ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
//  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝



// FileName: Coords_ES6.js
// File Variant: ES6
// File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Dec-2026/Coords_ES6.js
// License: MIT
// Copyright (c) 2026 Nicholas Franciosi
// Project URL: https://github.com/CCRI-Cyberknights/CCMCC



/** @typedef {[latitude: number, longitude: number]} Coordinate */

const EARTH_RADIUS_METERS = 6_371_008.8;

/**
 * Validate a coordinate in [latitude, longitude] decimal degrees.
 * @param {Coordinate} point Coordinate pair to validate.
 * @returns {Coordinate} The validated coordinate pair.
 * @throws {TypeError} If point is not a two-item array of numbers.
 * @throws {RangeError} If latitude or longitude is outside its valid range.
 */
function validateCoords(point) {
	if (!Array.isArray(point) || point.length !== 2) {
		throw new TypeError("Each coordinate must be a two-item array: [latitude, longitude]");
	}
	if (point.some((value) => typeof value !== "number")) {
		throw new TypeError("Latitude and longitude must be numbers");
	}

	const [latitude, longitude] = point;
	if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) {
		throw new RangeError("Latitude must be between -90 and 90 degrees");
	}
	if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) {
		throw new RangeError("Longitude must be between -180 and 180 degrees");
	}
	return point;
}

/**
 * Calculate the great-circle distance between two latitude/longitude points.
 * Coordinates use [latitude, longitude] in decimal degrees.
 * @param {Coordinate} point_a First coordinate.
 * @param {Coordinate} point_b Second coordinate.
 * @returns {number} Haversine distance between the points in meters.
 * @throws {TypeError} If either point is not a two-item array of numbers.
 * @throws {RangeError} If either coordinate is outside its valid range.
 */
function getDistanceBetweenCoords(point_a, point_b) {
	validateCoords(point_a);
	validateCoords(point_b);

	const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180);
	const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);
	const latitude_delta = latitude_b - latitude_a;
	const longitude_delta = longitude_b - longitude_a;

	let haversine = (
		Math.sin(latitude_delta / 2) ** 2
		+ Math.cos(latitude_a)
		* Math.cos(latitude_b)
		* Math.sin(longitude_delta / 2) ** 2
	);

	// Clamp for floating-point rounding near antipodal points.
	haversine = Math.min(1, Math.max(0, haversine));
	const central_angle = 2 * Math.atan2(Math.sqrt(haversine), Math.sqrt(1 - haversine));
	return EARTH_RADIUS_METERS * central_angle;
}

/**
 * Calculate route length by summing distances between consecutive coordinates.
 * The route does not include a closing segment back to the first point.
 * @param {Coordinate[]} coords Coordinate pairs forming the route.
 * @returns {number} Total route length in meters; 0 for fewer than two points.
 * @throws {TypeError} If coords is not an array or any point is malformed.
 * @throws {RangeError} If any coordinate is outside its valid range.
 */
function getLengthOfCoordChain(coords) {
	if (!Array.isArray(coords)) {
		throw new TypeError("Coordinate chain must be an array of [latitude, longitude] points");
	}
	coords.forEach(validateCoords);

	let total_distance = 0;
	for (let index = 0; index < coords.length - 1; index += 1) {
		total_distance += getDistanceBetweenCoords(coords[index], coords[index + 1]);
	}
	return total_distance;
}

/**
 * Calculate the initial bearing from one coordinate to another.
 * @param {Coordinate} point_a Starting coordinate.
 * @param {Coordinate} point_b Destination coordinate.
 * @returns {number} Initial bearing clockwise from north, in [0, 360) degrees.
 * @throws {TypeError} If either point is not a two-item array of numbers.
 * @throws {RangeError} If either coordinate is outside its valid range.
 * @throws {Error} If the points are identical or antipodal.
 */
function getBearingBetweenCoords(point_a, point_b) {
	validateCoords(point_a);
	validateCoords(point_b);
	const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180);
	const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);
	const longitude_delta = longitude_b - longitude_a;

	const y = Math.sin(longitude_delta) * Math.cos(latitude_b);
	const x = (
		Math.cos(latitude_a) * Math.sin(latitude_b)
		- Math.sin(latitude_a) * Math.cos(latitude_b) * Math.cos(longitude_delta)
	);
	if (x === 0 && y === 0) {
		throw new RangeError("Bearing is undefined for identical or antipodal points");
	}
	return (Math.atan2(y, x) * 180 / Math.PI + 360) % 360;
}

/**
 * Find the coordinate reached by traveling along a great circle.
 * @param {Coordinate} point Starting coordinate.
 * @param {number} bearing_degrees Direction clockwise from north, in degrees.
 * @param {number} distance_meters Travel distance in meters; must be non-negative.
 * @returns {Coordinate} Destination [latitude, longitude] in decimal degrees.
 * @throws {TypeError} If point is invalid or bearing/distance is not numeric.
 * @throws {RangeError} If point is out of range or bearing/distance is not finite or distance is negative.
 */
function getDestinationPoint(point, bearing_degrees, distance_meters) {
	validateCoords(point);
	if (typeof bearing_degrees !== "number") {
		throw new TypeError("Bearing must be a number");
	}
	if (!Number.isFinite(bearing_degrees)) {
		throw new RangeError("Bearing must be finite");
	}
	if (typeof distance_meters !== "number") {
		throw new TypeError("Distance must be a number");
	}
	if (!Number.isFinite(distance_meters)) {
		throw new RangeError("Distance must be finite");
	}
	if (distance_meters < 0) {
		throw new RangeError("Distance must be non-negative");
	}

	const [latitude_a, longitude_a] = point.map((degree) => degree * Math.PI / 180);
	const bearing = (bearing_degrees % 360) * Math.PI / 180;
	const angular_distance = distance_meters / EARTH_RADIUS_METERS;
	const latitude_b = Math.asin(
		Math.sin(latitude_a) * Math.cos(angular_distance)
		+ Math.cos(latitude_a) * Math.sin(angular_distance) * Math.cos(bearing)
	);
	const longitude_b = longitude_a + Math.atan2(
		Math.sin(bearing) * Math.sin(angular_distance) * Math.cos(latitude_a),
		Math.cos(angular_distance) - Math.sin(latitude_a) * Math.sin(latitude_b)
	);

	const latitude = latitude_b * 180 / Math.PI;
	const longitude = ((longitude_b * 180 / Math.PI + 540) % 360) - 180;
	return [latitude, longitude];
}

/**
 * Calculate the geographic midpoint of two coordinates.
 * @param {Coordinate} point_a First coordinate.
 * @param {Coordinate} point_b Second coordinate.
 * @returns {Coordinate} Midpoint [latitude, longitude] in decimal degrees.
 * @throws {TypeError} If either point is not a two-item array of numbers.
 * @throws {RangeError} If either coordinate is outside its valid range or the midpoint is ambiguous.
 */
function getMidpointBetweenCoords(point_a, point_b) {
	validateCoords(point_a);
	validateCoords(point_b);
	const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180);
	const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);

	const delta_longitude = longitude_b - longitude_a;
	const b_x = Math.cos(latitude_b) * Math.cos(delta_longitude);
	const b_y = Math.cos(latitude_b) * Math.sin(delta_longitude);
	const x = Math.cos(latitude_a) + b_x;
	const y = b_y;
	const z = Math.sin(latitude_a) + Math.sin(latitude_b);

	if (Math.sqrt(x ** 2 + y ** 2 + z ** 2) < 1e-12) {
		throw new RangeError("Midpoint is undefined for antipodal points");
	}

	const latitude = Math.atan2(z, Math.sqrt(x ** 2 + y ** 2)) * 180 / Math.PI;
	const longitude = ((longitude_a + Math.atan2(y, x)) * 180 / Math.PI + 540) % 360 - 180;
	return [latitude, longitude];
}

// Named ES module exports.
export {
	EARTH_RADIUS_METERS,
	validateCoords,
	getDistanceBetweenCoords,
	getLengthOfCoordChain,
	getBearingBetweenCoords,
	getDestinationPoint,
	getMidpointBetweenCoords,
};

//   ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
//   ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
//   ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
import { pathToFileURL } from 'node:url';
if (process.argv[1] && import.meta.url === pathToFileURL(process.argv[1]).href) {
    //   Units Tests only Execute when file is run directly: node {filename}.js
    const point_a = [0, 0];
    const point_b = [0, 1];
    const point_c = [1, 1];
    console.log("validateCoords(point_a):", validateCoords(point_a));
    console.log("getDistanceBetweenCoords(point_a, point_b):", getDistanceBetweenCoords(point_a, point_b));
    console.log("getLengthOfCoordChain([point_a, point_b, point_c]):", getLengthOfCoordChain([point_a, point_b, point_c]));
    console.log("getBearingBetweenCoords(point_a, point_b):", getBearingBetweenCoords(point_a, point_b));
    console.log("getDestinationPoint(point_a, 90, 1000):", getDestinationPoint(point_a, 90, 1000));
    console.log("getMidpointBetweenCoords(point_a, point_b):", getMidpointBetweenCoords(point_a, point_b));
}