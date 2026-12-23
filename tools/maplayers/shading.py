from __future__ import annotations

import math

import numpy as np

__all__ = ["hillshade", "smoothed"]

SUN_AZIMUTH = 315.0
SUN_ALTITUDE = 45.0
EXAGGERATION = 4.0
METRES_PER_DEGREE = 111_320.0


def smoothed(values: np.ndarray) -> np.ndarray:
    padded = np.pad(values, 1, mode="edge")
    total = sum(padded[r : r + values.shape[0], c : c + values.shape[1]] for r in range(3) for c in range(3))
    return total / 9.0


def hillshade(
    values: np.ndarray, cell: float, latitudes: np.ndarray, exaggeration: float = EXAGGERATION
) -> np.ndarray:
    surface = np.nan_to_num(values, nan=0.0) * exaggeration
    spacing_y = cell * METRES_PER_DEGREE
    spacing_x = spacing_y * np.cos(np.radians(latitudes))[:, None]
    along_rows, along_columns = np.gradient(surface)
    rows = along_rows / spacing_y
    columns = along_columns / spacing_x
    slope = np.pi / 2 - np.arctan(np.hypot(rows, columns))
    aspect = np.arctan2(-rows, columns)
    altitude = math.radians(SUN_ALTITUDE)
    azimuth = math.radians(SUN_AZIMUTH)
    lit = math.sin(altitude) * np.sin(slope) + math.cos(altitude) * np.cos(slope) * np.cos(azimuth - aspect)
    flat = math.sin(altitude)
    return np.clip((flat - lit) / flat, 0.0, 1.0)
