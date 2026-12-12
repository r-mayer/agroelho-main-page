import { Brand } from './Brand'
import { brands, campaigns, gardenFeatures, instagram, sectors, services, whatsapp } from './content'
import { Icon } from './icons'
import { Menu, Slider } from './controls'
import './v3.css'

function Stamp() {
  return (
    <svg className="stamp3" viewBox="0 0 120 120" aria-label="Desde 1994" role="img">
      <path
        fill="currentColor"
        d={
          Array.from({ length: 18 }, (_, i) => {
            const point = (n: number, r: number) => [60 + r * Math.cos((n * Math.PI) / 9), 60 + r * Math.sin((n * Math.PI) / 9)].join(' ')
            return (i === 0 ? 'M' + point(0, 54) : '') + 'Q' + point(i + 0.5, 65) + ' ' + point(i + 1, 54)
          }).join('') + 'Z'
        }
      />
      <circle cx="60" cy="60" r="49" stroke="white" strokeWidth="1.5" fill="none" />
      <g fill="white" textAnchor="middle" fontWeight="1000">
        <text x="61" y="41" fontSize="13" letterSpacing="2">
          DESDE
        </text>
        <text x="59" y="73" fontSize="34" letterSpacing="-2">
          1994
        </text>
        <path d="M60 96C36 81 56 75 60 83C65 75 84 81 60 96" />
      </g>
    </svg>
  )
}

