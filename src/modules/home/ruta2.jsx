import { useEffect, useState } from 'react';
import { HubConnectionBuilder } from '@microsoft/signalr';
import {
  MapContainer,
  TileLayer,
  Marker,
  Popup,
  Polyline
} from 'react-leaflet';
import L from 'leaflet';

import NAVbar from '../../components/nav.jsx';
import Siderbar from '../../components/siderbar.jsx';
import '../../css/style.css';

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

function Home() {
  const [sidebarHidden, setSidebarHidden] = useState(false);

  // 🔹 Estructura:
  // units = {
  //   unidad1: { position: [lat, lng], path: [[lat, lng], ...] }
  // }
  const [units, setUnits] = useState({});
  const [selectedUnit, setSelectedUnit] = useState('');

  // ================= SIGNALR =================
  useEffect(() => {
    const connection = new HubConnectionBuilder()
      .withUrl(`${import.meta.env.VITE_API_URL}/gpsHub`)
      .withAutomaticReconnect()
      .build();

    connection
      .start()
      .then(() => console.log('✅ SignalR conectado'))
      .catch(err => console.error('❌ SignalR error:', err));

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

    return () => {
      connection.stop();
    };
  }, []);

  // ================= SIDEBAR =================
  useEffect(() => {
    setSidebarHidden(localStorage.getItem('sidebarHidden') === 'true');
  }, []);

  useEffect(() => {
    localStorage.setItem('sidebarHidden', sidebarHidden);
  }, [sidebarHidden]);

  useEffect(() => {
    document.title = 'Envios en tiempo real';
  }, []);

  // ================= POSICIÓN Y RUTA =================
  const currentPosition =
    selectedUnit && units[selectedUnit]
      ? units[selectedUnit].position
      : defaultPosition;

  const selectedPath =
    selectedUnit && units[selectedUnit]
      ? units[selectedUnit].path
      : [];

  // ================= UI =================
  return (
    <>
      <Siderbar
        sidebarHidden={sidebarHidden}
        setSidebarHidden={setSidebarHidden}
      />

      <section id="content">
        <NAVbar
          sidebarHidden={sidebarHidden}
          setSidebarHidden={setSidebarHidden}
        />

        <main>
          <div className="head-title">
            <h1>Seguimiento GPS</h1>
          </div>

          {/* 🔽 SELECTOR DE UNIDAD */}
          <div style={{ marginBottom: '10px' }}>
            <select
              value={selectedUnit}
              onChange={(e) => setSelectedUnit(e.target.value)}
            >
              <option value="">Selecciona una unidad</option>
              {Object.keys(units).map(id => (
                <option key={id} value={id}>
                  {id}
                </option>
              ))}
            </select>
          </div>

          {/* 🗺️ MAPA */}
          <div className="div-principal" style={{ height: '450px' }}>
            <MapContainer
              center={currentPosition}
              zoom={16}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* 🟦 RUTA */}
              {selectedPath.length > 1 && (
                <Polyline
                  positions={selectedPath}
                  pathOptions={{
                    color: 'blue',
                    weight: 5
                  }}
                />
              )}

              {/* 🔴 MARCADOR */}
              {selectedUnit && units[selectedUnit] && (
                <Marker position={currentPosition}>
                  <Popup>Unidad: {selectedUnit}</Popup>
                </Marker>
              )}
            </MapContainer>
          </div>
        </main>
      </section>
    </>
  );
}

export default Home;
