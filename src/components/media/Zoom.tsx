/** A photograph's own button: opens it at full size in the page's PhotoViewer. Lies over the picture. */
export default function Zoom({ src, width, height, alt, caption }: { src: string; width: number; height: number; alt: string; caption?: string }) {
  return <button type="button" className="zoom" data-zoom={src} data-w={width} data-h={height} data-caption={caption ?? alt} data-cursor="View" aria-label={`View larger: ${alt}`} />;
}
