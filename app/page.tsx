const skills = [
  [
    "01",
    "Suporte informático",
    "Apoio ao utilizador, diagnóstico e resolução de problemas.",
  ],
  [
    "02",
    "Redes de computadores",
    "Fundamentos de redes e arquitetura de redes.",
  ],
  [
    "03",
    "Sistemas operativos",
    "Instalação e configuração de Windows, Linux e macOS.",
  ],
  ["04", "Hardware", "Montagem, manutenção e reparação de computadores."],
  [
    "05",
    "Cibersegurança",
    "Fundamentos de segurança informática e aprendizagem contínua.",
  ],
  [
    "06",
    "Produtividade",
    "Microsoft Office, organização e trabalho em equipa.",
  ],
];
const experience = [
  {
    role: "Técnico de reparação de hardware informático",
    company: "IPIL-Makarenco",
    date: "Ago 2023 — Ago 2024",
    items: [
      "Suporte técnico e assistência a equipamentos informáticos.",
      "Diagnóstico de avarias, manutenção e reparação de computadores.",
      "Instalação e configuração de sistemas operativos.",
    ],
  },
  {
    role: "Técnico de equipamentos informáticos · Estágio",
    company: "Ministério da Educação",
    date: "Jan 2023 — Jun 2023",
    items: [
      "Manutenção e suporte a equipamentos informáticos.",
      "Resolução de problemas de hardware, software e sistemas operativos.",
      "Apoio às necessidades técnicas dos utilizadores.",
    ],
  },
];
export default function Home() {
  return (
    <>
      <a className="skip" href="#main">
        Saltar para conteúdo
      </a>
      <header>
        <nav className="shell nav" aria-label="Navegação principal">
          <a className="logo" href="#inicio">
            <span>MM</span>
            <i>.</i>
          </a>
          <div className="links">
            <a href="#sobre">Sobre</a>
            <a href="#competencias">Competências</a>
            <a href="#experiencia">Experiência</a>
            <a href="#formacao">Formação</a>
            <a href="#projetos">Projetos</a>
          </div>
          <a className="navcontact" href="#contacto">
            Contactar ↗
          </a>
        </nav>
      </header>
      <main id="main" className="shell">
        <section id="inicio" className="hero">
          <div>
            <div className="status">
              <b /> Aberto a oportunidades em TI
            </div>
            <p className="eyebrow">PORTFÓLIO PROFISSIONAL / 01</p>
            <h1>
              Miguel
              <br />
              Manuel<span>.</span>
            </h1>
            <h2>
              IT Support &amp; Networking
              <br />
              <span>Cybersecurity Student</span>
            </h2>
            <p className="intro">
              Técnico de Informática e estudante de Engenharia de Redes e
              Segurança Informática. Construo o meu percurso profissional entre
              tecnologia, aprendizagem e segurança digital.
            </p>
            <div className="actions">
              <a className="primary" href="#contacto">
                Entrar em contacto ↗
              </a>
              <a className="secondary" href="/curriculo.pdf" download>
                Descarregar CV ↓
              </a>
            </div>
            <p className="location">
              ◎ Lisboa, Portugal · Emprego júnior / Estágio / Trainee
            </p>
          </div>
          <div className="terminal">
            <div className="terminalbar">
              <span>● ● ●</span>
              <small>miguel@portfolio:~</small>
            </div>
            <div className="terminalbody">
              <p>
                <em>$</em> whoami
              </p>
              <strong>Miguel Manuel</strong>
              <p>
                <em>$</em> cat profile.json
              </p>
              <pre>
                {JSON.stringify(
                  {
                    role: "IT Support Junior",
                    education: "ISTEC · 1.º ano",
                    focus: ["Networking", "Systems", "Cybersecurity"],
                    status: "Open to opportunities",
                  },
                  null,
                  2,
                )}
              </pre>
              <p>
                <em>$</em> <span className="cursor">▌</span>
              </p>
            </div>
            <div className="terminalfoot">
              ● PERFIL PROFISSIONAL <span>PT / EN</span>
            </div>
          </div>
        </section>
        <section id="sobre" className="section">
          <p className="eyebrow">01 / SOBRE MIM</p>
          <h2>Curiosidade que se transforma em competência.</h2>
          <p className="bodycopy">
            Sou Técnico de Informática, com experiência em suporte técnico e
            manutenção de equipamentos. Atualmente frequento o 1.º ano de
            Engenharia de Redes e Segurança Informática no ISTEC. Procuro uma
            oportunidade para aplicar os meus conhecimentos, aprender com
            profissionais experientes e evoluir na área das infraestruturas e da
            cibersegurança.
          </p>
        </section>
        <section id="competencias" className="section">
          <p className="eyebrow">02 / COMPETÊNCIAS</p>
          <h2>O meu perfil técnico.</h2>
          <div className="cards">
            {skills.map(([n, t, d]) => (
              <article className="panel" key={n}>
                <span className="index">/ {n}</span>
                <h3>{t}</h3>
                <p>{d}</p>
              </article>
            ))}
          </div>
        </section>
        <section id="experiencia" className="section">
          <p className="eyebrow">03 / EXPERIÊNCIA</p>
          <h2>Percurso profissional.</h2>
          {experience.map((e) => (
            <article className="timeline" key={e.company}>
              <div>
                <p className="index">{e.date}</p>
                <p>Luanda, Angola</p>
              </div>
              <div>
                <h3>{e.role}</h3>
                <p className="accent">{e.company}</p>
                <ul>
                  {e.items.map((i) => (
                    <li key={i}>{i}</li>
                  ))}
                </ul>
              </div>
            </article>
          ))}
        </section>
        <section id="formacao" className="section">
          <p className="eyebrow">04 / FORMAÇÃO</p>
          <h2>Aprender. Aplicar. Evoluir.</h2>
          <div className="education">
            <article className="panel">
              <p className="index">2026 — 2030 (previsão)</p>
              <h3>Engenharia de Redes e Segurança Informática</h3>
              <p>ISTEC · A frequentar o 1.º ano</p>
            </article>
            <article className="panel">
              <p className="index">2024 — 2025</p>
              <h3>Engenharia Informática</h3>
              <p>
                Universidade Lusíada de Angola · 1.º ano concluído; curso
                interrompido por mudança para Portugal.
              </p>
            </article>
            <article className="panel">
              <p className="index">2020 — 2024</p>
              <h3>Técnico de Informática</h3>
              <p>Instituto Politécnico Industrial de Luanda</p>
            </article>
          </div>
          <h3 className="subheading">Formação complementar</h3>
          <div className="tags">
            {[
              "Arquitetura de Redes · Udemy (2026)",
              "Inglês · Twofold (2026)",
              "IT Essentials · Inefor (2025)",
              "Redes de Computadores · Mundo da Tecnologia (2025)",
              "Linux (2025)",
            ].map((t) => (
              <span key={t}>{t}</span>
            ))}
          </div>
        </section>
        <section id="projetos" className="section">
          <p className="eyebrow">05 / PROJETOS</p>
          <h2>Próximos desafios técnicos.</h2>
          <p className="bodycopy">
            Áreas de interesse para futuros projetos e laboratórios. Esta secção
            será atualizada com trabalhos documentados.
          </p>
          <div className="cards">
            {[
              "Laboratório de redes",
              "Administração de sistemas",
              "Laboratório de cibersegurança",
            ].map((t) => (
              <article className="panel" key={t}>
                <p className="index">PLANEADO</p>
                <h3>{t}</h3>
                <p>Projeto a desenvolver e documentar.</p>
              </article>
            ))}
          </div>
        </section>
        <section id="contacto" className="section contact">
          <p className="eyebrow">06 / CONTACTO</p>
          <h2>Vamos trabalhar juntos?</h2>
          <p>
            Disponível para conversar sobre oportunidades de emprego júnior,
            estágios e programas de trainee.
          </p>
          <a
            className="primary"
            href="mailto:nangamanuel22@gmail.com?subject=Oportunidade%20profissional"
          >
            Enviar e-mail ↗
          </a>
          <a className="email" href="mailto:nangamanuel22@gmail.com">
            nangamanuel22@gmail.com
          </a>
        </section>
      </main>
      <footer className="shell footer">
        <span>© {new Date().getFullYear()} Miguel Manuel</span>
        <a href="#inicio">Voltar ao topo ↑</a>
      </footer>
    </>
  );
}
