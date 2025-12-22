import { MapContainer, TileLayer, Marker, Popup, Polyline } from 'react-leaflet';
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

// 🧭 TU RUTA MANUAL
const manualRoute = [
  [20.96737, -89.592586],
  [20.96780, -89.591900],
  [20.96820, -89.591200],
  [20.96890, -89.590400],
  [20.96940, -89.589600],
];

const defaultPosition = manualRoute[0];

function Home() {
  return (
    <>
      <Siderbar />

      <section id="content">
        <NAVbar />

        <main>
          <div className="head-title">
            <h1>Ruta manual</h1>
          </div>

          <div className="div-principal" style={{ height: '450px' }}>
            <MapContainer
              center={defaultPosition}
              zoom={16}
              style={{ height: '100%', width: '100%' }}
            >
              <TileLayer
                attribution="&copy; OpenStreetMap contributors"
                url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
              />

              {/* 🟦 RUTA */}
              <Polyline
                positions={manualRoute}
                pathOptions={{
                  color: 'blue',
                  weight: 5
                }}
              />

              {/* 🟢 INICIO */}
              <Marker position={manualRoute[0]}>
                <Popup>Inicio</Popup>
              </Marker>

              {/* 🔴 FIN */}
              <Marker position={manualRoute[manualRoute.length - 1]}>
                <Popup>Fin</Popup>
              </Marker>
            </MapContainer>
          </div>
        </main>
      </section>
    </>
  );
}

export default Home;
