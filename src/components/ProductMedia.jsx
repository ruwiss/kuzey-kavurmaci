const photoUrl = (name) => `${import.meta.env.BASE_URL}img/${name}.jpg`

/**
 * Ürün fotoğrafı. `label` verilirse görsel o adla duyurulur; verilmezse süs sayılır.
 */
export default function ProductMedia({ media, label }) {
  return (
    <div className="media" role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <img src={photoUrl(media.photo)} alt="" width="800" height="1000" loading="lazy" decoding="async" />
    </div>
  )
}
