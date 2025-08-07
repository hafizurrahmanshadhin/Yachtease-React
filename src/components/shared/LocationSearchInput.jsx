import locationIcon from '@/assets/location.svg';
import { useEffect, useRef, useState } from 'react';
import { Controller } from 'react-hook-form';

// Constants
const DEBOUNCE_DELAY = 300;
const MIN_SEARCH_LENGTH = 2;
const SUGGESTION_LIMIT = 5;

export default function LocationSearchInput({
  name = 'location',
  latitude = 'latitude',
  longitude = 'longitude',
  form,
}) {
  const {
    register,
    control,
    setValue,
    watch,
    formState: { errors },
  } = form;

  const formValue = watch(name);

  // State management
  const [inputValue, setInputValue] = useState(formValue || '');
  const [suggestions, setSuggestions] = useState([]);
  const [isLoading, setIsLoading] = useState(false);
  const [showSuggestions, setShowSuggestions] = useState(false);
  const [activeSuggestion, setActiveSuggestion] = useState(-1);
  const [isSuggestionSelected, setIsSuggestionSelected] = useState(false);

  // Refs
  const suggestionsRef = useRef(null);
  const inputRef = useRef(null);

  // Sync local state with form value when form value changes externally
  useEffect(() => {
    if (formValue !== inputValue) {
      setInputValue(formValue || '');
    }
  }, [formValue]);

  // Fetch location suggestions from Nominatim API
  const fetchLocationSuggestions = async (query) => {
    // Don't fetch if a suggestion was just selected
    if (isSuggestionSelected) {
      return;
    }

    setIsLoading(true);

    try {
      const response = await fetch(
        `https://nominatim.openstreetmap.org/search?format=json&q=${encodeURIComponent(
          query
        )}&limit=${SUGGESTION_LIMIT}&addressdetails=1`,
        {
          headers: {
            'User-Agent': 'parking-space-finder/1.0',
          },
        }
      );

      if (!response.ok) {
        throw new Error('Network response was not ok');
      }

      const data = await response.json();

      const locationSuggestions = data.map((result) => ({
        id: result.place_id.toString(),
        name: result.display_name,
        city:
          result.address?.city ||
          result.address?.town ||
          result.address?.village ||
          '',
        country: result.address?.country || '',
        coordinates: {
          lat: parseFloat(result.lat),
          lng: parseFloat(result.lon),
        },
      }));

      setSuggestions(locationSuggestions);
      setShowSuggestions(locationSuggestions.length > 0);
    } catch (error) {
      console.error('Error fetching location suggestions:', error);
    } finally {
      setIsLoading(false);
    }
  };

  // Handle suggestion selection
  const handleSuggestionClick = (suggestion) => {
    setInputValue(suggestion.name);
    setValue(name, suggestion.name);

    // Set latitude and longitude if coordinates are available
    if (suggestion.coordinates) {
      setValue(latitude, suggestion.coordinates.lat);
      setValue(longitude, suggestion.coordinates.lng);
    }

    setShowSuggestions(false);
    setActiveSuggestion(-1);
    setSuggestions([]);
    setIsSuggestionSelected(true);
  };

  // Handle input change
  const handleInputChange = (e) => {
    const value = e.target.value;
    setInputValue(value);
    setActiveSuggestion(-1);
    setIsSuggestionSelected(false); // Reset flag when user starts typing
  };

  // Handle keyboard navigation
  const handleKeyPress = (e) => {
    switch (e.key) {
      case 'Enter':
        e.preventDefault();
        if (activeSuggestion >= 0 && suggestions[activeSuggestion]) {
          handleSuggestionClick(suggestions[activeSuggestion]);
        }
        break;
      case 'ArrowDown':
        e.preventDefault();
        setActiveSuggestion((prev) =>
          prev < suggestions.length - 1 ? prev + 1 : prev
        );
        break;
      case 'ArrowUp':
        e.preventDefault();
        setActiveSuggestion((prev) => (prev > 0 ? prev - 1 : -1));
        break;
      case 'Escape':
        setShowSuggestions(false);
        setActiveSuggestion(-1);
        break;
      default:
        break;
    }
  };

  // Handle input focus
  const handleInputFocus = () => {
    if (suggestions.length > 0) {
      setShowSuggestions(true);
    }
  };

  // Handle input blur
  const handleInputBlur = () => {
    // Delay hiding suggestions to allow click events
    setTimeout(() => {
      setShowSuggestions(false);
      setActiveSuggestion(-1);
    }, 200);
  };

  // Debounced search effect
  useEffect(() => {
    const timeoutId = setTimeout(() => {
      if (
        inputValue?.trim() &&
        inputValue.length > MIN_SEARCH_LENGTH &&
        !isSuggestionSelected
      ) {
        fetchLocationSuggestions(inputValue);
      } else if (
        !inputValue?.trim() ||
        inputValue.length <= MIN_SEARCH_LENGTH
      ) {
        setSuggestions([]);
        setShowSuggestions(false);
      }
    }, DEBOUNCE_DELAY);

    return () => clearTimeout(timeoutId);
  }, [inputValue, isSuggestionSelected]);

  return (
    <div className="relative w-full">
      <div className="flex flex-col gap-2 w-full">
        <label htmlFor={name} className="text-left text-base leading-6">
          Location
        </label>
        <Controller
          name={name}
          control={control}
          render={({ field }) => (
            <input
              {...register(name)}
              ref={inputRef}
              value={inputValue}
              onChange={handleInputChange}
              onKeyDown={handleKeyPress}
              onFocus={handleInputFocus}
              onBlur={handleInputBlur}
              type="text"
              id={name}
              placeholder="Enter your location"
              autoComplete="off"
              className="px-3 py-4 text-light text-opacity-70 text-sm bg-[#071218] border border-white border-opacity-40 outline-none rounded-[4px] w-full"
            />
          )}
        />
        {errors?.location?.message && (
          <p className="text-red-400 text-left">{errors?.location?.message}</p>
        )}
      </div>

      {/* Loading indicator */}
      {isLoading && (
        <div className="absolute right-3 top-1/2 transform -translate-y-1/2 pointer-events-none">
          <div className="animate-spin rounded-full h-4 w-4 border-b-2 border-primary"></div>
        </div>
      )}

      {/* Location suggestions dropdown */}
      {showSuggestions && suggestions.length > 0 && (
        <div
          ref={suggestionsRef}
          className="absolute top-full left-0 right-0 bg-[#0E2431] border border-white/20 text-light rounded-md shadow-lg z-50 max-h-60 overflow-y-auto mt-1"
          style={{
            width: inputRef.current?.offsetWidth || '100%',
          }}
        >
          {suggestions.map((suggestion, index) => (
            <div
              key={suggestion.id}
              className={`px-4 py-3 cursor-pointer border-b border-white/20 last:border-b-0 hover:bg-[#071218]/50 transition-colors duration-150 ${
                index === activeSuggestion ? 'bg-[#0E2431]' : ''
              }`}
              onClick={() => handleSuggestionClick(suggestion)}
            >
              <div className="flex items-center gap-3">
                <div className="flex-shrink-0">
                  <img
                    src={locationIcon}
                    alt="Location"
                    className="h-4 w-4"
                    style={{
                      filter:
                        'brightness(0) saturate(100%) invert(70%) sepia(0%) saturate(0%) hue-rotate(0deg) brightness(90%) contrast(90%)',
                    }}
                  />
                </div>
                <div className="flex-1 min-w-0">
                  <p className="text-sm font-medium text-white truncate">
                    {suggestion.name}
                  </p>
                  {suggestion.city && suggestion.country && (
                    <p className="text-xs text-white/70 truncate">
                      {suggestion.city}, {suggestion.country}
                    </p>
                  )}
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}
