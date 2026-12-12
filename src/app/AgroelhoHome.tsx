import { ProductGallery } from './ProductGallery'
import { Garden, Brands } from './StoreExtras'
import { Campaign, Sectors } from './Showcase'
import { History } from './History'
import { Icon } from './icons'
import { whatsapp, instagram, services } from './content'

function Contact({ children }: { children: React.ReactNode }) {
  return (
    <a className="button" href={whatsapp} target="_blank" rel="noreferrer">
      <Icon name="wa" size={19} />
      {children}
    </a>
  )
}
function Brand() {
  return (
    <span className="brand" aria-label="Agroelho Pet Center">
      <b>
        AGR
        <Icon name="paw" />
        ELHO
      </b>
      <small>PET CENTER</small>
    </span>
  )
}
export default function AgroelhoHome() {
  return (
    <>
      <a className="skip" href="#principal">
        Ir para o conteúdo
      </a>
      <header className="wrap">
        <div className="mast">
          <span className="mast-note">
            <Icon name="pin" size={16} /> Vitória, Espírito Santo
          </span>
          <a href="#" className="home" aria-label="Agroelho, início">
            <Brand />
          </a>
          <a className="social mast-note" href={instagram} target="_blank" rel="noreferrer">
            <Icon name="ig" size={16} />
            @agroelhopetcenter
          </a>
        </div>
        <nav aria-label="Navegação principal">
          <div className="navlinks">
            <a href="#produtos">Produtos</a>
            <a href="#servicos">Serviços</a>
            <a href="#historia">Nossa história</a>
            <a href="#loja">Onde estamos</a>
          </div>
          <Contact>Falar com a loja</Contact>
        </nav>
      </header>
      <main id="principal">
        <section className="hero wrap">
          <div className="intro">
            <p className="kicker">
              <span className="line" /> O PET CENTER DE VITÓRIA
            </p>
            <h1>
              O melhor lugar
              <br />
              para <em>seu pet.</em>
            </h1>
            <p className="lead">
              Desde 1994, a Agroelho faz parte da vida de quem tem pet em Vitória. Do banho à ração que chega em casa, conte com a gente.
            </p>
            <div className="hero-actions">
              <Contact>Chamar no WhatsApp</Contact>
              <a className="under" href="#produtos">
                Explorar produtos
              </a>
            </div>
            <div className="rating">
              <span aria-label="5 estrelas" className="stars">
                ★★★★★
              </span>
              <strong>4,7</strong>
              <span className="bar" />
              440 avaliações no Google
            </div>
          </div>
          <figure className="hero-photo">
            <div className="picture">
              <img src="/img/hero.webp" alt="Golden retriever com bandana vermelha, a cor da Agroelho" fetchPriority="high" />
              <div className="seal">
                <span>AGROELHO</span>
                <Icon name="paw" size={27} />
                <b>DESDE 1994</b>
              </div>
            </div>
            <figcaption>
              <span>Agroelho Pet Center</span>
              <span>Vitória • ES</span>
            </figcaption>
          </figure>
        </section>
        <Campaign kind="delivery" />
        <section id="servicos" className="services wrap">
          <div className="section-title">
            <div>
              <p className="kicker">
                <span className="line" /> Nossos serviços
              </p>
              <h2>O que você encontra aqui</h2>
            </div>
            <span className="heading-rule" />
          </div>
          <div className="cards">
            {services.map((s) => (
              <article key={s.id} className={'card ' + s.id}>
                <img src={'/img/' + s.id + '.webp'} alt="" loading="lazy" />
                <div>
                  <h3>{s.title}</h3>
                  <p>{s.copy}</p>
                  <a href={s.whatsapp ?? whatsapp} target="_blank" rel="noreferrer">
                    <Icon name="wa" size={16} />
                    {s.action}
                  </a>
                </div>
              </article>
            ))}
          </div>
        </section>
        {/* Vitrine temporariamente pausada. Para reativar, importe FeaturedProducts de Showcase. */}
        {/* <FeaturedProducts /> */}
        <Sectors />
        <ProductGallery />
        <Garden />
        <History />
        <section className="wrap visit" id="loja">
          <div>
            <p className="kicker">
              <span className="line" /> Onde estamos
            </p>
            <h2>Venha à Agroelho.</h2>
            <p className="lead">Passe na loja com seu pet. Se preferir receber em casa, fale com a gente pelo WhatsApp.</p>
            <Contact>Conversar com a loja</Contact>
          </div>
          <address>
            <div>
              <Icon name="pin" />
              <span>
                <b>Nosso endereço</b>Av. Maruípe, 1530 · Vitória, ES
              </span>
            </div>
            <div>
              <Icon name="clock" />
              <span>
                <b>Horário de atendimento</b>Segunda a sexta, das 8h às 18h
                <br />
                Sábado, das 8h às 12h
              </span>
            </div>
            <div>
              <Icon name="phone" />
              <span>
                <b>Telefones da loja</b>(27) 3325-9042 · (27) 3227-4053
              </span>
            </div>
          </address>
          <iframe
            className="store-map"
            title="Mapa da Agroelho Pet Center na Avenida Maruípe, 1530, Vitória"
            src="https://www.google.com/maps?q=Agroelho+Pet+Center%2C+Av.+Maru%C3%ADpe%2C+1530%2C+Vit%C3%B3ria%2C+ES%2C+Brasil&hl=pt-BR&z=17&output=embed"
            width="1200"
            height="320"
            loading="lazy"
            allowFullScreen
            referrerPolicy="strict-origin-when-cross-origin"
          />
        </section>
        <section className="feed wrap">
          <div className="section-title">
            <div>
              <p className="kicker">
                <Icon name="ig" size={16} /> Instagram
              </p>
              <h2>Quem passa por aqui</h2>
            </div>
            <a className="under" href={instagram} target="_blank" rel="noreferrer">
              @agroelhopetcenter
            </a>
          </div>
          <div className="gallery">
            {[
              ['laco', 'Cachorrinho com laço colorido'],
              ['gato', 'Gato com roupa lilás na loja'],
              ['oculos', 'Yorkshire com óculos escuros'],
            ].map(([id, alt]) => (
              <a key={id} href={instagram} target="_blank" rel="noreferrer" aria-label={'Ver Agroelho no Instagram: ' + alt}>
                <img src={'/img/' + id + '.webp'} alt={alt} loading="lazy" />
              </a>
            ))}
          </div>
        </section>
        <Brands />
      </main>
      <footer>
        <div className="wrap">
          <Brand />
          <p>Av. Maruípe, 1530 · Vitória, ES</p>
          <a href={instagram}>Instagram</a>
          <a href={whatsapp}>WhatsApp</a>
        </div>
      </footer>
      <a
        className="floating-whatsapp"
        href={whatsapp}
        target="_blank"
        rel="noreferrer"
        aria-label="Conversar com a Agroelho pelo WhatsApp"
        title="Conversar pelo WhatsApp"
      >
        <Icon name="wa" size={31} />
      </a>
    </>
  )
}
