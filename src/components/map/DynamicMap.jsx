import { GoogleMap, LoadScriptNext } from '@react-google-maps/api';
import { useCallback, useEffect, useRef, useState } from 'react';

const libraries = ['places', 'geometry'];

const DynamicMap = ({
  location,
  coordinates = [
    { lat: 40.7128, lng: -74.006, name: 'John Doe', profileId: '1' },
    { lat: 40.7589, lng: -73.9851, name: 'Jane Smith', profileId: '2' },
    { lat: 40.7505, lng: -73.9934, name: 'Mike Johnson', profileId: '3' },
    { lat: 40.7829, lng: -73.9654, name: 'Sarah Wilson', profileId: '4' },
    { lat: 40.7549, lng: -73.984, name: 'David Brown', profileId: '5' },
  ],
  center = {
    lat: 40.7535,
    lng: -73.9942,
  },
}) => {
  const mapRef = useRef(null);
  const [selectedMarker, setSelectedMarker] = useState(null);
  const [popoverPos, setPopoverPos] = useState(null);
  const [isLoading, setIsLoading] = useState(true);
  const [error, setError] = useState(null);
  const markersRef = useRef([]);
  const circleRef = useRef(null);
  const mapContainerRef = useRef(null);

  // Use the same API key as Map.jsx or fallback to environment variable
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;

  // Check if API key is valid
  if (!apiKey || apiKey.length < 20) {
    console.error('Invalid or missing Google Maps API key');
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-red-600 mb-2">Configuration Error</p>
          <p className="text-gray-600 text-sm">
            Google Maps API key is missing or invalid
          </p>
        </div>
      </div>
    );
  }

  // Calculate the distance between two lat/lng points using Google Maps geometry
  const getDistance = (from, to) => {
    if (!window.google || !window.google.maps || !window.google.maps.geometry)
      return 0;
    const fromLatLng = new window.google.maps.LatLng(from.lat, from.lng);
    const toLatLng = new window.google.maps.LatLng(to.lat, to.lng);
    return window.google.maps.geometry.spherical.computeDistanceBetween(
      fromLatLng,
      toLatLng
    );
  };

  // Find the farthest coordinate from the center
  const getFarthestDistance = (center, coords) => {
    if (!coords || coords.length === 0) return 0;
    let maxDist = 0;
    coords.forEach((coord) => {
      const dist = getDistance(center, coord);
      if (dist > maxDist) maxDist = dist;
    });
    return maxDist;
  };

  const showPopoverAtMarker = (coord) => {
    console.log('showPopoverAtMarker called with:', coord); // Debug log
    if (!mapRef.current) {
      console.log('mapRef.current is null');
      return;
    }

    const mapDiv = mapContainerRef.current;
    if (!mapDiv) {
      console.log('mapContainerRef.current is null');
      return;
    }

    // Simple approach: position popover in the center of the map
    // This is more reliable than complex projection calculations
    const mapWidth = mapDiv.offsetWidth;
    const mapHeight = mapDiv.offsetHeight;

    console.log('Setting popover position to center:', { mapWidth, mapHeight });
    setPopoverPos({
      left: mapWidth / 2,
      top: mapHeight / 2,
    });
  };

  const onLoad = useCallback(
    (map) => {
      try {
        // Check if Google Maps API is loaded
        if (!window.google || !window.google.maps) {
          console.error('Google Maps API not loaded');
          setError('Google Maps API not loaded');
          setIsLoading(false);
          return;
        }

        mapRef.current = map;
        // Always use the center prop for centering
        map.setCenter(center);

        // Remove old markers
        markersRef.current.forEach((marker) => marker.setMap(null));
        markersRef.current = [];

        // Add markers for coordinates
        coordinates.forEach((coord) => {
          const marker = new window.google.maps.Marker({
            position: { lat: coord.lat, lng: coord.lng },
            map: map,
            title: coord.name,
            clickable: true,
          });
          marker.addListener('click', (e) => {
            console.log('Marker clicked:', coord.name); // Debug log
            setSelectedMarker({
              position: { lat: coord.lat, lng: coord.lng },
              name: coord.name,
              profileId: coord.profileId,
            });
            showPopoverAtMarker(coord);
          });
          markersRef.current.push(marker);
        });

        // Add a distinct blue marker at the center
        const centerMarker = new window.google.maps.Marker({
          position: center,
          map: map,
          title: 'Center',
          icon: {
            path: window.google.maps.SymbolPath.CIRCLE,
            scale: 10,
            fillColor: '#2563eb', // blue-600
            fillOpacity: 1,
            strokeColor: '#fff',
            strokeWeight: 2,
          },
          zIndex: 9999,
        });
        markersRef.current.push(centerMarker);

        // Draw a circle with radius = distance to farthest coordinate
        if (circleRef.current) {
          circleRef.current.setMap(null);
        }
        const radius = getFarthestDistance(center, coordinates);
        if (radius > 0) {
          circleRef.current = new window.google.maps.Circle({
            strokeColor: '#FF0000',
            strokeOpacity: 0.8,
            strokeWeight: 2,
            fillColor: '#FF0000',
            fillOpacity: 0.1,
            map: map,
            center: center,
            radius: radius,
          });
        }

        // Fit bounds to show all markers and the center
        const boundsForFit = new window.google.maps.LatLngBounds();
        coordinates.forEach((coord) => {
          boundsForFit.extend(
            new window.google.maps.LatLng(coord.lat, coord.lng)
          );
        });
        boundsForFit.extend(
          new window.google.maps.LatLng(center.lat, center.lng)
        );
        map.fitBounds(boundsForFit);

        setIsLoading(false);
        setError(null);
      } catch (err) {
        console.error('Error loading map:', err);
        setError('Failed to load map');
        setIsLoading(false);
      }
    },
    [location, coordinates, center]
  );

  useEffect(() => {
    const timer = setTimeout(() => {
      if (mapRef.current && window.google && window.google.maps) {
        try {
          window.google.maps.event.trigger(mapRef.current, 'resize');
        } catch (error) {
          console.error('Error triggering map resize:', error);
        }
      }
    }, 100);
    return () => clearTimeout(timer);
  }, []);

  useEffect(() => {
    const handleClickOutside = () => {
      setSelectedMarker(null);
      setPopoverPos(null);
    };
    document.addEventListener('click', handleClickOutside);
    return () => document.removeEventListener('click', handleClickOutside);
  }, []);

  // Reposition popover if selectedMarker changes
  useEffect(() => {
    if (selectedMarker) {
      showPopoverAtMarker(selectedMarker.position);
    }
  }, [selectedMarker]);

  // Debug effect to log state changes
  useEffect(() => {
    console.log('State changed:', { selectedMarker, popoverPos });
  }, [selectedMarker, popoverPos]);

  const onError = useCallback((error) => {
    console.error('Google Maps error:', error);
    setError('Failed to load Google Maps');
    setIsLoading(false);
  }, []);

  if (error) {
    return (
      <div className="w-full h-full flex items-center justify-center bg-gray-100">
        <div className="text-center">
          <p className="text-red-600 mb-2">Error loading map</p>
          <p className="text-gray-600 text-sm">{error}</p>
        </div>
      </div>
    );
  }

  return (
    <div className="w-full h-full relative" ref={mapContainerRef}>
      {isLoading && (
        <div className="absolute inset-0 flex items-center justify-center bg-white bg-opacity-75 z-10">
          <div className="text-center">
            <div className="animate-spin rounded-full h-8 w-8 border-b-2 border-blue-600 mx-auto mb-2"></div>
            <p className="text-gray-600">Loading map...</p>
          </div>
        </div>
      )}
      <LoadScriptNext googleMapsApiKey={apiKey} libraries={libraries}>
        <GoogleMap
          mapContainerStyle={{
            width: '100%',
            height: '100%',
          }}
          center={center}
          zoom={14}
          onLoad={onLoad}
          onError={onError}
          options={{
            disableDefaultUI: true,
            zoomControl: true,
          }}
        >
          {/* Markers and circle will be added dynamically in onLoad */}
        </GoogleMap>
      </LoadScriptNext>
      {/* Popover for selected marker */}
      {selectedMarker && popoverPos && (
        <div
          className="absolute bg-white rounded-lg shadow-lg p-4 border border-gray-200 z-10 max-w-xs"
          style={{
            left: popoverPos.left,
            top: popoverPos.top - 40, // show above marker
            pointerEvents: 'auto',
            transform: 'translate(-50%, -100%)',
          }}
          onClick={(e) => e.stopPropagation()}
        >
          <div className="flex items-center justify-between mb-2">
            <h3 className="font-semibold text-gray-900">
              {selectedMarker.name}
            </h3>
            <button
              onClick={() => {
                setSelectedMarker(null);
                setPopoverPos(null);
              }}
              className="text-gray-400 hover:text-gray-600"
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
            href={`/profile/${selectedMarker.profileId}`}
            className="inline-flex items-center px-3 py-2 text-sm font-medium text-white bg-blue-600 rounded-md hover:bg-blue-700 transition-colors"
          >
            View Profile
            <svg
              className="ml-2 w-4 h-4"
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
    </div>
  );
};

export default DynamicMap;
