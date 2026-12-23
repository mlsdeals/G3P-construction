/**
 * The G3P mark, redrawn as vector paths from public/g3p-wordmark.png so it can
 * be chrome and gold on obsidian. Inline SVG: it paints with the HTML, with no
 * image request to wait for.
 */
export default function Logo({ className = "" }: { className?: string }) {
  return (
    <svg viewBox="215 36 1321 349" role="img" aria-label="G3P Construction" className={className}>
      <g fill="#F4F5F6">
        <path d="M713 36H405C292 36 215 118 215 204C215 302 292 381 405 381H620V355H405C308 355 248 288 248 202C248 128 308 62 405 62H685Z" />
        <path d="M487 197H693V384H662V223H456Z" />
        <path d="M1129 36H1425C1492 36 1536 80 1536 136C1536 192 1492 236 1430 236H1202V210H1425C1472 210 1504 178 1504 138C1504 96 1472 63 1420 63H1160V384H1129Z" />
      </g>
      <g fill="#C8A56A">
        <path d="M748 36H1087L907 175H853L996 64H748Z" />
        <path d="M792 196H990C1048 196 1089 238 1089 290C1089 344 1046 384 980 384H712L741 355H975C1022 355 1051 326 1051 289C1051 251 1022 223 975 223H758Z" />
      </g>
    </svg>
  );
}
