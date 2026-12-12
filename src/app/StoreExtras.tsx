import { brands, gardenFeatures } from './content'
import { CampaignCard } from './Showcase'

export function Garden() {
  return (
    <div className="wrap garden">
      {gardenFeatures.map((feature) => (
        <CampaignCard key={feature.id} id={feature.id} kind={feature.id} campaign={feature} />
      ))}
    </div>
  )
}

export function Brands() {
  return (
    <section className="wrap brands" id="marcas">
      <p className="kicker">
        <span className="line" /> Na Agroelho
      </p>
      <h2>Marcas que você encontra aqui</h2>
      <ul>
        {brands.map(([file, name]) => (
          <li key={file}>
            <img src={`/img/marcas/${file}.webp`} alt={name} loading="lazy" />
          </li>
        ))}
      </ul>
    </section>
  )
}
