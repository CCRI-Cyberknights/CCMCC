# CCMCC
*Cyber Club Monthly Code Contribution*,
Dec - 2026
---
---
## Core Topic/Problem - Coordinates and Great-Circle Calculations
Coordinates tell us where a point is on Earth. 
A geographic coordinate is commonly written as a pair,

		[latitude, longitude]

For example,

		[41.8240, -71.4128]

represents a location near Providence, Rhode Island. Latitude describes position north or south of the equator, while longitude describes position east or west of the prime meridian.

These values are expressed in **decimal degrees**. Latitude ranges from -90 to 90 degrees, and longitude ranges from -180 to 180 degrees.

### Complex coordinate clac problems.
Coordinates and their calculations for earths shape are notoriously complicated.
Writting these math equations are hard enough, but to do so in a way to solve for complex trigonometry problems? even harder.

For example:
Lets say we have a particular set of coordinate points spread out across the earth.
A question me might ask is if we connected these points together to form a long chain, how long would it be?
We can calculate this and do so in code using loops, but one must use the haversine formula within their claculations to solve problems like these not just in relation to a planets surface, but specifically earths surface.
This contribution helps by providing a function to solve such a problem.

### Mathematical complexity in planetary coordinate claculations.

On a flat map, it might seem that the distance between two points can be found with the Pythagorean theorem (which is true). But Earth is approximately spherical, so traveling between two locations follows a curved surface rather than a flat plane.

To calculate a useful surface distance, we use the **Haversine formula**. It finds the central angle between two points on a sphere, then multiplies that angle by the sphere's radius:

$$
a = \sin^2\left(\frac{\Delta\varphi}{2}\right)
	+ \cos(\varphi_1)\cos(\varphi_2)
		\sin^2\left(\frac{\Delta\lambda}{2}\right)
$$

$$
c = 2\operatorname{atan2}(\sqrt{a}, \sqrt{1-a}),
\qquad d = R c
$$

### 
**I know, This math is scary**... but luckily this contribution has already solved this for you!

### More of the math for nerds,
Here, $\varphi_1$ and $\varphi_2$ are the latitudes, $\Delta\varphi$ is their difference, $\Delta\lambda$ is the longitude difference, $c$ is the central angle, and $R$ is Earth's mean radius. The code uses $R = 6{,}371{,}008.8$ meters, so the resulting distance is in meters.

The formula's trigonometric functions operate on radians, not degrees. Therefore, the coordinate values are converted to radians before the calculations. The final central angle is multiplied by the Earth's radius to produce the surface distance.

## Coordinate Calculation Contributions

Once coordinates can be validated and converted, the same spherical geometry can answer several related questions.

### Coordinate validation

`validateCoords()` checks that a coordinate contains exactly two numeric values and that the latitude and longitude are within their valid ranges. This prevents malformed coordinates from being used in later calculations.

### Coordinate-chain length

`getLengthOfCoordChain()` accepts an ordered list of coordinate pairs and sums the distance between each consecutive pair. It measures an open chain: it does not add a final segment from the last point back to the first. A chain with fewer than two points has a length of zero.

### Initial bearing

`getBearingBetweenCoords()` calculates the initial direction from one point toward another along a great-circle route. The result is expressed in degrees clockwise from north, in the range $[0, 360)$. The calculation uses east-west and north-south components together to determine the direction. A bearing is undefined for identical or antipodal points.

### Destination point

`getDestinationPoint()` calculates where a traveler would arrive after starting at a coordinate and moving a specified distance along a specified bearing. The input distance is in meters, and the bearing is in degrees clockwise from north. The result is returned as `[latitude, longitude]` in decimal degrees.

### Midpoint

`getMidpointBetweenCoords()` calculates the midpoint along the great-circle path between two coordinates. It converts the points to three-dimensional vectors, adds those vectors, and converts the resulting direction back to latitude and longitude. Exactly antipodal points have no unique midpoint, so that case is rejected.

## Important Assumptions

These calculations model Earth as a sphere using a single mean radius. They are useful for general distances, directions, routes, destinations, and midpoints, but they are not a high-precision ellipsoidal geodesic model. Coordinates use the order `[latitude, longitude]`, in decimal degrees; distances returned or accepted by distance-based functions are in meters.

## Contribution - Coordinate Utilities

This monthly contribution provides the following functions:

* `validateCoords(point)` - validates a `[latitude, longitude]` coordinate.
* `getDistanceBetweenCoords(point_a, point_b)` - returns the great-circle distance in meters.
* `getLengthOfCoordChain(coords)` - returns the sum of distances between consecutive points.
* `getBearingBetweenCoords(point_a, point_b)` - returns the initial bearing in degrees clockwise from north.
* `getDestinationPoint(point, bearing_degrees, distance_meters)` - returns a destination coordinate.
* `getMidpointBetweenCoords(point_a, point_b)` - returns the spherical midpoint coordinate.

