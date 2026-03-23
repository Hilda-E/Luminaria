import type { ZonaGeoJSON } from "../Types/Zona.type"

export function puntoEnPoligono(
    lat: number,
    lng: number,
    zona: ZonaGeoJSON
): boolean {
    const polygon = zona.geometry.coordinates[0]

    let dentro = false

    for (let i = 0, j = polygon.length - 1; i < polygon.length; j = i++) {
    const xi = polygon[i][0]
    const yi = polygon[i][1]
    const xj = polygon[j][0]
    const yj = polygon[j][1]

    const intersect =
        yi > lat !== yj > lat &&
        lng < ((xj - xi) * (lat - yi)) / (yj - yi) + xi

    if (intersect) dentro = !dentro
    }

    return dentro
}