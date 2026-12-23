"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
  "Help Desk",
  "Redes de computadores",
  "Administração de sistemas",
  "Cibersegurança",
  "Base de dados",
];

const projects = [
  {
    id: "01",
    title: "BBytes Enterprise IT Lab",
    categories: [
      "Help Desk",
      "Redes de computadores",
      "Administração de sistemas",
    ],
    status: "Em desenvolvimento",
    description:
      "Configurei um servidor Ubuntu no VirtualBox com redes NAT e Host-only, IPv4 estático e armazenamento LVM. Preparei o ambiente para o GLPI com Apache, PHP-FPM e MariaDB. Testei o acesso ao site a partir do Windows e a ligação do PHP à base de dados pelo terminal.",
    technologies: [
      "Ubuntu Server",
      "VirtualBox",
      "Netplan",
      "TCP/IP",
      "LVM",
      "Linux",
      "Apache",
      "PHP-FPM",
      "MariaDB",
    ],
    images: [
      // Aula 01 — Servidor, armazenamento e rede
      {
        src: "/projetos/bbytes/01-expansao-lvm.png",
        alt: "Expansão do volume lógico LVM em 8 GiB no Ubuntu Server",
      },
      {
        src: "/projetos/bbytes/02-validacao-ubuntu.png",
        alt: "Validação das rotas, da ligação à Internet e dos serviços do Ubuntu",
      },
      {
        src: "/projetos/bbytes/03-ping-windows.png",
        alt: "Teste de conectividade do Windows 10 ao Ubuntu sem perda de pacotes",
      },
      // Aula 02 — Servidor web e base de dados
      {
        src: "/projetos/bbytes/01-bbytes-windows.webp",
        alt: "Página bbytes.test aberta no Microsoft Edge a partir do Windows 10",
      },
      {
        src: "/projetos/bbytes/02-apache-virtualhost.webp",
        alt: "Configuração do VirtualHost do Apache para bbytes.test",
      },
      {
        src: "/projetos/bbytes/03-apache-php-fpm.webp",
        alt: "Ativação do PHP-FPM 8.5 e validação da configuração do Apache",
      },
      {
        src: "/projetos/bbytes/04-teste-http-php.webp",
        alt: "Teste com curl a confirmar a execução do PHP via FastCGI e a resposta HTTP 200",
      },
      {
        src: "/projetos/bbytes/05-mariadb-ativo.png",
        alt: "MariaDB ativo após a recuperação do serviço e confirmação da versão 11.8.6",
      },
    ],
    github: "https://github.com/MiguelDeep/BBytes-Enterprise-IT-Lab-",
  },
  {
    id: "02",
    title: "base dados",
    categories: ["Base de dados"],
    status: "Concluido",
    description: "Descrição do projeto de base de dados.",
    technologies: ["SQL", "PostgreSQL", "Modelagem de dados"],
    images: [
      {
        src: "/projetos/bbytes/SGH_Modelo_Relacional.png",
        alt: "Criação do modelo relacional do Sistema de Gestão Hospitalar (SGH) com base no modelo entidade-relacionamento",
      },
    ],
    github: "https://github.com/MiguelDeep/db-Hospital-Geral",
  },
];

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  const [currentImage, setCurrentImage] = useState(0);
  const total = project.images.length;
  const image = project.images[currentImage];

  function nextImage() {
    setCurrentImage((previous) => (previous + 1) % total);
  }

  function previousImage() {
    setCurrentImage((previous) => (previous - 1 + total) % total);
  }

  return (
    <article className="panel project-card">
      {image && (
        <>
          <div
            className="project-gallery"
            style={{ position: "relative", aspectRatio: "16 / 9" }}
          >
            <a
              href={image.src}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Abrir imagem em tamanho original num novo separador — ${image.alt}`}
              style={{ position: "absolute", inset: 0, cursor: "zoom-in" }}
            >
              <Image
                src={image.src}
                alt={image.alt}
                fill
                sizes="(max-width: 768px) 100vw, 600px"
                className="project-image"
                style={{ objectFit: "contain" }}
                unoptimized
              />
            </a>

            {total > 1 && (
              <>
                <button
                  type="button"
                  className="gallery-arrow gallery-prev"
                  onClick={previousImage}
                  aria-label="Imagem anterior"
                >
                  ‹
                </button>
                <button
                  type="button"
                  className="gallery-arrow gallery-next"
                  onClick={nextImage}
                  aria-label="Próxima imagem"
                >
                  ›
                </button>
              </>
            )}

            <span className="gallery-counter" style={{ pointerEvents: "none" }}>
              {currentImage + 1} / {total}
            </span>
          </div>

          <p className="project-caption" aria-live="polite" aria-atomic="true">
            {image.alt}
          </p>

          {total > 1 && (
            <div
              className="gallery-thumbnails"
              role="group"
              aria-label="Miniaturas do projeto"
              style={{
                display: "grid",
                gridTemplateColumns:
                  "repeat(auto-fit, minmax(min(100%, 64px), 1fr))",
                gap: "8px",
              }}
            >
              {project.images.map((thumbnail, index) => (
                <button
                  type="button"
                  key={thumbnail.src}
                  className={`gallery-thumbnail ${currentImage === index ? "active" : ""}`}
                  onClick={() => setCurrentImage(index)}
                  aria-label={`Imagem ${index + 1} de ${total} — ${thumbnail.alt}`}
                  aria-pressed={currentImage === index}
                  style={{
                    position: "relative",
                    width: "100%",
                    height: "auto",
                    minHeight: "44px",
                    aspectRatio: "16 / 9",
                  }}
                >
                  <Image
                    src={thumbnail.src}
                    alt=""
                    fill
                    sizes="100px"
                    style={{ objectFit: "cover" }}
                  />
                </button>
              ))}
            </div>
          )}
        </>
      )}

      <div className="project-content">
        <div className="project-meta">
          <span className="index">PROJETO / {project.id}</span>
          <span className="project-status">{project.status}</span>
        </div>

        <h3>{project.title}</h3>
        <p>{project.description}</p>

        <div className="tags project-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        {project.github && (
          <a
            className="secondary project-link"
            href={project.github}
            target="_blank"
            rel="noopener noreferrer"
          >
            Consultar projeto no GitHub ↗
          </a>
        )}
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] = useState("Help Desk");

  const filteredProjects = projects.filter((project) =>
    project.categories.includes(activeCategory)
  );

  return (
    <div className="projects-container">
      <div
        className="project-categories"
        role="group"
        aria-label="Categorias de projetos"
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`project-category ${activeCategory === category ? "active" : ""}`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard key={project.id} project={project} />
          ))
        ) : (
          <div className="panel project-empty">
            <h3>Novos projetos em breve.</h3>
            <p>Atualmente estou a desenvolver novos laboratórios nesta área.</p>
          </div>
        )}
      </div>
    </div>
  );
}