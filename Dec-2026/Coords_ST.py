# ██████╗ ███████╗ ██████╗              ██████╗  ██████╗ ██████╗  ██████╗                        
# ██╔══██╗██╔════╝██╔════╝              ╚════██╗██╔═████╗╚════██╗██╔════╝                        
# ██║  ██║█████╗  ██║         █████╗     █████╔╝██║██╔██║ █████╔╝███████╗                        
# ██║  ██║██╔══╝  ██║         ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗                       
# ██████╔╝███████╗╚██████╗              ███████╗╚██████╔╝███████╗╚██████╔╝                       
# ╚═════╝ ╚══════╝ ╚═════╝              ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝                        
                                                                                               
#  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
# ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
# ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
# ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
# ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
#  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝



# FileName: pathResolution_CJS.ts
# File Variant: CommonJS
# File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Dec-2026/Coords_ST.py
# License: MIT
# Copyright (c) 2026 Nicholas Franciosi
# Project URL: https://github.com/CCRI-Cyberknights/CCMCC



import math
from typing import List, Union

Coordinate = List[Union[int, float]]
# Coordinate utilities for validating coordinates and calculating distances on Earth.
EARTH_RADIUS_METERS: float = 6_371_008.8


def validateCoords(point: Coordinate) -> Coordinate:
	"""Validate a coordinate in ``[latitude, longitude]`` decimal degrees.

	Args:
		point: Coordinate pair to validate.

	Returns:
		The validated coordinate pair.

	Raises:
		TypeError: If point is not a two-item list of numbers.
		ValueError: If latitude or longitude is outside its valid range.
	"""
	if not isinstance(point, list) or len(point) != 2:
		raise TypeError("Each coordinate must be a two-item list: [latitude, longitude]")
	if any(type(value) not in (int, float) for value in point):
		raise TypeError("Latitude and longitude must be numbers")

	latitude, longitude = point # destructuring technique for simple declaration of latitude and longitude variables.
	if not math.isfinite(latitude) or not math.isfinite(longitude):
		raise ValueError("Latitude and longitude must be finite numbers")
	if not -90 <= latitude <= 90: # Validate that latitude is a finite number within the range -90 to 90 degrees.
		raise ValueError("Latitude must be between -90 and 90 degrees")
	if not -180 <= longitude <= 180: # Validate that longitude is a finite number within the range -180 to 180 degrees.
		raise ValueError("Longitude must be between -180 and 180 degrees")
	return point


def getDistanceBetweenCoords(point_a: Coordinate, point_b: Coordinate) -> float:
	"""Calculate the great-circle distance between two latitude/longitude points.

	Coordinates use the format ``[latitude, longitude]`` in decimal degrees.

	Args:
		point_a: First coordinate as ``[latitude, longitude]``.
		point_b: Second coordinate as ``[latitude, longitude]``.

	Returns:
		The Haversine distance between the points in meters.

	Raises:
		TypeError: If either point is not a two-item list of numbers.
		ValueError: If latitude or longitude is outside its valid range.
	"""
    # validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    # The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
	validateCoords(point_a)
	validateCoords(point_b)

    # array destructuring and .map() method technique used here.
    # This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
	latitude_a, longitude_a = map(math.radians, point_a)
	latitude_b, longitude_b = map(math.radians, point_b)

	latitude_delta = latitude_b - latitude_a
	longitude_delta = longitude_b - longitude_a

    # Implementation of the Haversine formula to calculate the great-circle distance.
    # First, calculate the differences in latitude and longitude between the two points in radians. (this is why we converted the coordinates to radians earlier)
	haversine = (
		math.sin(latitude_delta / 2) ** 2
		+ math.cos(latitude_a)
		* math.cos(latitude_b)
		* math.sin(longitude_delta / 2) ** 2
	)

    # Clamp for floating-point rounding near antipodal points.
    # this basically clamps the haversine value to the range [0, 1] to avoid potential floating-point errors near antipodal points.
    # (antipodal points are points on the exact opposite sides of the globe, where floating-point errors can be significant).
	haversine = min(1.0, max(0.0, haversine))
	central_angle = 2 * math.atan2(math.sqrt(haversine), math.sqrt(1 - haversine))

	return EARTH_RADIUS_METERS * central_angle


