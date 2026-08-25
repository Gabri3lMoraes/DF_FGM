"use client";

import Image from "next/image";
import { useEffect, useMemo, useState } from "react";
import Lenis from "lenis";
import { motion } from "framer-motion";
import {
  ArrowDown,
  ArrowRight,
  ArrowUpRight,
  AtSign,
  BookOpen,
  CalendarDays,
  Check,
  FlaskConical,
  GraduationCap,
  Landmark,
  MapPin,
  Menu,
  MessageCircle,
  Microscope,
  Presentation,
  Quote,
  Sparkles,
  Users,
  X,
} from "lucide-react";

const institutions = ["UFPE", "UPE", "UNINASSAU", "João Pessoa"];

const pillars = [
  {
    icon: Presentation,
    number: "01",
    title: "Apresentações acadêmicas",
    text: "Encontros pensados para aproximar professores e alunos das tecnologias, materiais e possibilidades do portfólio FGM.",
  },
  {
    icon: FlaskConical,
    number: "02",
    title: "Experiência com produtos",
    text: "Contato orientado com materiais e soluções, respeitando a proposta pedagógica de cada turma e instituição.",
  },
  {
    icon: Users,
    number: "03",
    title: "Parcerias que continuam",
    text: "Relacionamento próximo com docentes, coordenações e parceiros antes, durante e depois de cada ação.",
  },
];

const solutions = [
  { title: "Clareadores", text: "Soluções para diferentes protocolos de clareamento dental.", tone: "blue" },
  { title: "Estética", text: "Materiais que acompanham a evolução da odontologia restauradora.", tone: "coral" },
  { title: "Biomateriais", text: "Tecnologia aplicada a diferentes necessidades da prática odontológica.", tone: "sky" },
  { title: "Prótese", text: "Soluções para fluxos protéticos convencionais e contemporâneos.", tone: "navy" },
  { title: "Equipamentos", text: "Recursos que apoiam precisão, ergonomia e rotina profissional.", tone: "sand" },
  { title: "Soluções digitais", text: "Tecnologias para uma odontologia cada vez mais conectada.", tone: "mint" },
];

const audiences = ["Professores", "Coordenação", "Alunos", "Eventos e ligas acadêmicas"];

const gallery = [
  { src: "/images/evento-fgm-equipe.webp", alt: "Daniele e equipe em evento de odontologia", label: "Eventos & congressos", className: "gallery-tall" },
  { src: "/images/evento-fgm-parceria.webp", alt: "Encontro de parceria FGM com profissionais", label: "Parcerias acadêmicas", className: "gallery-square" },
  { src: "/images/encontro-professores.webp", alt: "Encontro com professores e profissionais da odontologia", label: "Conhecimento compartilhado", className: "gallery-wide" },
  { src: "/images/acao-parceiro.webp", alt: "Ação de relacionamento com parceiro odontológico", label: "Presença regional", className: "gallery-portrait" },
];

