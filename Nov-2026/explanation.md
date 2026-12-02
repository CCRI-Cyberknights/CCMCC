# CCMCC
*Cyber Club Monthly Code Contribution*,
Nov - 2026
---
---
## Core Topic/Problem - DC Circuit Calculations
DC Circuit Calculations are tedious to write out.
Voltage, Current, Resistance and Power need a robust set of functiosn to work with these variables.

The challenge is that not every elctrical value is known and the unknown value can be voltage, current, resistance, or power.
Multiple equations need to be dedicated to solving for each instance of a electrical variable based on what is known.

## Solution = Ohm's Law and Power Relationships
The calculations in this contribution use Ohm's law and the electrical power equation:

	V = I * R
	P = V * I

By rearranging and combining these equations, we can use known values and calculate an unknown value from two known values:

	Voltage:     V = I * R       or       V = P / I       or       V = sqrt(P * R)
	Current:     I = V / R       or       I = P / V       or       I = sqrt(P / R)
	Resistance:  R = V / I       or       R = P / I^2     or       R = V^2 / P
	Power:       P = V * I       or       P = I^2 * R     or       P = V^2 / R

Each formula corresponds to a named function, so the caller can choose the calculation based on the values they already have. For example, if power and resistance are known, `calc_I_from_P_R(P, R)` calculates current.

The functions also validate their inputs. They reject non-numeric values, prevent division by zero, and reject negative or NaN square-root inputs because these calculations are intended to produce real-valued electrical results.

## Contribution - DC Calculators
This monthly contribution provides functions for calculating voltage (V), current (I), resistance (R), and power (P) from pairs of known values:

* `calc_V(I, R)` - voltage from current and resistance.
* `calc_I(V, R)` - current from voltage and resistance.
* `calc_R(V, I)` - resistance from voltage and current.
* `calc_P(V, I)` - power from voltage and current.
* `calc_P_from_I_R(I, R)` - power from current and resistance.
* `calc_P_from_V_R(V, R)` - power from voltage and resistance.
* `calc_I_from_P_V(P, V)` - current from power and voltage.
* `calc_R_from_P_I(P, I)` - resistance from power and current.
* `calc_V_from_P_I(P, I)` - voltage from power and current.
* `calc_I_from_P_R(P, R)` - current from power and resistance.
* `calc_R_from_P_V(P, V)` - resistance from power and voltage.
* `calc_V_from_P_R(P, R)` - voltage from power and resistance.