def getLengthOfCoordChain(coords: List[Coordinate]) -> float:
	"""Given an array of coord pairs, Calculate (in order) the length of the entire coordinate chain by summing distances between consecutive points.

	Coordinates use ``[latitude, longitude]``. The chain is
	measured in order and does not include a final segment back to the first point.

	(Expected chain structure is a list of coordinate pairs, each element in the format of ``[latitude, longitude]``)

	Args:
		coords: List of ``[latitude, longitude]`` coordinate pairs forming the chain.

	Returns:
		Total chain length in meters. Returns 0 if the chain has fewer than two points.

	Raises:
		TypeError: If ``coords`` is not a list or a point is not a two-number list.
		ValueError: If any point has a latitude outside [-90, 90] or longitude outside [-180, 180].
	"""
	if not isinstance(coords, list):
		raise TypeError("Coordinate chain must be a list of [latitude, longitude] points")
	for point in coords:
		validateCoords(point)

    # Sum the distances between consecutive coordinates to get the total chain length.
	# This uses a generator expression to iterate over consecutive pairs of coordinates and sum their distances.
	# In simpler terms, This is a one line for loop that calls the function getDistanceBetweenCoords for each consecutive pair of coordinates and then sums the results.
	return sum(
		getDistanceBetweenCoords(coords[index], coords[index + 1])
		for index in range(len(coords) - 1)
	)


def getBearingBetweenCoords(point_a: Coordinate, point_b: Coordinate) -> float:
	"""Calculate the initial bearing from one coordinate to another.

	Args:
		point_a: Starting coordinate as ``[latitude, longitude]``.
		point_b: Destination coordinate as ``[latitude, longitude]``.

	Returns:
		Initial bearing in degrees clockwise from north, in the range [0, 360).

	Raises:
		TypeError: If either point is not a two-item list of numbers.
		ValueError: If either coordinate is out of range or both points are identical.
	"""
    # validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    # The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
	validateCoords(point_a)
	validateCoords(point_b)
	
    # array destructuring and .map() method technique used here.
    # This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
	latitude_a, longitude_a = map(math.radians, point_a)
	latitude_b, longitude_b = map(math.radians, point_b)
    
    # Compute the difference in longitude between the two points.
	longitude_delta = longitude_b - longitude_a

	# Compute the y component for the bearing calculation.
    # The y component represents the eastward displacement relative to the starting point.
    # in simpler terms, it measures how far east you need to go from the starting point to reach the destination.
	y = math.sin(longitude_delta) * math.cos(latitude_b)
	
    # Calculate the initial bearing components for the great-circle path.
    # The x and y components are used to compute the azimuth angle from the starting point to the destination.
	x = (
		math.cos(latitude_a) * math.sin(latitude_b)
		- math.sin(latitude_a) * math.cos(latitude_b) * math.cos(longitude_delta)
	)

    # Check if the computed bearing is well-defined by ensuring x and y are not both zero.
    # this basically checks if the bearing is well-defined and not at an ambiguous location like the exact opposite side of the globe.
	if x == 0 and y == 0:
		raise ValueError("Bearing is undefined for identical or antipodal points")
	return (math.degrees(math.atan2(y, x)) + 360) % 360


def getDestinationPoint(
	point: Coordinate,
	bearing_degrees: Union[int, float],
	distance_meters: Union[int, float],
) -> Coordinate:
	"""Find the coordinate reached by traveling along a great circle.

	Args:
		point: Starting coordinate as ``[latitude, longitude]``.
		bearing_degrees: Direction clockwise from north, in degrees.
		distance_meters: Travel distance in meters; must be non-negative.

	Returns:
		Destination coordinate as ``[latitude, longitude]`` in decimal degrees.

	Raises:
		TypeError: If point is invalid or bearing/distance is not numeric.
		ValueError: If point is out of range or distance is negative.
	"""
    # validate the input coordinate right away to ensure they are well-formed and within valid ranges.
    # The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
	validateCoords(point)
	
    # Ensure the bearing and distance are numeric and within valid ranges before proceeding with calculations.
	if type(bearing_degrees) not in (int, float):
		raise TypeError("Bearing must be a number")
	if not math.isfinite(bearing_degrees):
		raise ValueError("Bearing must be finite")
	if type(distance_meters) not in (int, float):
		raise TypeError("Distance must be a number")
	if not math.isfinite(distance_meters):
		raise ValueError("Distance must be finite")
	if distance_meters < 0:
		raise ValueError("Distance must be non-negative")

	# array destructuring and .map() method technique used here.
    # This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
	latitude_a, longitude_a = map(math.radians, point)
	bearing = math.radians(bearing_degrees % 360)
	angular_distance = distance_meters / EARTH_RADIUS_METERS

    # Implementation of the Spherical Law of Cosines and Haversine formula.
    # Calculate the destination latitude and longitude using the spherical law of cosines and haversine formula components.
	latitude_b = math.asin(
		math.sin(latitude_a) * math.cos(angular_distance)
		+ math.cos(latitude_a) * math.sin(angular_distance) * math.cos(bearing)
	)
	
    # Calculate the destination longitude using the initial longitude and the bearing-adjusted angular distance.
	longitude_b = longitude_a + math.atan2(
		math.sin(bearing) * math.sin(angular_distance) * math.cos(latitude_a),
		math.cos(angular_distance) - math.sin(latitude_a) * math.sin(latitude_b),
	)

    # Convert the destination latitude and longitude from radians back to degrees for the final output.
	latitude = math.degrees(latitude_b)
	longitude = (math.degrees(longitude_b) + 540) % 360 - 180
	return [latitude, longitude]


