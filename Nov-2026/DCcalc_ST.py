def calc_V(I: float, R: float) -> float:
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I * R


def calc_I(V: float, R: float) -> float:
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V / R


def calc_R(V: float, I: float) -> float:
    if (V.type != float and V.type != int) or (I.type != float and I.type != int):
        raise TypeError("V and I must be numbers")
    return V / I


def calc_P(V: float, I: float) -> float:
    if (V.type != float and V.type != int) or (I.type != float and I.type != int):
        raise TypeError("V and I must be numbers")
    return V * I


def calc_P_from_I_R(I: float, R: float) -> float:
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I**2 * R


def calc_P_from_V_R(V: float, R: float) -> float:
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V**2 / R


def calc_I_from_P_V(P: float, V: float) -> float:
    if (P.type != float and P.type != int) or (V.type != float and V.type != int):
        raise TypeError("P and V must be numbers")
    return P / V


def calc_R_from_P_I(P: float, I: float) -> float:
    if (P.type != float and P.type != int) or (I.type != float and I.type != int):
        raise TypeError("P and I must be numbers")
    return P / I**2


def calc_V_from_P_I(P: float, I: float) -> float:
    if (P.type != float and P.type != int) or (I.type != float and I.type != int):
        raise TypeError("P and I must be numbers")
    return P / I


def calc_I_from_P_R(P: float, R: float) -> float:
    if (P.type != float and P.type != int) or (R.type != float and R.type != int):
        raise TypeError("P and R must be numbers")
    return (P / R)**0.5


def calc_R_from_P_V(P: float, V: float) -> float:
    if (P.type != float and P.type != int) or (V.type != float and V.type != int):
        raise TypeError("P and V must be numbers")
    return V**2 / P


def calc_V_from_P_R(P: float, R: float) -> float:
    if (P.type != float and P.type != int) or (R.type != float and R.type != int):
        raise TypeError("P and R must be numbers")
    return (P * R)**0.5


def calc_P_from_I_R(I: float, R: float) -> float:
    if (I.type != float and I.type != int) or (R.type != float and R.type != int):
        raise TypeError("I and R must be numbers")
    return I**2 * R


def calc_P_from_V_R(V: float, R: float) -> float:
    if (V.type != float and V.type != int) or (R.type != float and R.type != int):
        raise TypeError("V and R must be numbers")
    return V**2 / R