// ███╗   ██╗ ██████╗ ██╗   ██╗              ██████╗  ██████╗ ██████╗  ██████╗                    
// ████╗  ██║██╔═══██╗██║   ██║              ╚════██╗██╔═████╗╚════██╗██╔════╝                    
// ██╔██╗ ██║██║   ██║██║   ██║    █████╗     █████╔╝██║██╔██║ █████╔╝███████╗                    
// ██║╚██╗██║██║   ██║╚██╗ ██╔╝    ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗                   
// ██║ ╚████║╚██████╔╝ ╚████╔╝               ███████╗╚██████╔╝███████╗╚██████╔╝                   
// ╚═╝  ╚═══╝ ╚═════╝   ╚═══╝                ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝                    
                                                                                               
//  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
// ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
// ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
// ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
// ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
//  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝



// FileName: DCcalc_ES6.js
// File Variant: ES6
// File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Oct-2026/pathResolution_CJS.ts
// License: MIT
// Copyright (c) 2026 Nicholas Franciosi
// Project URL: https://github.com/CCRI-Cyberknights/CCMCC



/**
 * Validate that all supplied values are JavaScript numbers.
 * @param {...number} values Values to validate.
 * @throws {TypeError} If any value is not a number.
 */
function requireNumbers(...values) {
	if (values.some((value) => typeof value !== "number")) {
		throw new TypeError("All arguments must be numbers");
	}
}

/**
 * Ensure a divisor is not zero.
 * @param {number} value Divisor to check.
 * @param {string} name Name used in the error message.
 * @throws {RangeError} If the value is zero.
 */
function requireNonZero(value, name) {
	if (value === 0) {
		throw new RangeError(`${name} must not be zero`);
	}
}

/**
 * Ensure a square-root radicand is a non-negative real number.
 * @param {number} value Radicand to check.
 * @param {string} expression Expression represented by the radicand.
 * @throws {RangeError} If the value is negative or NaN.
 */
function requireNonNegative(value, expression) {
	if (!(value >= 0)) {
		throw new RangeError(`${expression} must be non-negative to calculate a real square root`);
	}
}

/**
 * Calculate voltage from current and resistance.
 * @param {number} I Current.
 * @param {number} R Resistance.
 * @returns {number} Voltage, calculated as I * R.
 * @throws {TypeError} If either input is not a number.
 */
function calc_V(I, R) {
	requireNumbers(I, R);
	return I * R;
}

/**
 * Calculate current from voltage and resistance.
 * @param {number} V Voltage.
 * @param {number} R Resistance (must not be zero).
 * @returns {number} Current, calculated as V / R.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If R is zero.
 */
function calc_I(V, R) {
	requireNumbers(V, R);
	requireNonZero(R, "R");
	return V / R;
}

/**
 * Calculate resistance from voltage and current.
 * @param {number} V Voltage.
 * @param {number} I Current (must not be zero).
 * @returns {number} Resistance, calculated as V / I.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If I is zero.
 */
function calc_R(V, I) {
	requireNumbers(V, I);
	requireNonZero(I, "I");
	return V / I;
}

/**
 * Calculate power from voltage and current.
 * @param {number} V Voltage.
 * @param {number} I Current.
 * @returns {number} Power, calculated as V * I.
 * @throws {TypeError} If either input is not a number.
 */
function calc_P(V, I) {
	requireNumbers(V, I);
	return V * I;
}

/**
 * Calculate power from current and resistance.
 * @param {number} I Current.
 * @param {number} R Resistance.
 * @returns {number} Power, calculated as I squared times R.
 * @throws {TypeError} If either input is not a number.
 */
function calc_P_from_I_R(I, R) {
	requireNumbers(I, R);
	return I ** 2 * R;
}

/**
 * Calculate power from voltage and resistance.
 * @param {number} V Voltage.
 * @param {number} R Resistance (must not be zero).
 * @returns {number} Power, calculated as V squared divided by R.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If R is zero.
 */
