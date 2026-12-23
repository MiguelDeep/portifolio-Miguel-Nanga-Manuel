
"use client";

import { useState } from "react";
import Image from "next/image";

const categories = [
  "Help Desk",
  "Redes de computadores",
  "Administração de sistemas",
  "Cibersegurança",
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
      "Implementação de uma infraestrutura virtual empresarial, com configuração de servidores Linux, redes NAT e Host-only, endereçamento IPv4 estático, gestão de armazenamento LVM e diagnóstico de serviços.",
    technologies: [
      "Ubuntu Server",
      "VirtualBox",
      "Netplan",
      "TCP/IP",
      "LVM",
      "Linux",
    ],
    images: [
      {
        src: "/projetos/bbytes/01-expansao-lvm.png",
        alt: "Expansão do volume lógico LVM",
      },
      {
        src: "/projetos/bbytes/02-validacao-ubuntu.png",
        alt: "Validação do servidor Ubuntu",
      },
      {
        src: "/projetos/bbytes/03-ping-windows.png",
        alt: "Teste de conectividade Windows e Ubuntu",
      },
    ],
    github:
      "https://github.com/MiguelDeep/bbytes-enterprise-it-lab",
  },
];

type Project = (typeof projects)[number];

function ProjectCard({ project }: { project: Project }) {
  const [currentImage, setCurrentImage] = useState(0);

  const total = project.images.length;

  function nextImage() {
    setCurrentImage((previous) => (previous + 1) % total);
  }

  function previousImage() {
    setCurrentImage(
      (previous) => (previous - 1 + total) % total
    );
  }

  return (
    <article className="panel project-card">
      <div className="project-gallery">
        <Image
          src={project.images[currentImage].src}
          alt={project.images[currentImage].alt}
          fill
          sizes="(max-width: 768px) 100vw, 600px"
          className="project-image"
        />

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

        <span className="gallery-counter">
          {currentImage + 1} / {total}
        </span>
      </div>

      <p className="project-caption">
        {project.images[currentImage].alt}
      </p>

      <div className="gallery-thumbnails">
        {project.images.map((image, index) => (
          <button
            type="button"
            key={image.src}
            className={`gallery-thumbnail ${
              currentImage === index ? "active" : ""
            }`}
            onClick={() => setCurrentImage(index)}
            aria-label={image.alt}
            aria-pressed={currentImage === index}
          >
            <Image
              src={image.src}
              alt={image.alt}
              fill
              sizes="100px"
            />
          </button>
        ))}
      </div>

      <div className="project-content">
        <div className="project-meta">
          <span className="index">
            PROJETO / {project.id}
          </span>
          <span className="project-status">
            {project.status}
          </span>
        </div>

        <h3>{project.title}</h3>

        <p>{project.description}</p>

        <div className="tags project-tags">
          {project.technologies.map((technology) => (
            <span key={technology}>{technology}</span>
          ))}
        </div>

        <a
          className="secondary project-link"
          href={project.github}
          target="_blank"
          rel="noopener noreferrer"
        >
          Consultar projeto no GitHub ↗
        </a>
      </div>
    </article>
  );
}

export default function ProjectGallery() {
  const [activeCategory, setActiveCategory] =
    useState("Help Desk");

  const filteredProjects = projects.filter((project) =>
    project.categories.includes(activeCategory)
  );

  return (
    <div className="projects-container">
      <div
        className="project-categories"
        aria-label="Categorias de projetos"
      >
        {categories.map((category) => (
          <button
            type="button"
            key={category}
            onClick={() => setActiveCategory(category)}
            aria-pressed={activeCategory === category}
            className={`project-category ${
              activeCategory === category ? "active" : ""
            }`}
          >
            {category}
          </button>
        ))}
      </div>

      <div className="project-grid">
        {filteredProjects.length > 0 ? (
          filteredProjects.map((project) => (
            <ProjectCard
              key={project.id}
              project={project}
            />
          ))
        ) : (
          <div className="panel project-empty">
            <h3>Novos projetos em breve.</h3>
            <p>
              Atualmente estou a desenvolver novos
              laboratórios nesta área.
            </p>
          </div>
        )}
      </div>
    </div>
  );
}
