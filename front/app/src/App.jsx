import { useState } from 'react'
import GeoJSONViewer from './GeoJSONViewer'
import './App.css'

function App() {
  const [geoFileName, setGeoFileName] = useState('')

  return (
    <div className="app-container">
      <h1>GeoJSON Viewer</h1>
      <div className="geojson-section">
        <input
          type="text"
          placeholder="Enter GeoJSON filename (e.g., export-nodes-v0.1.0.geojson)"
          value={geoFileName}
          onChange={(e) => setGeoFileName(e.target.value)}
          className="geojson-input"
        />
        <GeoJSONViewer fileName={geoFileName} />
      </div>
    </div>
  )
}

export default App