function calc_P_from_V_R(V, R) {
	requireNumbers(V, R);
	requireNonZero(R, "R");
	return V ** 2 / R;
}

/**
 * Calculate current from power and voltage.
 * @param {number} P Power.
 * @param {number} V Voltage (must not be zero).
 * @returns {number} Current, calculated as P / V.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If V is zero.
 */
function calc_I_from_P_V(P, V) {
	requireNumbers(P, V);
	requireNonZero(V, "V");
	return P / V;
}

/**
 * Calculate resistance from power and current.
 * @param {number} P Power.
 * @param {number} I Current (must not be zero).
 * @returns {number} Resistance, calculated as P / I squared.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If I is zero.
 */
function calc_R_from_P_I(P, I) {
	requireNumbers(P, I);
	requireNonZero(I, "I");
	return P / I ** 2;
}

/**
 * Calculate voltage from power and current.
 * @param {number} P Power.
 * @param {number} I Current (must not be zero).
 * @returns {number} Voltage, calculated as P / I.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If I is zero.
 */
function calc_V_from_P_I(P, I) {
	requireNumbers(P, I);
	requireNonZero(I, "I");
	return P / I;
}

/**
 * Calculate current from power and resistance.
 * @param {number} P Power.
 * @param {number} R Resistance (must not be zero).
 * @returns {number} Current, calculated as the square root of P / R.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If R is zero or P / R is negative or NaN.
 */
function calc_I_from_P_R(P, R) {
	requireNumbers(P, R);
	requireNonZero(R, "R");
	const radicand = P / R;
	requireNonNegative(radicand, "P / R");
	return Math.sqrt(radicand);
}

/**
 * Calculate resistance from power and voltage.
 * @param {number} P Power (must not be zero).
 * @param {number} V Voltage.
 * @returns {number} Resistance, calculated as V squared divided by P.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If P is zero.
 */
function calc_R_from_P_V(P, V) {
	requireNumbers(P, V);
	requireNonZero(P, "P");
	return V ** 2 / P;
}

/**
 * Calculate voltage from power and resistance.
 * @param {number} P Power.
 * @param {number} R Resistance.
 * @returns {number} Voltage, calculated as the square root of P * R.
 * @throws {TypeError} If either input is not a number.
 * @throws {RangeError} If P * R is negative or NaN.
 */
function calc_V_from_P_R(P, R) {
	requireNumbers(P, R);
	const radicand = P * R;
	requireNonNegative(radicand, "P * R");
	return Math.sqrt(radicand);
}

module.exports = {
	calc_V,
	calc_I,
	calc_R,
	calc_P,
	calc_P_from_I_R,
	calc_P_from_V_R,
	calc_I_from_P_V,
	calc_R_from_P_I,
	calc_V_from_P_I,
	calc_I_from_P_R,
	calc_R_from_P_V,
	calc_V_from_P_R,
};

//   ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
//   ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
//   ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
if (process.argv[1] === import.meta.filename) {
    // Units Tests only Execute when file is run directly.
    console.log("calc_V(2, 5):", calc_V(2, 5));
    console.log("calc_I(10, 2):", calc_I(10, 2));
    console.log("calc_R(10, 2):", calc_R(10, 2));
    console.log("calc_P(10, 2):", calc_P(10, 2));
    console.log("calc_P_from_I_R(2, 5):", calc_P_from_I_R(2, 5));
    console.log("calc_P_from_V_R(10, 2):", calc_P_from_V_R(10, 2));
    console.log("calc_I_from_P_V(20, 10):", calc_I_from_P_V(20, 10));
    console.log("calc_R_from_P_I(20, 2):", calc_R_from_P_I(20, 2));
    console.log("calc_V_from_P_I(20, 2):", calc_V_from_P_I(20, 2));
    console.log("calc_I_from_P_R(8, 2):", calc_I_from_P_R(8, 2));
    console.log("calc_R_from_P_V(20, 10):", calc_R_from_P_V(20, 10));
    console.log("calc_V_from_P_R(8, 2):", calc_V_from_P_R(8, 2));
}
