'use client'
import { getCountryByCode } from "@/utils/countries"
import { MapContainer, Marker, TileLayer } from "react-leaflet"
import CountryFlag from "../Card/CountryFlag"
import "leaflet/dist/leaflet.css"
import L from "leaflet"

// Fix broken marker icons in Next.js (webpack strips the default URLs)
const markerIcon = new L.Icon({
    iconUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png",
    iconRetinaUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png",
    shadowUrl: "https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png",
    iconSize: [25, 41],
    iconAnchor: [12, 41],
    popupAnchor: [1, -34],
    shadowSize: [41, 41],
})

function PropertyMap({ countryCode }: { countryCode: string }) {
    const defaultLocation: [number, number] = [39.9334, 32.8597]
    const location = getCountryByCode(countryCode)?.location as [number, number] || defaultLocation

    return (
        <div className="mb-4">
            <div className="mb-3">
                <CountryFlag countryCode={countryCode} />
            </div>
            <MapContainer
                scrollWheelZoom={false}
                zoom={6}
                center={location}
                className="h-[380px] w-full rounded-xl z-0"
            >
                <TileLayer
                    attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a>'
                    url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
                />
                <Marker position={location} icon={markerIcon} />
            </MapContainer>
        </div>
    )
}

export default PropertyMap