const reveal = {
  initial: { opacity: 0, y: 28 },
  whileInView: { opacity: 1, y: 0 },
  viewport: { once: true, amount: 0.2 },
  transition: { duration: 0.65, ease: [0.22, 1, 0.36, 1] as const },
};

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [audience, setAudience] = useState(audiences[0]);

  useEffect(() => {
    const lenis = new Lenis({ duration: 1.05, smoothWheel: true });
    let frame = 0;
    const raf = (time: number) => {
      lenis.raf(time);
      frame = requestAnimationFrame(raf);
    };
    frame = requestAnimationFrame(raf);
    return () => {
      cancelAnimationFrame(frame);
      lenis.destroy();
    };
  }, []);

  const contactHref = useMemo(() => {
    const number = process.env.NEXT_PUBLIC_WHATSAPP_NUMBER?.replace(/\D/g, "");
    const message = encodeURIComponent(
      `Olá, Daniele. Gostaria de conversar sobre uma apresentação para ${audience.toLowerCase()}.`,
    );
    return number
      ? `https://wa.me/${number}?text=${message}`
      : "https://www.instagram.com/daniele.fabiane/";
  }, [audience]);

  return (
    <main>
      <header className="site-header">
        <a className="brand" href="#inicio" aria-label="Daniele Fabiane — início">
          <span>Daniele</span> Fabiane
        </a>
        <nav className={menuOpen ? "open" : ""} aria-label="Navegação principal">
          <a href="#atuacao" onClick={() => setMenuOpen(false)}>Atuação</a>
          <a href="#solucoes" onClick={() => setMenuOpen(false)}>Soluções</a>
          <a href="#trajetoria" onClick={() => setMenuOpen(false)}>Trajetória</a>
          <a href="#conexoes" onClick={() => setMenuOpen(false)}>Conexões</a>
          <a className="nav-cta" href={contactHref} target="_blank" rel="noreferrer">
            Falar com Daniele <ArrowUpRight size={16} />
          </a>
        </nav>
        <button className="menu-button" type="button" aria-label={menuOpen ? "Fechar menu" : "Abrir menu"} onClick={() => setMenuOpen(!menuOpen)}>
          {menuOpen ? <X /> : <Menu />}
        </button>
      </header>

      <section className="hero" id="inicio">
        <motion.div className="hero-copy" initial={{ opacity: 0, y: 24 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: .8, ease: [0.22, 1, 0.36, 1] }}>
          <div className="eyebrow"><span /> Relacionamento acadêmico &amp; odontologia</div>
          <h1>Conhecimento que aproxima. <em>Soluções que transformam.</em></h1>
          <p>
            Daniele Fabiane conecta professores, alunos e profissionais às soluções da FGM,
            levando produtos, demonstrações e experiências para dentro das instituições de ensino.
          </p>
          <div className="hero-actions">
            <a className="button primary" href="#experiencia">Solicitar uma apresentação <ArrowUpRight size={18} /></a>
            <a className="button text-button" href="#atuacao">Conhecer a atuação</a>
          </div>
          <div className="territory">
            <MapPin size={19} />
            <span><strong>Pernambuco &amp; Paraíba</strong> · presença próxima às instituições</span>
          </div>
        </motion.div>

        <motion.div className="hero-visual" initial={{ opacity: 0, scale: 1.03 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 1.1 }} aria-label="Retrato profissional de Daniele Fabiane">
          <div className="portrait-frame">
            <Image src="/images/daniele-portrait.webp" alt="Daniele Fabiane em retrato profissional" fill priority sizes="(max-width: 900px) 100vw, 46vw" />
          </div>
          <div className="floating-note note-top"><span>FGM</span> dental group</div>
          <div className="floating-note note-bottom"><GraduationCap size={18} /> universidade + indústria</div>
          <a className="scroll-cue" href="#conexoes" aria-label="Continuar para a próxima seção"><ArrowDown size={18} /></a>
        </motion.div>
      </section>

      <section className="institution-strip" id="conexoes" aria-label="Instituições e regiões de atuação">
        <span className="strip-label">Conexões acadêmicas</span>
        {institutions.map((institution, index) => (
          <div className="institution" key={institution}>
            {index === 3 ? <MapPin size={18} /> : <GraduationCap size={18} />} {institution}
          </div>
        ))}
        <div className="institution more">+ instituições do Nordeste</div>
      </section>

      <section className="bridge section-pad" id="atuacao">
        <motion.div className="section-intro" {...reveal}>
          <span className="section-kicker">Uma ponte ativa</span>
          <h2>Da sala de aula às novas possibilidades da odontologia.</h2>
        </motion.div>
        <motion.div className="bridge-copy" {...reveal}>
          <p className="lead">
            Cada encontro é uma oportunidade de transformar curiosidade em repertório — com proximidade,
            escuta e experiências que ajudam a conectar teoria, materiais e prática profissional.
          </p>
          <div className="bridge-facts">
            <div><strong>PE + PB</strong><span>território de atuação</span></div>
            <div><strong>Ensino</strong><span>professores, alunos e coordenações</span></div>
            <div><strong>FGM</strong><span>tecnologia odontológica brasileira</span></div>
          </div>
        </motion.div>
      </section>

      <section className="pillars section-pad">
        <div className="pillars-grid">
          {pillars.map((pillar, index) => {
            const Icon = pillar.icon;
            return (
              <motion.article className="pillar-card" key={pillar.title} {...reveal} transition={{ ...reveal.transition, delay: index * .08 }}>
                <div className="pillar-top"><span>{pillar.number}</span><Icon size={25} /></div>
                <h3>{pillar.title}</h3>
                <p>{pillar.text}</p>
              </motion.article>
            );
          })}
        </div>
      </section>

      <section className="editorial-feature">
        <div className="feature-image">
          <Image src="/images/whiteness-produto.webp" alt="Produto odontológico FGM durante demonstração" fill sizes="(max-width: 900px) 100vw, 50vw" />
          <span className="image-index">01 / experiência</span>
        </div>
        <motion.div className="feature-copy" {...reveal}>
          <span className="section-kicker light">Produto, ciência e experiência</span>
          <h2>Mais do que mostrar. Criar contexto para aprender.</h2>
          <p>
            As apresentações aproximam o ambiente acadêmico das soluções utilizadas na odontologia contemporânea,
            sempre em diálogo com o planejamento do professor e com o momento de formação da turma.
          </p>
          <ul>
            <li><Check size={17} /> Apresentação de linhas e materiais</li>
            <li><Check size={17} /> Conversa sobre aplicações e possibilidades</li>
            <li><Check size={17} /> Apoio a encontros, ligas e ações acadêmicas</li>
          </ul>
        </motion.div>
      </section>

      <section className="solutions section-pad" id="solucoes">
        <motion.div className="solutions-heading" {...reveal}>
          <div>
            <span className="section-kicker">Ecossistema FGM</span>
            <h2>Soluções que acompanham diferentes momentos da formação.</h2>
          </div>
          <p>Um panorama de frentes do portfólio que podem fazer parte das apresentações acadêmicas, conforme a necessidade de cada instituição.</p>
        </motion.div>
        <div className="solutions-track" aria-label="Categorias de soluções FGM">
          {solutions.map((solution, index) => (
            <motion.article className={`solution-card ${solution.tone}`} key={solution.title} {...reveal} transition={{ ...reveal.transition, delay: index * .05 }}>
              <span>0{index + 1}</span>
              <Sparkles size={22} />
              <h3>{solution.title}</h3>
              <p>{solution.text}</p>
              <a href="#experiencia">Levar para uma apresentação <ArrowRight size={17} /></a>
            </motion.article>
          ))}
        </div>
        <p className="official-note">Informações técnicas e indicações de uso devem ser consultadas nos materiais oficiais da FGM Dental Group.</p>
      </section>

      <section className="campus section-pad">
        <motion.div className="campus-copy" {...reveal}>
          <span className="section-kicker">Presença acadêmica</span>
          <h2>Onde o conhecimento acontece, Daniele cria conexão.</h2>
          <p>
            Uma atuação itinerante, próxima e construída com cada instituição — de Recife a João Pessoa,
            conectando a indústria ao cotidiano de professores e estudantes.
          </p>
          <div className="campus-list">
            <div><Landmark /><span><strong>UFPE</strong> Universidade Federal de Pernambuco</span></div>
            <div><Landmark /><span><strong>UPE</strong> Universidade de Pernambuco</span></div>
            <div><Landmark /><span><strong>UNINASSAU</strong> Centro Universitário Maurício de Nassau</span></div>
            <div><MapPin /><span><strong>Paraíba</strong> João Pessoa e região</span></div>
          </div>
          <small>Além de outras instituições de ensino e parceiros da região.</small>
        </motion.div>
        <div className="campus-art" aria-hidden="true">
          <div className="map-orbit orbit-one"><span>PE</span></div>
          <div className="map-orbit orbit-two"><span>PB</span></div>
          <div className="map-center"><GraduationCap size={35} /><span>universidade<br />+ inovação</span></div>
          <div className="map-dot dot-one" /><div className="map-dot dot-two" /><div className="map-dot dot-three" />
        </div>
      </section>

      <section className="gallery-section section-pad" id="trajetoria">
        <motion.div className="gallery-heading" {...reveal}>
          <span className="section-kicker">Em movimento</span>
          <h2>Eventos, encontros e histórias construídas de perto.</h2>
          <p>Uma rotina feita de pessoas, troca de conhecimento e presença no universo odontológico.</p>
        </motion.div>
        <div className="gallery-grid">
          {gallery.map((item, index) => (
            <motion.figure className={item.className} key={item.src} {...reveal} transition={{ ...reveal.transition, delay: index * .07 }}>
              <Image src={item.src} alt={item.alt} fill sizes="(max-width: 700px) 92vw, 45vw" />
              <figcaption><span>0{index + 1}</span>{item.label}</figcaption>
            </motion.figure>
          ))}
        </div>
      </section>

      <section className="about section-pad">
        <div className="about-portrait">
          <Image src="/images/evento-fgm-parceria.webp" alt="Daniele Fabiane em evento de parceria FGM" fill sizes="(max-width: 900px) 100vw, 44vw" />
          <div className="about-badge"><Quote size={19} /> conexão se constrói com presença</div>
        </div>
        <motion.div className="about-copy" {...reveal}>
          <span className="section-kicker">Sobre Daniele</span>
          <h2>Relacionamento é a tecnologia mais humana.</h2>
          <p className="lead">
            Daniele Fabiane atua aproximando a FGM do ambiente acadêmico, construindo pontes com professores,
            estudantes, coordenações e profissionais da odontologia.
          </p>
          <p>
            Sua rotina reúne visitas a instituições, apresentações de produtos, eventos, congressos e ações com parceiros.
            O objetivo é simples: transformar cada contato em uma experiência útil, próxima e relevante.
          </p>
          <div className="about-tags">
            <span><Presentation /> Apresentações</span>
            <span><BookOpen /> Educação</span>
            <span><Microscope /> Tecnologia</span>
            <span><Users /> Relacionamento</span>
          </div>
        </motion.div>
      </section>

      <section className="process section-pad">
        <motion.div className="process-heading" {...reveal}>
          <span className="section-kicker light">Como funciona</span>
          <h2>Uma apresentação pensada para a realidade da sua turma.</h2>
        </motion.div>
        <div className="process-line">
          {[
            ["01", "Primeiro contato", "Você conta sobre a instituição, a turma e o objetivo do encontro."],
            ["02", "Alinhamento", "Daniele organiza a abordagem e as soluções mais adequadas ao contexto."],
            ["03", "Experiência", "A apresentação acontece com proximidade, conversa e demonstração."],
            ["04", "Continuidade", "O relacionamento segue aberto para novas ações e oportunidades."],
          ].map(([number, title, text]) => (
            <motion.article key={number} {...reveal}>
              <span>{number}</span><h3>{title}</h3><p>{text}</p>
            </motion.article>
          ))}
        </div>
      </section>

      <section className="experience section-pad" id="experiencia">
        <motion.div className="experience-copy" {...reveal}>
          <span className="section-kicker">Vamos criar uma experiência?</span>
          <h2>Para quem você quer levar uma apresentação?</h2>
          <p>Escolha o público para iniciar uma conversa contextualizada com Daniele.</p>
          <div className="audience-options" role="group" aria-label="Escolha o público da apresentação">
            {audiences.map((item) => (
              <button type="button" className={audience === item ? "active" : ""} onClick={() => setAudience(item)} key={item}>
                {item} {audience === item && <Check size={16} />}
              </button>
            ))}
          </div>
        </motion.div>
        <motion.div className="contact-card" {...reveal}>
          <CalendarDays size={28} />
          <span>Apresentação para</span>
          <strong>{audience}</strong>
          <p>Vamos conversar sobre o formato, a turma e as possibilidades para sua instituição.</p>
          <a href={contactHref} target="_blank" rel="noreferrer">Solicitar apresentação <ArrowUpRight size={18} /></a>
          <small>Resposta pessoal de Daniele · sem atendimento automatizado</small>
        </motion.div>
      </section>

      <section className="clinical-showcase">
        <div className="clinical-image"><Image src="/images/caso-estetica.webp" alt="Conteúdo clínico ilustrativo de estética odontológica" fill sizes="(max-width: 900px) 100vw, 50vw" /></div>
        <div className="clinical-copy">
          <span>Ciência em foco</span>
          <h2>Conteúdo que amplia repertório e inspira a prática.</h2>
          <p>Casos, materiais, técnicas, novidades e experiências para enriquecer o diálogo dentro e fora da sala de aula.</p>
          <a href="https://fgmdentalgroup.com/" target="_blank" rel="noreferrer">Acessar conteúdo oficial FGM <ArrowUpRight size={17} /></a>
        </div>
      </section>

      <section className="final-cta section-pad" id="contato">
        <div className="cta-orb" aria-hidden="true" />
        <motion.div {...reveal}>
          <span className="section-kicker light">Próximo encontro</span>
          <h2>Sua instituição tem espaço para uma nova experiência?</h2>
          <p>Fale diretamente com Daniele e leve tecnologia, produto e conhecimento para mais perto da sua turma.</p>
          <div className="cta-actions">
            <a className="button white-button" href={contactHref} target="_blank" rel="noreferrer"><MessageCircle size={19} /> Conversar com Daniele</a>
            <a className="button outline-button" href="https://instagram.com/daniele.fabiane" target="_blank" rel="noreferrer"><AtSign size={19} /> @daniele.fabiane</a>
          </div>
        </motion.div>
      </section>

      <footer>
        <div className="footer-brand"><strong><span>Daniele</span> Fabiane</strong><p>Relacionamento acadêmico · soluções odontológicas FGM</p></div>
        <div className="footer-links"><a href="#inicio">Início</a><a href="#atuacao">Atuação</a><a href="#solucoes">Soluções</a><a href="#trajetoria">Trajetória</a><a href="#contato">Contato</a></div>
        <p className="disclaimer">Site profissional independente. FGM, nomes, marcas e imagens de produtos pertencem aos seus respectivos titulares. Este site não substitui materiais técnicos oficiais nem representa o portal institucional da FGM Dental Group.</p>
      </footer>
    </main>
  );
}
