declare module 'mapbox-gl-classic' {
  import type mapboxgl from 'mapbox-gl'
  const renderer: Pick<typeof mapboxgl, 'Map'|'NavigationControl'|'Marker'>
  export default renderer
}