export default function Page() {
  const delivery = campaigns.delivery
  return (
    <div className="v3" id="inicio">
      <header className="bound3 head3">
        <a href="#inicio" className="vlogo" aria-label="Agroelho Pet Center, início">
          <Brand />
        </a>
        <Menu />
        <a href={instagram} className="ig3" aria-label="Instagram da Agroelho">
          <Icon name="ig" size={24} />
        </a>
        <a href={whatsapp} className="pill3">
          <Icon name="wa" size={21} />
          WhatsApp
        </a>
      </header>
      <main>
        <section className="sun3">
          <div className="bound3 intro3">
            <div className="copy3">
              <a href="#loja" className="tag3">
                <Icon name="pin" size={18} /> Vitória, ES
              </a>
              <h1>
                O melhor lugar
                <br />
                para{' '}
                <span>
                  seu pet.
                  <svg viewBox="0 0 300 22" aria-hidden="true">
                    <path fill="currentColor" d="M4 16Q125 -10 288 9Q309 14 291 16Q130 6 7 22Q-2 21 4 16" />
                  </svg>
                </span>
              </h1>
              <p>Pet shop, banho e tosa, farmácia e consultório veterinário. Há mais de 30 anos na vida dos pets de Vitória.</p>
              <div className="ctas3">
                <a href={whatsapp} className="pill3">
                  <Icon name="wa" size={23} />
                  Falar no WhatsApp
                </a>
                <a href="#servicos">
                  Ver serviços <span>↓</span>
                </a>
              </div>
            </div>
            <div className="pets3">
              <img src="/img/dupla-v3.webp" alt="Golden retriever de bandana vermelha e gato tigrado" fetchPriority="high" />
              <Stamp />
              <svg className="rays3" viewBox="0 0 80 80" aria-hidden="true">
                <path d="M8 26L36 48 M51 6L59 35 M5 67L26 68" />
              </svg>
              <svg className="love3" viewBox="0 0 80 80" aria-hidden="true">
                <path d="M37 68 C-19 21 14 -5 37 33 C62 -8 103 24 37 68Z" />
              </svg>
            </div>
          </div>
          <svg className="wave3" viewBox="0 0 1440 60" preserveAspectRatio="none" aria-hidden="true">
            <path fill="var(--paper)" d="M0 28 Q170 -2 390 26 T865 29 T1240 26 T1440 18 V60H0Z" />
          </svg>
        </section>
        <div className="bound3">
          <section className="delivery3" id="delivery">
            <img src={'/img/' + delivery.image + '.webp'} alt={delivery.alt} />
            <div>
              <strong className="tag3">
                <Icon name="paw" />
                {delivery.label}
              </strong>
              <h2>Entrega rápida na Grande Vitória</h2>
              <p>Envie sua lista e consulte o prazo para o seu bairro.</p>
              <a className="pill3" href={whatsapp}>
                {delivery.action} →
              </a>
            </div>
          </section>
          <section className="block3" id="servicos">
            <h2>O que você encontra aqui</h2>
            <div className="grid3 services3">
              {services.map((s) => (
                <a href={s.whatsapp ?? whatsapp} key={s.id}>
                  <img loading="lazy" src={'/img/' + s.id + '.webp'} alt="" />
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                  <strong>{s.action} →</strong>
                </a>
              ))}
            </div>
          </section>
          <Slider />
          <section className="block3" id="setores">
            <h2>Setores da loja</h2>
            <div className="grid3 sectors3">
              {sectors.map((s) => (
                <article key={s.name}>
                  <img loading="lazy" src={'/img/' + s.image + '.webp'} alt="" />
                  <h3>{s.name}</h3>
                  <p>{s.items}</p>
                </article>
              ))}
            </div>
          </section>
          <div className="garden3">
            {gardenFeatures.map((s) => (
              <section id={s.id} key={s.id}>
                <img loading="lazy" src={'/img/' + s.image + '.webp'} alt={s.alt} />
                <div>
                  <strong className="tag3">{s.label}</strong>
                  <h2>{s.title}</h2>
                  <p>{s.copy}</p>
                  <a href={whatsapp}>{s.action} →</a>
                </div>
              </section>
            ))}
          </div>
          <Slider history />
          <section className="visit3" id="loja">
            <div>
              <h2>Visite a Agroelho</h2>
              <p>
                <Icon name="pin" />
                Av. Maruípe, 1530 · Vitória, ES
              </p>
              <p>
                <Icon name="clock" />
                Segunda a sexta, das 8h às 18h
                <br />
                Sábado, das 8h às 12h
              </p>
              <p>
                <Icon name="phone" />
                (27) 3325-9042 · (27) 3227-4053
              </p>
              <a className="pill3" href={whatsapp}>
                <Icon name="wa" />
                Falar com a loja
              </a>
            </div>
            <iframe
              title="Localização da Agroelho"
              loading="lazy"
              src="https://www.google.com/maps?q=Agroelho+Pet+Center%2C+Av.+Maru%C3%ADpe%2C+1530%2C+Vit%C3%B3ria%2C+ES%2C+Brasil&hl=pt-BR&z=17&output=embed"
            />
          </section>
          <section className="feed3">
            <a href={instagram}>
              <Icon name="ig" size={28} />
              @agroelhopetcenter
            </a>
            {['laco', 'gato', 'oculos'].map((id) => (
              <a key={id} href={instagram} aria-label="Agroelho no Instagram">
                <img loading="lazy" src={'/img/' + id + '.webp'} alt="" />
              </a>
            ))}
          </section>
          <section className="block3" id="marcas">
            <h2>Marcas que você encontra aqui</h2>
            <div className="logos3">
              {brands.map(([id, name]) => (
                <img key={id} src={'/img/marcas/' + id + '.webp'} loading="lazy" alt={name} />
              ))}
            </div>
          </section>
        </div>
      </main>
      <footer>
        <div className="bound3">
          <a href="#inicio" className="vlogo" aria-label="Agroelho Pet Center, início">
            <Brand />
          </a>
          <a href="#loja">Av. Maruípe, 1530 · Vitória, ES</a>
          <a href={instagram}>Instagram</a>
          <a href={whatsapp}>WhatsApp</a>
        </div>
      </footer>
      <a href={whatsapp} className="float3" aria-label="Conversar no WhatsApp">
        <Icon name="wa" size={32} />
      </a>
    </div>
  )
}
