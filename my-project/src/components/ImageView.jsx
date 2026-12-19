export default function ImageView({ content, title }) {

  const w = Number(content?.width)
  const width = Number.isFinite(w) && w >= 10 && w <= 90 ? w : 90
  return (
    <img
      src={content.src}
      alt={title}
      style={{ maxWidth: `${width}vw`}}
      className="max-h-[85vh] object-contain"
    />
  )
}