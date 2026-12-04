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



// FileName: Coords_CJS.ts
// File Variant: CommonJS
// File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Dec-2026/Coords_CJS.ts
// License: MIT
// Copyright (c) 2026 Nicholas Franciosi
// Project URL: https://github.com/CCRI-Cyberknights/CCMCC



"use strict";

export type Coordinate = [latitude: number, longitude: number];

// Coordinate utilities for validating coordinates and calculating distances on Earth.
const EARTH_RADIUS_METERS = 6_371_008.8;

/**
 * Validate a coordinate in [latitude, longitude] decimal degrees.
 * @param {Coordinate} point Coordinate pair to validate.
 * @returns {Coordinate} The validated coordinate pair.
 * @throws {TypeError} If point is not a two-item array of numbers.
 * @throws {RangeError} If latitude or longitude is outside its valid range.
 */
function validateCoords(point: unknown): Coordinate {
	if (!Array.isArray(point) || point.length !== 2) {
		throw new TypeError("Each coordinate must be a two-item array: [latitude, longitude]");
	}
	const [latitude, longitude] = point; //  array destructuring technique for simple declaration of latitude and longitude variables.
	if (typeof latitude !== "number" || typeof longitude !== "number") {
		throw new TypeError("Latitude and longitude must be numbers");
	}
	if (!Number.isFinite(latitude) || latitude < -90 || latitude > 90) { // Validate that latitude is a finite number within the range -90 to 90 degrees.
		throw new RangeError("Latitude must be between -90 and 90 degrees");
	}
	if (!Number.isFinite(longitude) || longitude < -180 || longitude > 180) { // Validate that longitude is a finite number within the range -180 to 180 degrees.
		throw new RangeError("Longitude must be between -180 and 180 degrees");
	}
	return [latitude, longitude];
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
function getDistanceBetweenCoords(point_a: Coordinate, point_b: Coordinate): number {
    // validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    // The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
    validateCoords(point_a);
    validateCoords(point_b);

    // array destructuring and .map() method technique used here.
    // This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
    const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180);
    const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);
    
    const latitude_delta = latitude_b - latitude_a;
    const longitude_delta = longitude_b - longitude_a;

    // Implementation of the Haversine formula to calculate the great-circle distance.
    // First, calculate the differences in latitude and longitude between the two points in radians. (this is why we converted the coordinates to radians earlier)
    let haversine = (
        Math.sin(latitude_delta / 2) ** 2
        + Math.cos(latitude_a) * Math.cos(latitude_b) * Math.sin(longitude_delta / 2) ** 2
    );

    // Clamp for floating-point rounding near antipodal points.
    // this basically clamps the haversine value to the range [0, 1] to avoid potential floating-point errors near antipodal points.
    // (antipodal points are points on the exact opposite sides of the globe, where floating-point errors can be significant).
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
function getLengthOfCoordChain(coords: Coordinate[]): number {
    if (!Array.isArray(coords)) {
        throw new TypeError("Coordinate chain must be an array of [latitude, longitude] points");
    }

    // Validate each coordinate in the chain to ensure they are well-formed and within valid ranges.
    // This looping technique is common in JS for applying a function to each element of an array. (which is what .forEach() does)
    const validated_coords = coords.map(validateCoords);

    let total_distance = 0;
    for (let index = 0; index < validated_coords.length - 1; index += 1) {
        total_distance += getDistanceBetweenCoords(validated_coords[index], validated_coords[index + 1]);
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
function getBearingBetweenCoords(point_a: Coordinate, point_b: Coordinate): number {
    // validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    // The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
    validateCoords(point_a);
    validateCoords(point_b);

    // array destructuring and .map() method technique used here.
    // This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
    const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180);
    const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);
    
    // Compute the difference in longitude between the two points.
    const longitude_delta = longitude_b - longitude_a;

    // Compute the y component for the bearing calculation.
    // The y component represents the eastward displacement relative to the starting point.
    // in simpler terms, it measures how far east you need to go from the starting point to reach the destination.
    const y = Math.sin(longitude_delta) * Math.cos(latitude_b);

    // Calculate the initial bearing components for the great-circle path.
    // The x and y components are used to compute the azimuth angle from the starting point to the destination.
    const x = (
        Math.cos(latitude_a) * Math.sin(latitude_b)
        - Math.sin(latitude_a) * Math.cos(latitude_b) * Math.cos(longitude_delta)
    );

    // Check if the computed bearing is well-defined by ensuring x and y are not both zero.
    // this basically checks if the bearing is well-defined and not at an ambiguous location like the exact opposite side of the globe.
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
function getDestinationPoint(
	point: Coordinate,
	bearing_degrees: number,
	distance_meters: number,
): Coordinate {
    // validate the input coordinate right away to ensure they are well-formed and within valid ranges.
    // The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
    validateCoords(point);

    // Ensure the bearing and distance are numeric and within valid ranges before proceeding with calculations.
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

    //  array destructuring and .map() method technique used here.
    // This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
    const [latitude_a, longitude_a] = point.map((degree) => degree * Math.PI / 180);
    const bearing = (bearing_degrees % 360) * Math.PI / 180;
    const angular_distance = distance_meters / EARTH_RADIUS_METERS;

    // Implementation of the Spherical Law of Cosines and Haversine formula.
    // Calculate the destination latitude and longitude using the spherical law of cosines and haversine formula components.
    const latitude_b = Math.asin(
        Math.sin(latitude_a) * Math.cos(angular_distance)
        + Math.cos(latitude_a) * Math.sin(angular_distance) * Math.cos(bearing)
    );

    // Calculate the destination longitude using the initial longitude and the bearing-adjusted angular distance.
    const longitude_b = longitude_a + Math.atan2(
        Math.sin(bearing) * Math.sin(angular_distance) * Math.cos(latitude_a),
        Math.cos(angular_distance) - Math.sin(latitude_a) * Math.sin(latitude_b)
    );

    // Convert the destination latitude and longitude from radians back to degrees for the final output.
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
function getMidpointBetweenCoords(point_a: Coordinate, point_b: Coordinate): Coordinate {
    // validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    // The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
    validateCoords(point_a);
    validateCoords(point_b);

    //  array destructuring and .map() method technique used here.
    // This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
    const [latitude_a, longitude_a] = point_a.map((degree) => degree * Math.PI / 180); 
    const [latitude_b, longitude_b] = point_b.map((degree) => degree * Math.PI / 180);

    // Calculate the difference in longitude between the two points.
    const delta_longitude = longitude_b - longitude_a;

    // Compute the Cartesian coordinates of the second point relative to the first point.
    const b_x = Math.cos(latitude_b) * Math.cos(delta_longitude);
    const b_y = Math.cos(latitude_b) * Math.sin(delta_longitude);
    
    const x = Math.cos(latitude_a) + b_x;
    const y = b_y;
    const z = Math.sin(latitude_a) + Math.sin(latitude_b);

    // Check if the computed midpoint is valid by ensuring the vector magnitude is not too small (which would indicate antipodal points).
    // (This basically checks if the midpoint is well-defined and not at an ambiguous location like the exact opposite side of the globe.)
    if (Math.sqrt(x ** 2 + y ** 2 + z ** 2) < 1e-12) {
        throw new RangeError("Midpoint is undefined for antipodal points");
    }

    // Convert the Cartesian coordinates (x, y, z) back to geographic coordinates (latitude, longitude) in degrees.
    const latitude = Math.atan2(z, Math.sqrt(x ** 2 + y ** 2)) * 180 / Math.PI;
    const longitude = ((longitude_a + Math.atan2(y, x)) * 180 / Math.PI + 540) % 360 - 180;
    return [latitude, longitude];
}

// Named exports compile to CommonJS exports when the TypeScript module target is CommonJS.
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
if (require.main === module) {
    //   Units Tests only Execute when file is run directly: node {filename}.ts
    const point_a: Coordinate = [0, 0];
    const point_b: Coordinate = [0, 1];
    const point_c: Coordinate = [1, 1];
    console.log("validateCoords(point_a):", validateCoords(point_a));
    console.log("getDistanceBetweenCoords(point_a, point_b):", getDistanceBetweenCoords(point_a, point_b));
    console.log("getLengthOfCoordChain([point_a, point_b, point_c]):", getLengthOfCoordChain([point_a, point_b, point_c]));
    console.log("getBearingBetweenCoords(point_a, point_b):", getBearingBetweenCoords(point_a, point_b));
    console.log("getDestinationPoint(point_a, 90, 1000):", getDestinationPoint(point_a, 90, 1000));
    console.log("getMidpointBetweenCoords(point_a, point_b):", getMidpointBetweenCoords(point_a, point_b));
}