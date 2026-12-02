# ███╗   ██╗ ██████╗ ██╗   ██╗              ██████╗  ██████╗ ██████╗  ██████╗                    
# ████╗  ██║██╔═══██╗██║   ██║              ╚════██╗██╔═████╗╚════██╗██╔════╝                    
# ██╔██╗ ██║██║   ██║██║   ██║    █████╗     █████╔╝██║██╔██║ █████╔╝███████╗                    
# ██║╚██╗██║██║   ██║╚██╗ ██╔╝    ╚════╝    ██╔═══╝ ████╔╝██║██╔═══╝ ██╔═══██╗                   
# ██║ ╚████║╚██████╔╝ ╚████╔╝               ███████╗╚██████╔╝███████╗╚██████╔╝                   
# ╚═╝  ╚═══╝ ╚═════╝   ╚═══╝                ╚══════╝ ╚═════╝ ╚══════╝ ╚═════╝                    
                                                                                               
#  ██████╗ ██████╗ ███╗   ██╗████████╗██████╗ ██╗██████╗ ██╗   ██╗████████╗██╗ ██████╗ ███╗   ██╗
# ██╔════╝██╔═══██╗████╗  ██║╚══██╔══╝██╔══██╗██║██╔══██╗██║   ██║╚══██╔══╝██║██╔═══██╗████╗  ██║
# ██║     ██║   ██║██╔██╗ ██║   ██║   ██████╔╝██║██████╔╝██║   ██║   ██║   ██║██║   ██║██╔██╗ ██║
# ██║     ██║   ██║██║╚██╗██║   ██║   ██╔══██╗██║██╔══██╗██║   ██║   ██║   ██║██║   ██║██║╚██╗██║
# ╚██████╗╚██████╔╝██║ ╚████║   ██║   ██║  ██║██║██████╔╝╚██████╔╝   ██║   ██║╚██████╔╝██║ ╚████║
#  ╚═════╝ ╚═════╝ ╚═╝  ╚═══╝   ╚═╝   ╚═╝  ╚═╝╚═╝╚═════╝  ╚═════╝    ╚═╝   ╚═╝ ╚═════╝ ╚═╝  ╚═══╝



# FileName: DCcalc_ST.py
# File Variant: Statically Typed Python
# File URL: https://github.com/CCRI-Cyberknights/CCMCC/blob/main/Nov-2026/DCcalc_ST.py
# License: MIT
# Copyright (c) 2026 Nicholas Franciosi
# Project URL: https://github.com/CCRI-Cyberknights/CCMCC



from typing import Union

def _require_non_negative(value: Union[int, float], expression: str) -> None:
	"""Validate that a square-root radicand is a non-negative real number.

	Args:
		value: Radicand to check.
		expression: Expression represented by the radicand.

	Raises:
		ValueError: If the value is negative or NaN.
	"""
	if not value >= 0:
		raise ValueError(f"{expression} must be non-negative to calculate a real square root")


def requireNumbers(*values: object) -> None:
	"""Validate that all supplied values are integers or floats.

	Args:
		*values: Values to validate.

	Raises:
		TypeError: If any value is not an int or float.
	"""
	if any(type(value) not in (int, float) for value in values):
		raise TypeError("All arguments must be numbers")


def requireNonZero(value: Union[int, float], name: str) -> None:
	"""Validate that a divisor is not zero.

	Args:
		value: Divisor to check.
		name: Name used in the error message.

	Raises:
		ZeroDivisionError: If the value is zero.
	"""
	if value == 0:
		raise ZeroDivisionError(f"{name} must not be zero")


def calc_V(I: Union[int, float], R: Union[int, float]) -> Union[int, float]:
	"""Calculate voltage from current and resistance.

	Args:
		I: Current, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Voltage calculated as I * R.

	Raises:
		TypeError: If either input is not an int or float.
	"""
	requireNumbers(I, R)
	return I * R


def calc_I(V: Union[int, float], R: Union[int, float]) -> float:
	"""Calculate current from voltage and resistance.

	Args:
		V: Voltage, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Current calculated as V / R.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If R is zero.
	"""
	requireNumbers(V, R)
	requireNonZero(R, "R")
	return V / R


def calc_R(V: Union[int, float], I: Union[int, float]) -> float:
	"""Calculate resistance from voltage and current.

	Args:
		V: Voltage, as an int or float.
		I: Current, as an int or float.

	Returns:
		Resistance calculated as V / I.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If I is zero.
	"""
	requireNumbers(V, I)
	requireNonZero(I, "I")
	return V / I


def calc_P(V: Union[int, float], I: Union[int, float]) -> Union[int, float]:
	"""Calculate power from voltage and current.

	Args:
		V: Voltage, as an int or float.
		I: Current, as an int or float.

	Returns:
		Power calculated as V * I.

	Raises:
		TypeError: If either input is not an int or float.
	"""
	requireNumbers(V, I)
	return V * I


def calc_P_from_I_R(I: Union[int, float], R: Union[int, float]) -> Union[int, float]:
	"""Calculate power from current and resistance.

	Args:
		I: Current, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Power calculated as I squared times R.

	Raises:
		TypeError: If either input is not an int or float.
	"""
	requireNumbers(I, R)
	return I**2 * R