def getMidpointBetweenCoords(point_a: Coordinate, point_b: Coordinate) -> Coordinate:
	"""Calculate the geographic midpoint of two coordinates.

	Args:
		point_a: First coordinate as ``[latitude, longitude]``.
		point_b: Second coordinate as ``[latitude, longitude]``.

	Returns:
		Midpoint coordinate as ``[latitude, longitude]`` in decimal degrees.

	Raises:
		TypeError: If either point is not a two-item list of numbers.
		ValueError: If either coordinate is out of range or the midpoint is ambiguous.
	"""
    # validate the input coordinates right away to ensure they are well-formed and within valid ranges.
    # The function wont progress if the coords are improperly formatted or out of range because this function would throw an error immediately.
	validateCoords(point_a)
	validateCoords(point_b)

    # array destructuring and .map() method technique used here.
    # This looks confusing, all it does is converts the latitude and longitude in the array from degrees to radians using .map(), then assigns them to separate variables for later use.
	latitude_a, longitude_a = map(math.radians, point_a)
	latitude_b, longitude_b = map(math.radians, point_b)

    # Calculate the difference in longitude between the two points.
	delta_longitude = longitude_b - longitude_a

    # Compute the Cartesian coordinates of the second point relative to the first point.
	b_x = math.cos(latitude_b) * math.cos(delta_longitude)
	b_y = math.cos(latitude_b) * math.sin(delta_longitude)

	x = math.cos(latitude_a) + b_x
	y = b_y
	z = math.sin(latitude_a) + math.sin(latitude_b)

    # Check if the computed midpoint is valid by ensuring the vector magnitude is not too small (which would indicate antipodal points).
    # (This basically checks if the midpoint is well-defined and not at an ambiguous location like the exact opposite side of the globe.)
	if math.sqrt(x**2 + y**2 + z**2) < 1e-12:
		raise ValueError("Midpoint is undefined for antipodal points")

    # Convert the Cartesian coordinates (x, y, z) back to geographic coordinates (latitude, longitude) in degrees.
	latitude = math.atan2(z, math.sqrt(x**2 + y**2))
	longitude = longitude_a + math.atan2(y, x)
	return [math.degrees(latitude), (math.degrees(longitude) + 540) % 360 - 180]


#   ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
#   ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
#   ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
if __name__ == '__main__':
	# Units Tests only Execute when file is run directly: python {filename}.py
	point_a = [0, 0]
	point_b = [0, 1]
	point_c = [1, 1]
	print("validateCoords(point_a):", validateCoords(point_a))
	print("getDistanceBetweenCoords(point_a, point_b):", getDistanceBetweenCoords(point_a, point_b))
	print("getLengthOfCoordChain([point_a, point_b, point_c]):", getLengthOfCoordChain([point_a, point_b, point_c]))
	print("getBearingBetweenCoords(point_a, point_b):", getBearingBetweenCoords(point_a, point_b))
	print("getDestinationPoint(point_a, 90, 1000):", getDestinationPoint(point_a, 90, 1000))
	print("getMidpointBetweenCoords(point_a, point_b):", getMidpointBetweenCoords(point_a, point_b))