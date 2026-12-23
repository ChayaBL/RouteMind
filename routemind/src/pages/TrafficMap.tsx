
import {
  MapContainer,
  TileLayer,
  CircleMarker,
  Popup,
} from "react-leaflet";

import {
  MapPin,
  Activity,
  Info,
} from "lucide-react";

const trafficPoints = [
  {
    name: "MG Road",
    position: [12.9758, 77.6066] as [number, number],
    speed: 25,
    status: "High Congestion",
    color: "#fb923c",
  },
  {
    name: "Indiranagar",
    position: [12.9784, 77.6408] as [number, number],
    speed: 42,
    status: "Moderate Traffic",
    color: "#facc15",
  },
  {
    name: "Jayanagar",
    position: [12.9250, 77.5838] as [number, number],
    speed: 55,
    status: "Low Congestion",
    color: "#4ade80",
  },
  {
    name: "Hebbal",
    position: [13.0358, 77.5970] as [number, number],
    speed: 20,
    status: "High Congestion",
    color: "#fb923c",
  },
];

export default function TrafficMap() {
  return (
    <div className="traffic-map-page">

      <div className="page-heading">
        <div>
          <h2>Traffic Intelligence Map</h2>
          <p>
            Explore traffic monitoring locations across Bengaluru.
          </p>
        </div>

        <span className="demo-label">
          DEMONSTRATION DATA
        </span>
      </div>

      <div className="map-summary">
        <div className="map-info-card">
          <MapPin size={20} />
          <div>
            <strong>4</strong>
            <span>Demo locations</span>
          </div>
        </div>

        <div className="map-info-card">
          <Activity size={20} />
          <div>
            <strong>Monitoring</strong>
            <span>Sample traffic points</span>
          </div>
        </div>
      </div>

      <div className="map-panel">

        <div className="map-panel-header">
          <div>
            <h3>Bengaluru Traffic Network</h3>
            <p>Interactive geographical view</p>
          </div>

          <span className="map-live-label">DEMO MAP</span>
        </div>

        <div className="map-wrapper">
          <MapContainer
            center={[12.9716, 77.5946]}
            zoom={12}
            scrollWheelZoom={true}
            className="traffic-leaflet-map"
          >

            <TileLayer
              attribution='&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
              url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
            />

            {trafficPoints.map((point) => (
              <CircleMarker
                key={point.name}
                center={point.position}
                radius={10}
                pathOptions={{
                  color: point.color,
                  fillColor: point.color,
                  fillOpacity: 0.8,
                  weight: 2,
                }}
              >
                <Popup>
                  <strong>{point.name}</strong>
                  <br />
                  Speed: {point.speed} km/h
                  <br />
                  Status: {point.status}
                  <br />
                  <small>Demonstration value</small>
                </Popup>
              </CircleMarker>
            ))}

          </MapContainer>
        </div>

        <div className="map-legend">
          <span><i className="legend-dot high" /> High congestion</span>
          <span><i className="legend-dot moderate" /> Moderate traffic</span>
          <span><i className="legend-dot low" /> Low congestion</span>
        </div>

      </div>

      <div className="map-note">
        <Info size={17} />
        <p>
          All traffic speeds and congestion statuses are illustrative.
          Map markers are demonstration locations, not live sensor readings.
        </p>
      </div>

    </div>
  );
}
