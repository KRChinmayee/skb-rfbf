# GeoJSON Viewer Component

A React component that renders GeoJSON files on an interactive map using Leaflet. Fetches data from the backend API endpoint.

## API Endpoint

The component fetches GeoJSON data from:
```
GET http://127.0.0.1:8000/api/v1/network/getgeojson?name={fileName}
```

**Response Format:**
```json
{
  "message": "<geojson_string>",
  "status": 200
}
```

The `message` field contains the GeoJSON data as a string, which is parsed by the component.

## Features

- Fetch GeoJSON files from backend API
- Interactive map with zoom and pan controls
- Automatic bounds calculation to fit all features
- Support for all GeoJSON geometry types (Point, LineString, Polygon, etc.)
- Error handling for invalid or missing files
- Loading states

## Usage

### Basic Usage

Import the component and pass a filename:

```jsx
import GeoJSONViewer from './GeoJSONViewer'

function App() {
  return (
    <GeoJSONViewer fileName="export-nodes-v0.1.0.geojson" />
  )
}
```

### With State Management

Allow users to input the filename:

```jsx
import { useState } from 'react'
import GeoJSONViewer from './GeoJSONViewer'

function App() {
  const [geoFileName, setGeoFileName] = useState('')

  return (
    <div>
      <input
        type="text"
        placeholder="Enter GeoJSON filename"
        value={geoFileName}
        onChange={(e) => setGeoFileName(e.target.value)}
      />
      <GeoJSONViewer fileName={geoFileName} />
    </div>
  )
}
```

## Props

| Prop | Type | Required | Description |
|------|------|----------|-------------|
| `fileName` | string | Yes | Name of the GeoJSON file to fetch from the backend (e.g., `"export-nodes-v0.1.0.geojson"`) |

## Example GeoJSON Response

The backend should return GeoJSON data in the following format:

```json
{
  "message": "{\"type\":\"FeatureCollection\",\"features\":[...]}",
  "status": 200
}
```

## Dependencies

- `leaflet`: Map library
- `react-leaflet`: React wrapper for Leaflet
- `react`: UI library

These are automatically installed and included in the project.

## Map Features

- **Base Map**: OpenStreetMap tiles
- **Zoom Controls**: Zoom in/out buttons
- **Fit Bounds**: Map automatically zooms to fit all GeoJSON features
- **Height**: Fixed 500px (customizable via CSS)

## Styling

The component can be customized by modifying `GeoJSONViewer.css`:

- `.geojson-viewer`: Main container
- `.geojson-viewer h3`: Title styling
- `.leaflet-container`: Map styling
- `.leaflet-popup-content`: Popup styling

