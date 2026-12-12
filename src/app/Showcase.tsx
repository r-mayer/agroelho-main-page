import { campaigns, featuredProducts, sectors, whatsapp } from './content'
import { Icon } from './icons'

export function CampaignCard({ campaign, kind, id }: { campaign: typeof campaigns.cats; kind: string; id?: string }) {
  return (
    <section id={id} className={`wrap campaign campaign-${kind}`} aria-label={campaign.label}>
      <div className="campaign-copy">
        <p className="kicker">{campaign.label}</p>
        <h2>{campaign.title}</h2>
        <p>{campaign.copy}</p>
        <a className="button" href={whatsapp} target="_blank" rel="noreferrer">
          <Icon name="wa" />
          {campaign.action}
        </a>
      </div>
      <img src={`/img/${campaign.image}.webp`} alt={campaign.alt} loading="lazy" />
    </section>
  )
}

export function Campaign({ kind }: { kind: keyof typeof campaigns }) {
  return <CampaignCard kind={kind} campaign={campaigns[kind]} />
}

export function Sectors() {
  return (
    <section className="wrap departments" id="produtos">
      <p className="kicker">
        <span className="line" /> Setores da loja
      </p>
      <h2>Conheça os setores da loja</h2>
      <div className="departments-grid">
        {sectors.map((sector) => (
          <a
            key={sector.name}
            href={sector.target ?? whatsapp}
            target={sector.target ? undefined : '_blank'}
            rel="noreferrer"
            aria-label={
              sector.target
                ? `Conhecer o setor de ${sector.name.toLowerCase()}`
                : `Consultar o setor de ${sector.name.toLowerCase()} pelo WhatsApp`
            }
          >
            <div className="department-picture">
              <img src={`/img/${sector.image}.webp`} alt="" loading="lazy" />
            </div>
            <h3>{sector.name}</h3>
            <p>{sector.items}</p>
          </a>
        ))}
      </div>
    </section>
  )
}

export function FeaturedProducts() {
  return (
    <section className="shelf">
      <div className="wrap">
        <p className="kicker">
          <span className="line" /> Vitrine Agroelho
        </p>
        <div className="section-title">
          <h2>Na prateleira</h2>
          <p>Consulte marcas, tamanhos e valores com a equipe.</p>
        </div>
        <div className="shelf-grid">
          {featuredProducts.map((product) => (
            <article key={product.image}>
              <img src={`/img/${product.image}.webp`} alt={`Imagem ilustrativa de ${product.name.toLowerCase()}`} loading="lazy" />
              <div>
                <small>{product.category}</small>
                <h3>{product.name}</h3>
                <a href={whatsapp} target="_blank" rel="noreferrer" aria-label={`Consultar ${product.name.toLowerCase()} pelo WhatsApp`}>
                  <Icon name="wa" size={16} /> Consultar na loja
                </a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  )
}
