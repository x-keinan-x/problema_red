'use client'

import { Loader } from '@googlemaps/js-api-loader'
import { Commune, Region } from 'domain-clean/enums'
import { useEffect, useMemo, useRef, useState } from 'react'
import { buildFullAddress } from 'string'

const COUNTRY_RESTRICTION = 'cl' // Chile

type LatLng = { lat: number; lng: number }

type AddressParts = {
  street: string
  number: string
  commune: Commune
  region: Region
}

function isAddressValid(parts: AddressParts): boolean {
  const streetOk = parts.street?.trim().length > 0
  const numberOk = `${parts.number ?? ''}`.trim().length > 0
  const communeOk = !!parts.commune
  const regionOk = !!parts.region

  return !!(streetOk && numberOk && communeOk && regionOk)
}

type ConfirmCoordinatesProps = {
  parts?: AddressParts
  onConfirm?: (coords: LatLng) => void
  defaultCenter?: LatLng
  mapHeight?: number | string
  debounceMs?: number
  onChangeCoords?: (coords: LatLng) => void
  defaultCoords?: LatLng
  containerClassName?: string
  draggable?: boolean
}

const loader = new Loader({
  apiKey: process.env.NEXT_PUBLIC_GOOGLE_MAPS_API_KEY || '',
  version: 'weekly',
  libraries: ['places'],
})

export default function ConfirmCoordinates({
  parts,
  onConfirm,
  mapHeight = 320,
  defaultCenter = { lat: -33.4489, lng: -70.6693 }, // Santiago, CL
  debounceMs = 500,
  onChangeCoords,
  defaultCoords,
  containerClassName = '',
  draggable = true,
}: ConfirmCoordinatesProps) {
  const mapRef = useRef<HTMLDivElement | null>(null)
  const mapInstance = useRef<google.maps.Map>()
  const markerInstance = useRef<google.maps.marker.AdvancedMarkerElement>()
  const geocoderRef = useRef<google.maps.Geocoder>()

  const [fullAddress, setFullAddress] = useState(parts ? buildFullAddress(parts) : '')
  const [coords, setCoords] = useState<LatLng | null>(null)
  const [hasInitialized, setHasInitialized] = useState(false)

  const validAddress = useMemo(() => parts ? isAddressValid(parts) : false, [parts])

  const useDefaultCoords = useMemo(() => !!defaultCoords, [defaultCoords])

  // Keep fullAddress in sync with parts for display/debug
  useEffect(() => {
    if (parts) {
      setFullAddress(buildFullAddress(parts))
    }
  }, [parts])

  // Load Maps and init once
  useEffect(() => {
    let cancelled = false
    ;(async () => {
      const google = await loader.load()
      if (cancelled || !mapRef.current) return

      // Map
      mapInstance.current = new google.maps.Map(mapRef.current, {
        center: defaultCoords ?? defaultCenter,
        zoom: 12,
        mapId: 'address-picker-map',
        disableDefaultUI: false,
      })

      // Geocoder
      geocoderRef.current = new google.maps.Geocoder()

      // Marker (Advanced Markers)
      const { AdvancedMarkerElement } = (await google.maps.importLibrary(
        'marker',
      )) as google.maps.MarkerLibrary

      const initialPosition = defaultCoords ?? defaultCenter

      markerInstance.current = new AdvancedMarkerElement({
        position: initialPosition,
        map: mapInstance.current,
        gmpDraggable: draggable,
      })
      setCoords(initialPosition)
      onChangeCoords?.(initialPosition)

      // Marker drag -> update coords
      markerInstance.current.addListener('dragend', async () => {
        const pos = markerInstance.current!.position as
          | google.maps.LatLng
          | google.maps.LatLngLiteral
        const latLng: LatLng =
          'lat' in pos
            ? (pos as google.maps.LatLngLiteral)
            : { lat: (pos as google.maps.LatLng).lat(), lng: (pos as google.maps.LatLng).lng() }

        setCoords(latLng)
        onChangeCoords?.(latLng)
        mapInstance.current?.panTo(latLng)
      })
      
      // Mark as initialized after map setup
      setHasInitialized(true)
    })()

    return () => {
      cancelled = true
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [])

  // Debounced forward geocoding when address parts change
  // Only geocode if there are no default coordinates (new offeror)
  useEffect(() => {
    if (useDefaultCoords) return // Don't geocode if we have default coordinates
    if (!validAddress) return
    if (!hasInitialized) return // Don't geocode on initial mount if we have default coords
    
    const id = setTimeout(async () => {
      if (!geocoderRef.current || !mapInstance.current || !parts) return
      const query = buildFullAddress(parts)
      if (!query.trim()) return

      const latLng = await geocodeAddress(geocoderRef.current, query)
      if (latLng) {
        moveMarker(latLng)
        mapInstance.current!.panTo(latLng)
        mapInstance.current!.setZoom(16)
        setCoords(latLng)
        onChangeCoords?.(latLng)
      }
    }, debounceMs)

    return () => clearTimeout(id)
  }, [
    parts,
    parts?.street,
    parts?.number,
    parts?.commune,
    parts?.region,
    debounceMs,
    onChangeCoords,
    useDefaultCoords,
    validAddress,
    hasInitialized,
  ])

  const geocodeAddress = async (
    geocoder: google.maps.Geocoder,
    addr: string,
  ): Promise<LatLng | null> => {
    const res = await geocoder.geocode({
      address: addr,
      componentRestrictions: { country: COUNTRY_RESTRICTION },
    })
    const result = res.results?.[0]
    if (!result?.geometry?.location) return null
    const loc = result.geometry.location

    return { lat: loc.lat(), lng: loc.lng() }
  }

  const moveMarker = (latLng: LatLng) => {
    if (!markerInstance.current) return
    markerInstance.current.position = latLng as google.maps.LatLng | google.maps.LatLngLiteral
  }

  return (
    <div className={`flex flex-col gap-3 ${containerClassName}`}>
      {validAddress && (
        <p className="text-xs text-muted-foreground">
          Dirección completa: <span className="font-mono">{fullAddress}</span>
        </p>
      )}

      <div className="relative">
        <div
          ref={mapRef}
          style={{
            width: '100%',
            height: typeof mapHeight === 'number' ? `${mapHeight}px` : mapHeight,
          }}
          className="overflow-hidden rounded-md border"
        />
        {!useDefaultCoords && !validAddress && (
          <div className="absolute inset-0 flex items-center justify-center bg-background/80 backdrop-blur-sm">
            <div className="rounded-md border bg-background px-4 py-2 text-sm text-muted-foreground">
              Ingresa la dirección completa (calle, número, comuna y región) para ubicar el mapa.
            </div>
          </div>
        )}
      </div>

      <div className="flex items-center justify-between">
        {validAddress && (
          <div className="text-sm">
            Arrastra el pin para ajustar las coordenadas:
            <span className="font-mono">
              {coords ? ` ${coords.lat.toFixed(6)}, ${coords.lng.toFixed(6)}` : '—'}
            </span>
          </div>
        )}
        {onConfirm && (
          <button
            type="button"
            disabled={!coords}
            onClick={() => coords && onConfirm(coords)}
            className="rounded-md border px-3 py-2 text-sm disabled:opacity-50"
          >
            Confirmar ubicación
          </button>
        )}
      </div>
    </div>
  )
}
