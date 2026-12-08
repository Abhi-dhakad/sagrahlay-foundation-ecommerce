import { DetectedLocation } from '../types/store';

export async function detectBrowserLocation(): Promise<DetectedLocation> {
  if (typeof window === 'undefined' || !('geolocation' in navigator)) {
    return {
      city: '',
      area: '',
      region: '',
      country: '',
      postalCode: '',
      formattedAddress: '',
      status: 'unavailable',
      errorMessage: 'Geolocation is not supported in this browser.',
    };
  }

  try {
    const position = await new Promise<GeolocationPosition>((resolve, reject) => {
      navigator.geolocation.getCurrentPosition(resolve, reject, {
        enableHighAccuracy: true,
        timeout: 9000,
        maximumAge: 60000,
      });
    });

    const { latitude, longitude } = position.coords;

    try {
      const controller = new AbortController();
      const timeoutId = window.setTimeout(() => controller.abort(), 5000);
      const res = await fetch(
        `https://nominatim.openstreetmap.org/reverse?format=jsonv2&lat=${encodeURIComponent(
          latitude
        )}&lon=${encodeURIComponent(longitude)}&addressdetails=1`,
        {
          signal: controller.signal,
          headers: { Accept: 'application/json' },
        }
      );
      window.clearTimeout(timeoutId);

      if (res.ok) {
        const data = await res.json();
        const addr = data.address || {};
        const area =
          addr.suburb ||
          addr.neighbourhood ||
          addr.road ||
          addr.village ||
          '';
        const city =
          addr.city ||
          addr.town ||
          addr.state_district ||
          addr.county ||
          '';
        const region = addr.state || '';
        const country = addr.country || '';
        const postalCode = addr.postcode || '';

        const parts = [area, city, region, postalCode].filter(Boolean);
        return {
          city,
          area,
          region,
          country,
          postalCode,
          formattedAddress: parts.join(', ') || data.display_name || `${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
          latitude,
          longitude,
          status: 'resolved',
        };
      }
    } catch {
      // Fallback to verified GPS coordinates if reverse lookup is unavailable
    }

    return {
      city: 'Current GPS Pin',
      area: `${latitude.toFixed(4)}° N, ${longitude.toFixed(4)}° E`,
      region: '',
      country: '',
      postalCode: '',
      formattedAddress: `GPS Coordinates: ${latitude.toFixed(4)}, ${longitude.toFixed(4)}`,
      latitude,
      longitude,
      status: 'resolved',
    };
  } catch (err) {
    const geoErr = err as GeolocationPositionError | undefined;
    const message =
      geoErr?.code === 1
        ? 'Location permission was declined. Allow location access or enter your city manually.'
        : 'Unable to detect GPS coordinates right now. You can retry or enter your city below.';

    return {
      city: '',
      area: '',
      region: '',
      country: '',
      postalCode: '',
      formattedAddress: '',
      status: 'unavailable',
      errorMessage: message,
    };
  }
}
