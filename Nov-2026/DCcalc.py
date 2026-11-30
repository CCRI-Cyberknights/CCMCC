def calc_V(I, R):
    """Calculate voltage from current and resistance.

    Args:
        I: Current, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The voltage calculated as I * R.

    Raises:
        TypeError: If I or R is not an int or float.
    """
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I * R

def calc_I(V, R):
    """Calculate current from voltage and resistance.

    Args:
        V: Voltage, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The current calculated as V / R.

    Raises:
        TypeError: If V or R is not an int or float.
    """
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V / R

def calc_R(V, I):
    """Calculate resistance from voltage and current.

    Args:
        V: Voltage, as an int or float.
        I: Current, as an int or float.

    Returns:
        The resistance calculated as V / I.

    Raises:
        TypeError: If V or I is not an int or float.
    """
    if (V.type != float and V.type != int) or (I.type != float and I.type != int):
        raise TypeError("V and I must be numbers")
    return V / I

def calc_P(V, I):
    """Calculate power from voltage and current.

    Args:
        V: Voltage, as an int or float.
        I: Current, as an int or float.

    Returns:
        The power calculated as V * I.

    Raises:
        TypeError: If V or I is not an int or float.
    """
    if (V.type != float and V.type != int) or (I.type != float and I.type != int):
        raise TypeError("V and I must be numbers")
    return V * I

def calc_P_from_I_R(I, R):
    """Calculate power from current and resistance.

    Args:
        I: Current, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The power calculated as I squared times R.

    Raises:
        TypeError: If I or R is not an int or float.
    """
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I**2 * R

def calc_P_from_V_R(V, R):
    """Calculate power from voltage and resistance.

    Args:
        V: Voltage, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The power calculated as V squared divided by R.

    Raises:
        TypeError: If V or R is not an int or float.
    """
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V**2 / R

def calc_I_from_P_V(P, V):
    """Calculate current from power and voltage.

    Args:
        P: Power, as an int or float.
        V: Voltage, as an int or float.

    Returns:
        The current calculated as P / V.

    Raises:
        TypeError: If P or V is not an int or float.
    """
    if (P.type != float and P.type != int) or (V.type != float and V.type != int):
        raise TypeError("P and V must be numbers")
    return P / V

def calc_R_from_P_I(P, I):
    """Calculate resistance from power and current.

    Args:
        P: Power, as an int or float.
        I: Current, as an int or float.

    Returns:
        The resistance calculated as P / I squared.

    Raises:
        TypeError: If P or I is not an int or float.
    """
    if (P.type != float and P.type != int) or (I.type != float and I.type != int):
        raise TypeError("P and I must be numbers")
    return P / I**2

def calc_V_from_P_I(P, I):
    """Calculate voltage from power and current.

    Args:
        P: Power, as an int or float.
        I: Current, as an int or float.

    Returns:
        The voltage calculated as P / I.

    Raises:
        TypeError: If P or I is not an int or float.
    """
    if (P.type != float and P.type != int) or (I.type != float and I.type != int):
        raise TypeError("P and I must be numbers")
    return P / I

def calc_I_from_P_R(P, R):
    """Calculate current from power and resistance.

    Args:
        P: Power, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The current calculated as the square root of P / R.

    Raises:
        TypeError: If P or R is not an int or float.
    """
    if (P.type != float and P.type != int) or (R.type != float and R.type != int):
        raise TypeError("P and R must be numbers")
    return (P / R)**0.5

def calc_R_from_P_V(P, V):
    """Calculate resistance from power and voltage.

    Args:
        P: Power, as an int or float.
        V: Voltage, as an int or float.

    Returns:
        The resistance calculated as V squared divided by P.

    Raises:
        TypeError: If P or V is not an int or float.
    """
    if (P.type != float and P.type != int) or (V.type != float and V.type != int):
        raise TypeError("P and V must be numbers")
    return V**2 / P

def calc_V_from_P_R(P, R):
    """Calculate voltage from power and resistance.

    Args:
        P: Power, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The voltage calculated as the square root of P * R.

    Raises:
        TypeError: If P or R is not an int or float.
    """
    if (P.type != float and P.type != int) or (R.type != float and R.type != int):
        raise TypeError("P and R must be numbers")
    return (P * R)**0.5

def calc_P_from_I_R(I, R):
    """Calculate power from current and resistance.

    Args:
        I: Current, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The power calculated as I squared times R.

    Raises:
        TypeError: If I or R is not an int or float.
    """
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I**2 * R

def calc_P_from_V_R(V, R):
    """Calculate power from voltage and resistance.

    Args:
        V: Voltage, as an int or float.
        R: Resistance, as an int or float.

    Returns:
        The power calculated as V squared divided by R.

    Raises:
        TypeError: If V or R is not an int or float.
    """
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V**2 / R