
import "./about.css";

export default function About() {
  return (
    <main className="about-page">

      <header className="about-hero">

        <div className="about-institution">
          <div className="about-logo">IPB</div>

          <div>
            <strong>Instituto Politécnico de Bragança</strong>
            <p>EsACT · Mirandela</p>
          </div>
        </div>

        <span className="about-label">
          Projeto académico · 2026/2027
        </span>

        <h1>Catálogo Supabase</h1>

        <h2>Desenvolvimento de Aplicações Multimédia</h2>

        <p>
          Uma aplicação Web que integra tecnologias modernas
          de desenvolvimento frontend, bases de dados e
          publicação na cloud.
        </p>

      </header>

      <section className="about-info-grid">

        <article className="about-card">
          <span className="about-icon">🎓</span>
          <span className="about-card-label">Docente</span>
          <h3>Prof. João Ferreira</h3>
        </article>

        <article className="about-card">
          <span className="about-icon">📅</span>
          <span className="about-card-label">Ano letivo</span>
          <h3>2026/2027</h3>
        </article>

        <article className="about-card">
          <span className="about-icon">🏛️</span>
          <span className="about-card-label">Instituição</span>
          <h3>UNIPB</h3>
          <p>Instituto Politécnico de Bragança</p>
        </article>

        <article className="about-card">
          <span className="about-icon">📍</span>
          <span className="about-card-label">Escola</span>
          <h3>EsACT</h3>
          <p>
            Escola Superior de Comunicação,
            Administração e Turismo
          </p>
        </article>

      </section>

      <section className="about-section">

        <h2>Sobre a aplicação</h2>

        <p>
          O Catálogo Supabase é um projeto desenvolvido
          no âmbito da unidade curricular de Desenvolvimento
          de Aplicações Multimédia.
        </p>

        <p>
          O projeto permite aplicar conhecimentos de
          desenvolvimento Web, programação em JavaScript,
          criação de interfaces React, integração com bases
          de dados remotas e publicação de aplicações na Internet.
        </p>

        <div className="about-tags">
          <span>CRUD de produtos</span>
          <span>CRUD de clientes</span>
          <span>Single Page Application</span>
          <span>Persistência remota</span>
          <span>Continuous Deployment</span>
        </div>

      </section>

      <section className="about-section">

        <h2>Tecnologias utilizadas</h2>

        <div className="about-tech-grid">

          <article className="about-tech-card frontend">
            <span className="about-icon">💻</span>
            <h3>Frontend</h3>
            <ul>
              <li>JavaScript</li>
              <li>React</li>
              <li>Vite</li>
              <li>React Router</li>
            </ul>
          </article>

          <article className="about-tech-card backend">
            <span className="about-icon">🗄️</span>
            <h3>Backend e dados</h3>
            <ul>
              <li>Supabase</li>
              <li>PostgreSQL</li>
              <li>Row Level Security</li>
            </ul>
          </article>

          <article className="about-tech-card versioning">
            <span className="about-icon">🔀</span>
            <h3>Controlo de versões</h3>
            <ul>
              <li>Git</li>
              <li>GitHub</li>
            </ul>
          </article>

          <article className="about-tech-card cloud">
            <span className="about-icon">☁️</span>
            <h3>Cloud e deployment</h3>
            <ul>
              <li>Vercel</li>
              <li>Continuous Deployment</li>
              <li>HTTPS</li>
            </ul>
          </article>

        </div>

      </section>

      <section className="about-section about-links">

        <h2>Explore o projeto</h2>

        <p>
          Conheça a instituição e consulte o código-fonte
          desenvolvido ao longo das aulas.
        </p>

        <div className="about-buttons">

          <a
            className="about-button primary"
            href="https://unipb.pt"
            target="_blank"
            rel="noopener noreferrer"
          >
            Website institucional ↗
          </a>

          <a
            className="about-button secondary"
            href="https://github.com/mscjoaoferreira/DAM2627"
            target="_blank"
            rel="noopener noreferrer"
          >
            Código-fonte no GitHub ↗
          </a>

        </div>

      </section>

      <footer className="about-footer">
        <p>Desenvolvimento de Aplicações Multimédia</p>
        <p>Prof. João Ferreira · UNIPB · 2026/2027</p>
        <small>Projeto desenvolvido para fins académicos.</small>
      </footer>

    </main>
  );
}
