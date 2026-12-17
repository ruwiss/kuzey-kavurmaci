export default function Hero({ onCategory }) {
  return (
    <section className="hero" id="top">
      <div className="container hero-grid">
        <div className="hero-copy">
          <p className="eyebrow">Kadıköy’de küçük parti kavrum</p>
          <h1>Salı ve cuma kavuruyoruz.</h1>
          <p className="hero-lead">
            Üreticisini tanıdığımız çekirdekleri küçük partiler halinde kavuruyor, tazeliğini kaybetmeden kapınıza gönderiyoruz.
          </p>
          <button type="button" className="button button-large" onClick={() => onCategory('Çekirdek Kahve')}>
            Kahveleri Keşfet
          </button>
          <ul className="hero-meta">
            <li>Taze kavrum</li>
            <li>48 saat içinde kargoda</li>
            <li>2014’ten beri Kadıköy’de</li>
          </ul>
        </div>
        <div className="hero-photo">
          <img src={`${import.meta.env.BASE_URL}img/kavurma.jpg`} alt="Soğutma tepsisinde karıştırılan taze kavrulmuş kahve çekirdekleri" width="1400" height="1100" />
        </div>
      </div>
    </section>
  )
}
