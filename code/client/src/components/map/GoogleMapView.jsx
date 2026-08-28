import React, { useState, useMemo, useRef, useCallback } from 'react';
import { useJsApiLoader, GoogleMap, OverlayView, OverlayViewF, InfoWindowF } from '@react-google-maps/api';
import { MapContainer, TileLayer, Marker, Popup, useMapEvents } from 'react-leaflet';
import L from 'leaflet';
import 'leaflet/dist/leaflet.css';
import { MapPin, ExternalLink } from 'lucide-react';
import { Link } from 'react-router-dom';
import './GoogleMapView.css';

const mapContainerStyle = {
  width: '100%',
  height: '100%',
  minHeight: '500px'
};

const defaultCenter = {
  lat: 37.7749,
  lng: -122.4194
};

const mapOptions = {
  disableDefaultUI: false,
  zoomControl: true,
  streetViewControl: false,
  mapTypeControl: false,
  fullscreenControl: true,
  styles: [
    {
      featureType: 'poi',
      elementType: 'labels',
      stylers: [{ visibility: 'off' }]
    }
  ]
};

// Helper component for Leaflet zoom/pan events
const LeafletBoundsListener = ({ onBoundsChange }) => {
  const map = useMapEvents({
    load: () => {
      const bounds = map.getBounds();
      onBoundsChange?.({
        south: bounds.getSouth(),
        west: bounds.getWest(),
        north: bounds.getNorth(),
        east: bounds.getEast()
      });
    },
    moveend: () => {
      const bounds = map.getBounds();
      onBoundsChange?.({
        south: bounds.getSouth(),
        west: bounds.getWest(),
        north: bounds.getNorth(),
        east: bounds.getEast()
      });
    },
    zoomend: () => {
      const bounds = map.getBounds();
      onBoundsChange?.({
        south: bounds.getSouth(),
        west: bounds.getWest(),
        north: bounds.getNorth(),
        east: bounds.getEast()
      });
    }
  });
  return null;
};

// Custom Leaflet DivIcon generator for interactive price badges
const createLeafletPriceIcon = (price, isRental, isActive) => {
  const formattedPrice = typeof price === 'number' ? price.toLocaleString() : price;
  const suffix = isRental ? '/mo' : '';
  return L.divIcon({
    className: 'custom-leaflet-price-wrapper',
    html: `<div class="map-custom-price-pin ${isActive ? 'active' : ''}">$${formattedPrice}${suffix}</div>`,
    iconSize: [90, 32],
    iconAnchor: [45, 32]
  });
};

