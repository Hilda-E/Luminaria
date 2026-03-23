export type CoordenadasPoligono = number[][][]

export function getCentroide(polygon: CoordenadasPoligono): { lat: number; lng: number } {
    const coords = polygon[0]

    let sumLng = 0
    let sumLat = 0

    coords.forEach(([lng, lat]) => {
    sumLng += lng
    sumLat += lat
    })

    return {
    lng: sumLng / coords.length,
    lat: sumLat / coords.length
    }
}