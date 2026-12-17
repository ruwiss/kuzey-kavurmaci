const photoUrl = (name) => `${import.meta.env.BASE_URL}img/${name}.jpg`

/**
 * Ürün görseli: ekipman ve aksesuarda fotoğraf, kahvede fotoğraf üzerine ambalaj etiketi.
 * `label` verilirse görsel o adla duyurulur; verilmezse süs sayılır.
 */
export default function ProductMedia({ media, label, compact = false }) {
  const bag = media.label

  return (
    <div className={compact ? 'media media-compact' : 'media'} role={label ? 'img' : undefined} aria-label={label} aria-hidden={label ? undefined : true}>
      <img src={photoUrl(media.photo)} alt="" width="800" height="1000" loading="lazy" decoding="async" />
      {bag && (
        <div className="bag-label" style={{ '--label': bag.color, '--label-ink': bag.ink }} aria-hidden="true">
          {!compact && (
            <>
              <span className="bag-brand">
                <span>Kuzey Kavurmacı</span>
                <span>250 g</span>
              </span>
              <span className="bag-name">{bag.name}</span>
              <span className="bag-country">{bag.country}</span>
            </>
          )}
        </div>
      )}
    </div>
  )
}
