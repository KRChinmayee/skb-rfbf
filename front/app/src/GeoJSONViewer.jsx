import { useEffect, useState } from 'react'
import { MapContainer, TileLayer, GeoJSON as GeoJSONLayer } from 'react-leaflet'
import L from 'leaflet'
import 'leaflet/dist/leaflet.css'
import './GeoJSONViewer.css'

function GeoJSONViewer({ fileName }) {
  const [geoData, setGeoData] = useState(null)
  const [error, setError] = useState(null)
  const [loading, setLoading] = useState(false)
  const [bounds, setBounds] = useState(null)

  useEffect(() => {
    if (!fileName) {
      setGeoData(null)
      setBounds(null)
      return
    }

    setLoading(true)
    setError(null)

    // Fetch GeoJSON from backend API
    fetch(`http://127.0.0.1:8000/api/v1/network/getgeojson?name=${encodeURIComponent(fileName)}`)
      .then((response) => {
        if (!response.ok) {
          throw new Error(`Failed to load ${fileName}`)
        }
        return response.json()
      })
      .then((response) => {
        // Extract GeoJSON data from message field and parse it
        let geoJsonData
        try {
          geoJsonData = typeof response.message === 'string' 
            ? JSON.parse(response.message) 
            : response.message
        } catch (e) {
          throw new Error('Invalid GeoJSON data received from server')
        }

        setGeoData(geoJsonData)
        
        // Calculate bounds from GeoJSON
        try {
          const layer = L.geoJSON(geoJsonData)
          setBounds(layer.getBounds())
        } catch (e) {
          console.warn('Could not calculate bounds:', e)
        }
        
        setLoading(false)
      })
      .catch((err) => {
        setError(err.message)
        setLoading(false)
      })
  }, [fileName])

  if (!fileName) {
    return <div className="geojson-viewer">Please provide a GeoJSON file name</div>
  }

  if (loading) {
    return <div className="geojson-viewer">Loading {fileName}...</div>
  }

  if (error) {
    return <div className="geojson-viewer error">Error: {error}</div>
  }

  if (!geoData) {
    return <div className="geojson-viewer">No GeoJSON data loaded</div>
  }

  return (
    <div className="geojson-viewer">
      <h3>{fileName}</h3>
      <MapContainer
        center={bounds ? bounds.getCenter() : [0, 0]}
        zoom={bounds ? undefined : 2}
        bounds={bounds}
        style={{ height: '500px', width: '100%' }}
      >
        <TileLayer
          url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png"
          attribution='&copy; OpenStreetMap contributors'
        />
        {geoData && <GeoJSONLayer data={geoData} />}
      </MapContainer>
    </div>
  )
}

export default GeoJSONViewer