def calc_P_from_V_R(V: Union[int, float], R: Union[int, float]) -> float:
	"""Calculate power from voltage and resistance.

	Args:
		V: Voltage, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Power calculated as V squared divided by R.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If R is zero.
	"""
	requireNumbers(V, R)
	requireNonZero(R, "R")
	return V**2 / R


def calc_I_from_P_V(P: Union[int, float], V: Union[int, float]) -> float:
	"""Calculate current from power and voltage.

	Args:
		P: Power, as an int or float.
		V: Voltage, as an int or float.

	Returns:
		Current calculated as P / V.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If V is zero.
	"""
	requireNumbers(P, V)
	requireNonZero(V, "V")
	return P / V


def calc_R_from_P_I(P: Union[int, float], I: Union[int, float]) -> float:
	"""Calculate resistance from power and current.

	Args:
		P: Power, as an int or float.
		I: Current, as an int or float.

	Returns:
		Resistance calculated as P divided by I squared.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If I is zero.
	"""
	requireNumbers(P, I)
	requireNonZero(I, "I")
	return P / I**2


def calc_V_from_P_I(P: Union[int, float], I: Union[int, float]) -> float:
	"""Calculate voltage from power and current.

	Args:
		P: Power, as an int or float.
		I: Current, as an int or float.

	Returns:
		Voltage calculated as P / I.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If I is zero.
	"""
	requireNumbers(P, I)
	requireNonZero(I, "I")
	return P / I


def calc_I_from_P_R(P: Union[int, float], R: Union[int, float]) -> float:
	"""Calculate current from power and resistance.

	Args:
		P: Power, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Current calculated as the square root of P / R.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If R is zero.
		ValueError: If P / R is negative or NaN.
	"""
	requireNumbers(P, R)
	requireNonZero(R, "R")
	radicand = P / R
	_require_non_negative(radicand, "P / R")
	return radicand**0.5


def calc_R_from_P_V(P: Union[int, float], V: Union[int, float]) -> float:
	"""Calculate resistance from power and voltage.

	Args:
		P: Power, as an int or float.
		V: Voltage, as an int or float.

	Returns:
		Resistance calculated as V squared divided by P.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If P is zero.
	"""
	requireNumbers(P, V)
	requireNonZero(P, "P")
	return V**2 / P


def calc_V_from_P_R(P: Union[int, float], R: Union[int, float]) -> float:
	"""Calculate voltage from power and resistance.

	Args:
		P: Power, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Voltage calculated as the square root of P * R.

	Raises:
		TypeError: If either input is not an int or float.
		ValueError: If P * R is negative or NaN.
	"""
	requireNumbers(P, R)
	radicand = P * R
	_require_non_negative(radicand, "P * R")
	return radicand**0.5


def calc_P_from_I_R(I: Union[int, float], R: Union[int, float]) -> Union[int, float]:
	"""Calculate power from current and resistance.

	Args:
		I: Current, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Power calculated as I squared times R.

	Raises:
		TypeError: If either input is not an int or float.
	"""
	requireNumbers(I, R)
	return I**2 * R


def calc_P_from_V_R(V: Union[int, float], R: Union[int, float]) -> float:
	"""Calculate power from voltage and resistance.

	Args:
		V: Voltage, as an int or float.
		R: Resistance, as an int or float.

	Returns:
		Power calculated as V squared divided by R.

	Raises:
		TypeError: If either input is not an int or float.
		ZeroDivisionError: If R is zero.
	"""
	requireNumbers(V, R)
	requireNonZero(R, "R")
	return V**2 / R


#   ░█░█░█▀█░▀█▀░▀█▀░░░▀█▀░█▀▀░█▀▀░▀█▀
#   ░█░█░█░█░░█░░░█░░░░░█░░█▀▀░▀▀█░░█░
#   ░▀▀▀░▀░▀░▀▀▀░░▀░░░░░▀░░▀▀▀░▀▀▀░░▀░
if __name__ == '__main__':
    # Units Tests only Execute when file is run directly: python {filename}.py
    print("calc_V(2, 5):", calc_V(2, 5))
    print("calc_I(10, 2):", calc_I(10, 2))
    print("calc_R(10, 2):", calc_R(10, 2))
    print("calc_P(10, 2):", calc_P(10, 2))
    print("calc_P_from_I_R(2, 5):", calc_P_from_I_R(2, 5))
    print("calc_P_from_V_R(10, 2):", calc_P_from_V_R(10, 2))
    print("calc_I_from_P_V(20, 10):", calc_I_from_P_V(20, 10))
    print("calc_R_from_P_I(20, 2):", calc_R_from_P_I(20, 2))
    print("calc_V_from_P_I(20, 2):", calc_V_from_P_I(20, 2))
    print("calc_I_from_P_R(8, 2):", calc_I_from_P_R(8, 2))
    print("calc_R_from_P_V(20, 10):", calc_R_from_P_V(20, 10))
    print("calc_V_from_P_R(8, 2):", calc_V_from_P_R(8, 2))