export const GoogleMapView = ({
  properties = [],
  activePinId,
  setActivePinId,
  onBoundsChange,
  center = defaultCenter,
  zoom = 12
}) => {
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY || '';
  const mapRef = useRef(null);

  const { isLoaded, loadError } = useJsApiLoader({
    googleMapsApiKey: apiKey,
    id: 'google-map-script'
  });

  const [selectedProp, setSelectedProp] = useState(null);

  // Compute center dynamically from properties
  const computedCenter = useMemo(() => {
    if (properties.length > 0 && properties[0].latitude && properties[0].longitude) {
      return {
        lat: Number(properties[0].latitude),
        lng: Number(properties[0].longitude)
      };
    }
    return center;
  }, [properties, center]);

  const handlePinClick = (prop) => {
    setActivePinId?.(prop.id || prop._id);
    setSelectedProp(prop);
  };

  const handleGoogleMapLoad = useCallback((map) => {
    mapRef.current = map;
  }, []);

  const handleGoogleMapIdle = useCallback(() => {
    if (mapRef.current) {
      const bounds = mapRef.current.getBounds();
      if (bounds && onBoundsChange) {
        const ne = bounds.getNorthEast();
        const sw = bounds.getSouthWest();
        onBoundsChange({
          north: ne.lat(),
          east: ne.lng(),
          south: sw.lat(),
          west: sw.lng()
        });
      }
    }
  }, [onBoundsChange]);

  // If no Google Maps API Key or error loading Google API, use OpenStreetMap Leaflet layer
  if (!apiKey || loadError || !isLoaded) {
    return (
      <div className="google-map-wrapper">
        <MapContainer
          center={[computedCenter.lat, computedCenter.lng]}
          zoom={zoom}
          scrollWheelZoom={true}
          style={{ width: '100%', height: '100%', minHeight: '500px' }}
        >
          <TileLayer
            attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          <LeafletBoundsListener onBoundsChange={onBoundsChange} />

          {properties.map((prop) => {
            const id = prop.id || prop._id;
            const lat = Number(prop.latitude || prop.lat || 37.7749);
            const lng = Number(prop.longitude || prop.lng || -122.4194);
            const isActive = activePinId === id;
            const isRental = prop.status === 'RENTAL' || prop.listingStatus === 'For Rent';

            return (
              <Marker
                key={id}
                position={[lat, lng]}
                icon={createLeafletPriceIcon(prop.price, isRental, isActive)}
                eventHandlers={{
                  click: () => handlePinClick(prop),
                  mouseover: () => setActivePinId?.(id)
                }}
              >
                <Popup>
                  <div className="map-info-window-card">
                    <img src={prop.image || prop.images?.[0]} alt={prop.title || prop.address} />
                    <div className="map-info-window-price">
                      ${typeof prop.price === 'number' ? prop.price.toLocaleString() : prop.price}{isRental ? '/mo' : ''}
                    </div>
                    <div className="map-info-window-title text-truncate">
                      {prop.title || prop.address}
                    </div>
                    <div className="text-muted small mb-2">
                      {prop.beds || 2} bds | {prop.baths || 2} ba | {prop.sqft || 1200} sqft
                    </div>
                    <Link to={`/property/${id}`} className="btn btn-primary btn-sm w-100 d-flex align-items-center justify-content-center gap-1" style={{ backgroundColor: '#006aff' }}>
                      View Property <ExternalLink size={12} />
                    </Link>
                  </div>
                </Popup>
              </Marker>
            );
          })}
        </MapContainer>
      </div>
    );
  }

  return (
    <div className="google-map-wrapper">
      <GoogleMap
        mapContainerStyle={mapContainerStyle}
        center={computedCenter}
        zoom={zoom}
        options={mapOptions}
        onLoad={handleGoogleMapLoad}
        onIdle={handleGoogleMapIdle}
      >
        {properties.map((prop) => {
          const id = prop.id || prop._id;
          const lat = Number(prop.latitude || prop.lat || 37.7749);
          const lng = Number(prop.longitude || prop.lng || -122.4194);
          const isActive = activePinId === id;
          const isRental = prop.status === 'RENTAL' || prop.listingStatus === 'For Rent';

          return (
            <OverlayViewF
              key={id}
              position={{ lat, lng }}
              mapPaneName={OverlayView.OVERLAY_MOUSE_TARGET}
            >
              <div
                className={`map-custom-price-pin ${isActive ? 'active' : ''}`}
                onClick={() => handlePinClick(prop)}
              >
                <MapPin size={12} />
                ${typeof prop.price === 'number' ? prop.price.toLocaleString() : prop.price}{isRental ? '/mo' : ''}
              </div>
            </OverlayViewF>
          );
        })}

        {selectedProp && (
          <InfoWindowF
            position={{
              lat: Number(selectedProp.latitude || selectedProp.lat || 37.7749),
              lng: Number(selectedProp.longitude || selectedProp.lng || -122.4194)
            }}
            onCloseClick={() => setSelectedProp(null)}
          >
            <div className="map-info-window-card">
              <img src={selectedProp.image || selectedProp.images?.[0]} alt={selectedProp.title || selectedProp.address} />
              <div className="map-info-window-price">
                ${typeof selectedProp.price === 'number' ? selectedProp.price.toLocaleString() : selectedProp.price}
                {selectedProp.status === 'RENTAL' || selectedProp.listingStatus === 'For Rent' ? '/mo' : ''}
              </div>
              <div className="map-info-window-title text-truncate">
                {selectedProp.title || selectedProp.address}
              </div>
              <div className="text-muted small mb-2">
                {selectedProp.beds || 2} bds | {selectedProp.baths || 2} ba | {selectedProp.sqft || 1200} sqft
              </div>
              <Link to={`/property/${selectedProp.id || selectedProp._id}`} className="btn btn-primary btn-sm w-100 d-flex align-items-center justify-content-center gap-1" style={{ backgroundColor: '#006aff' }}>
                View Property <ExternalLink size={12} />
              </Link>
            </div>
          </InfoWindowF>
        )}
      </GoogleMap>
    </div>
  );
};

export default GoogleMapView;
