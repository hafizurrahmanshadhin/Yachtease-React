import {
  AdvancedMarker,
  APIProvider,
  Map,
  Pin,
  useMap,
} from '@vis.gl/react-google-maps';
import { forwardRef, useCallback, useEffect, useRef, useState } from 'react';
import { MapCircle } from './MapCircle';

const mapId = import.meta.env.VITE_GOOGLE_MAP_ID;
const apiKey = import.meta.env.VITE_GOOGLE_MAP_API_KEY;
const styleId = import.meta.env.VITE_GOOGLE_MAP_STYLE_ID;

const DynamicMap = ({ locations, center, distance }) => {
  const mapContainerRef = useRef(null);

  return (
    <div
      ref={mapContainerRef}
      className="w-full h-[408px] sm:h-[708px] min-h-[408px] flex-shrink-0 relative"
    >
      <APIProvider apiKey={apiKey}>
        <Map mapId={mapId} styleId={styleId} defaultCenter={center}>
          <PoiMarkers
            pois={locations}
            center={center}
            distance={distance}
            ref={mapContainerRef}
          />
        </Map>
      </APIProvider>
    </div>
  );
};

const PoiMarkers = forwardRef(({ pois, center, distance }, ref) => {
  const map = useMap();
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [popoverPos, setPopoverPos] = useState(null);

  useEffect(() => {
    if (!map || !center || !distance) return;

    const { google } = window;

    const earthRadius = 6378.1; // Earth radius in km
    const radiusInKm = Number(distance);
    const lat = center.lat * (Math.PI / 180);
    const lng = center.lng * (Math.PI / 180);

    const deltaLat = (radiusInKm / earthRadius) * (180 / Math.PI);
    const deltaLng =
      ((radiusInKm / earthRadius) * (180 / Math.PI)) / Math.cos(lat);

    const bounds = new google.maps.LatLngBounds(
      {
        lat: center.lat - deltaLat,
        lng: center.lng - deltaLng,
      },
      {
        lat: center.lat + deltaLat,
        lng: center.lng + deltaLng,
      }
    );

    map.fitBounds(bounds, 30); // 30 = padding in pixels
  }, [map, center, distance]);

  const handleClick = useCallback((ev, poi) => {
    if (!map) return;
    if (!ev.latLng) return;

    setSelectedMarker({
      position: { lat: ev.latLng.lat(), lng: ev.latLng.lng() },
      name: poi.name,
      path: poi.path,
    });

    const mapDiv = ref.current;
    if (!mapDiv) {
      console.log('mapContainerRef.current is null');
      return;
    }

    const mapDivRect = mapDiv.getBoundingClientRect();

    setPopoverPos({
      left: ev.domEvent.x - mapDivRect.left,
      top: ev.domEvent.y - mapDivRect.top,
      transform: 'translate(-50%, -130%)',
    });
  });

  return (
    <>
      <MapCircle
        radius={Number(distance) * 1000}
        center={center}
        strokeColor={'#0c4cb3'}
        strokeOpacity={1}
        strokeWeight={3}
        fillColor={'#3b82f6'}
        fillOpacity={0.3}
      />
      <AdvancedMarker position={center}>
        <Pin
          background={'#007fff'} // Tailwind blue-600
          glyphColor={'#000'}
          borderColor={'#000'}
        />
      </AdvancedMarker>
      {pois.map((poi) => (
        <AdvancedMarker
          key={poi.key}
          position={poi.location}
          clickable={true}
          onClick={(ev) => handleClick(ev, poi)}
        >
          <Pin
            background={'#ec4235'} // Bright red
            glyphColor={'#752621'}
            borderColor={'#752621'} // Tailwind red-700
          />
        </AdvancedMarker>
      ))}

      {/* Popover for selected marker */}
      {selectedMarker && popoverPos && (
        <div
          className="absolute bg-[#091820] rounded-xl shadow-2xl p-5 border border-white/10 z-30 max-w-xs min-w-[220px]"
          style={{
            left: popoverPos.left,
            top: popoverPos.top,
            pointerEvents: 'auto',
            transform: popoverPos.transform,
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-3">
            <h3 className="font-semibold text-white text-base">
              {selectedMarker?.name || 'Supplier Name'}
            </h3>
            <button
              onClick={() => {
                setSelectedMarker(null);
                setPopoverPos(null);
              }}
              className="text-white/50 hover:text-white/80 transition-colors"
              aria-label="Close"
            >
              <svg
                className="w-4 h-4"
                fill="none"
                stroke="currentColor"
                viewBox="0 0 24 24"
              >
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth={2}
                  d="M6 18L18 6M6 6l12 12"
                />
              </svg>
            </button>
          </div>
          <a
            href={selectedMarker?.path || '#'}
            className="inline-flex items-center gap-2 px-4 py-2 text-sm font-medium bg-gradient-to-r from-primary/90 to-primary/70 rounded-lg hover:from-primary hover:to-primary/80 transition-colors shadow"
            style={{ boxShadow: '0 2px 8px 0 rgba(12,76,179,0.10)' }}
          >
            View Details
            <svg
              className="w-4 h-4"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M10 6H6a2 2 0 00-2 2v10a2 2 0 002 2h10a2 2 0 002-2v-4M14 4h6m0 0v6m0-6L10 14"
              />
            </svg>
          </a>
        </div>
      )}
    </>
  );
});

export default DynamicMap;
