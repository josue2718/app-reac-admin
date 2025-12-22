import { useEffect, useState } from 'react';
import { HubConnectionBuilder } from '@microsoft/signalr';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline,
  useMap
} from 'react-leaflet';
import L from 'leaflet';

// ================= FIX ICONOS LEAFLET =================
delete L.Icon.Default.prototype._getIconUrl;
L.Icon.Default.mergeOptions({
  iconRetinaUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon-2x.png',
  iconUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-icon.png',
  shadowUrl:
    'https://unpkg.com/leaflet@1.9.4/dist/images/marker-shadow.png',
});

const defaultPosition = [20.96737, -89.592586];
const MAX_POINTS = 500;

// 🔄 COMPONENTE PARA RECENTRAR
function RecenterMap({ position }) {
  const map = useMap();

  useEffect(() => {
    if (position) {
      map.setView(position, 16, { animate: true });
    }
  }, [position, map]);

  return null;
}

function Home() {

  const [units, setUnits] = useState({});
  const [searchId, setSearchId] = useState('');
  const [activeId, setActiveId] = useState('');

  // ================= SIGNALR =================
  useEffect(() => {
    const connection = new HubConnectionBuilder()
      .withUrl(`${import.meta.env.VITE_API_URL}/gpsHub`)
      .withAutomaticReconnect()
      .build();

    connection.start()
      .then(() => console.log('✅ SignalR conectado'))
      .catch(err => console.error('❌ Error SignalR:', err));

    connection.on('ReceiveLocation', (unitId, lat, lng) => {
      setUnits(prev => {
        const prevUnit = prev[unitId];
        const newPoint = [lat, lng];

        return {
          ...prev,
          [unitId]: {
            position: newPoint,
            path: prevUnit
              ? [...prevUnit.path, newPoint].slice(-MAX_POINTS)
              : [newPoint]
          }
        };
      });
    });

    return () => connection.stop();
  }, []);

  // ================= BUSCAR ID =================
  const handleSearch = () => {
    if (units[searchId]) {
      setActiveId(searchId);
    } else {
      alert('❌ No existe esa unidad aún');
    }
  };

  const currentPosition =
    activeId && units[activeId]
      ? units[activeId].position
      : defaultPosition;

  const selectedPath =
    activeId && units[activeId]
      ? units[activeId].path
      : [];

  return (
    <>
      <h1>Seguimiento GPS</h1>

      <div style={{ marginBottom: '10px' }}>
        <input
          type="text"
          placeholder="ID de la unidad"
          value={searchId}
          onChange={(e) => setSearchId(e.target.value)}
        />
        <button onClick={handleSearch}>Buscar</button>
      </div>

      <div style={{ height: '450px', width: '800px' }}>
        <MapContainer
          center={defaultPosition}
          zoom={16}
          style={{ height: '100%', width: '100%' }}
        >
          <TileLayer
            attribution="&copy; OpenStreetMap"
            url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          />

          {/* 🔄 RECENTRAR AUTOMÁTICO */}
          <RecenterMap position={currentPosition} />

          {selectedPath.length > 1 && (
            <Polyline
              positions={selectedPath}
              pathOptions={{ color: 'blue', weight: 5 }}
            />
          )}

          {activeId && units[activeId] && (
            <Marker position={currentPosition}>
              <Popup>Unidad: {activeId}</Popup>
            </Marker>
          )}
        </MapContainer>
      </div>
    </>
  );
}

export default Home;
