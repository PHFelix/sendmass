/**
 * Direção: hero inspirada na BEWM — mídia profissional em tela cheia, navegação discreta,
 * hierarquia sans premium e um único ponto de ação. A seção 2 preserva o carrossel aprovado.
 */
import { useEffect, useRef, useState } from "react";

const whatsappUrl = "https://wa.me/5518998084440?text=Oi%2C%20Paulo.%20Quero%20ver%20o%20sendmass%20em%20a%C3%A7%C3%A3o%20no%20meu%20pr%C3%B3ximo%20evento.";

const sendmassFeatures = [
  "grupos e comunidades",
  "criação automática de grupos",
  "mensagens e agendamentos",
  "enquetes em tempo real",
  "lead scoring",
  "listas exportáveis",
];

const heroScenes = [
  "/manus-storage/01-plateia-auditorio_c1afaaf1.jpg",
  "/manus-storage/02-evento-exposicao_ea886cfa.jpg",
  "/manus-storage/03-networking_2fe8e904.jpg",
  "/manus-storage/04-bastidores-planejamento_9ca49b67.jpg",
];

const painCards = [
  {
    tag: "01 / confirmação",
    title: "A lista disse 300. A sala disse outra coisa.",
    copy: "Confirmação que não vira presença custa cadeira, coffee e aquele olhar de quem aprovou o orçamento.",
    src: "/manus-storage/sendflow-card-no-show_6c89a640.jpg",
    alt: "Cadeiras vazias em uma sala de evento pronta para uma palestra",
  },
  {
    tag: "02 / chegada",
    title: "A pessoa confirmou. Só não está em lugar nenhum.",
    copy: "A fila cresce, a equipe abre cinco listas e alguém procura um print no WhatsApp como se fosse investigação.",
    src: "/manus-storage/sendflow-card-checkin_74cf492d.jpg",
    alt: "Participantes chegando a um credenciamento de evento profissional",
  },
  {
    tag: "03 / depois",
    title: "O evento acabou bonito. Segunda veio sem resposta.",
    copy: "Quem apareceu? Quem se interessou? Com quem falar primeiro? Em 48 horas, a conversa quente já começou a esfriar.",
    src: "/manus-storage/sendflow-card-followup_e0c3d431.jpg",
    alt: "Produtora trabalhando no pós-evento enquanto o espaço é desmontado",
  },
];

const storySteps = [
  {
    number: "01",
    eyebrow: "Antes da porta abrir",
    title: "A confirmação não pode morrer no print.",
    copy: "Antes do evento começar, o time já precisa saber quem confirmou, quem sumiu e quem merece um lembrete sem parecer cobrança de boleto vencido.",
    note: "Menos adivinhação. Mais gente certa na sala.",
    src: "/manus-storage/story-01-confirmacao_c8bb30e6.jpg",
    alt: "Equipe organizando credenciais no credenciamento de um evento",
  },
  {
    number: "02",
    eyebrow: "Durante o evento",
    title: "Interesse bom aparece no detalhe.",
    copy: "Pergunta feita, enquete respondida, participante ativo no grupo. É ali que alguém levanta a mão — só que sem tocar sino no palco.",
    note: "Participação deixa de ser sensação e vira sinal.",
    src: "/manus-storage/story-02-participacao_3a744d47.jpg",
    alt: "Plateia participando de uma apresentação em evento profissional",
  },
  {
    number: "03",
    eyebrow: "Logo depois",
    title: "O follow-up não pode esperar a ressaca da segunda.",
    copy: "Nas primeiras horas depois do evento, a conversa ainda está quente. Se o time demora, vira aquele “vamos marcar” que vai morar no calendário do nunca.",
    note: "Presença e intenção organizadas enquanto ainda importam.",
    src: "/manus-storage/story-03-followup_bb5dbcee.jpg",
    alt: "Equipe discutindo os próximos passos em frente a um laptop",
  },
  {
    number: "04",
    eyebrow: "Próxima edição",
    title: "Comunidade boa vende antes do anúncio.",
    copy: "Quando o relacionamento continua, a próxima edição não começa do zero. Começa com gente que já participou, respondeu, indicou e quer saber o que vem depois.",
    note: "O evento vira relacionamento, não só data no calendário.",
    src: "/manus-storage/story-04-comunidade_b3ad28b4.jpg",
    alt: "Profissionais conversando em um momento de networking com credenciais",
  },
];

export default function Home() {
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const storyRef = useRef<HTMLElement | null>(null);
  const featureRailRef = useRef<HTMLDivElement | null>(null);
  const painRailRef = useRef<HTMLDivElement | null>(null);
  const [activeStory, setActiveStory] = useState(0);
  const [activeHeroScene, setActiveHeroScene] = useState(0);

  useEffect(() => {
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    const timer = window.setInterval(() => {
      setActiveHeroScene((current) => (current + 1) % heroScenes.length);
    }, 4400);
    return () => window.clearInterval(timer);
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(max-width: 800px)").matches) return;
    const rails = [featureRailRef.current, painRailRef.current].filter(Boolean) as HTMLDivElement[];
    let isTouching = false;
    let frame = 0;
    let lastFrame = 0;
    let pixelCarry = 0;
    let resumeTimer = 0;
    const pause = () => { isTouching = true; };
    const resume = () => {
      window.clearTimeout(resumeTimer);
      resumeTimer = window.setTimeout(() => { isTouching = false; }, 600);
    };
    const advance = (now: number) => {
      const elapsed = Math.min(now - lastFrame, 64);
      lastFrame = now;
      if (!isTouching) {
        pixelCarry += elapsed * 0.035;
        const shift = Math.floor(pixelCarry);
        rails.forEach((rail) => {
          const restartAt = rail.scrollWidth / 2;
          if (restartAt > rail.clientWidth && rail.scrollLeft >= restartAt) rail.scrollLeft -= restartAt;
          else if (shift > 0) rail.scrollLeft += shift;
        });
        if (shift > 0) pixelCarry -= shift;
      }
      frame = window.requestAnimationFrame(advance);
    };
    rails.forEach((rail) => {
      rail.addEventListener("touchstart", pause, { passive: true });
      rail.addEventListener("touchend", resume, { passive: true });
      rail.addEventListener("touchcancel", resume, { passive: true });
    });
    frame = window.requestAnimationFrame(advance);
    return () => {
      rails.forEach((rail) => {
        rail.removeEventListener("touchstart", pause);
        rail.removeEventListener("touchend", resume);
        rail.removeEventListener("touchcancel", resume);
      });
      window.cancelAnimationFrame(frame);
      window.clearTimeout(resumeTimer);
    };
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const trail = trailRefs.current.filter(Boolean) as HTMLSpanElement[];
    const positions = trail.map(() => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let frame = 0;
    const move = (event: PointerEvent) => { target.x = event.clientX; target.y = event.clientY; };
    const animate = () => {
      positions.forEach((position, index) => {
        const leader = index === 0 ? target : positions[index - 1];
        const speed = index === 0 ? 0.28 : 0.17;
        position.x += (leader.x - position.x) * speed;
        position.y += (leader.y - position.y) * speed;
        trail[index].style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${1 - index * 0.065})`;
      });
      frame = window.requestAnimationFrame(animate);
    };
    window.addEventListener("pointermove", move);
    frame = window.requestAnimationFrame(animate);
    return () => { window.removeEventListener("pointermove", move); window.cancelAnimationFrame(frame); };
  }, []);

  useEffect(() => {
    const root = storyRef.current;
    if (!root) return;
    const steps = Array.from(root.querySelectorAll<HTMLElement>("[data-story-step]"));
    let frame = 0;
    const syncStory = () => {
      const anchor = window.innerHeight * 0.47;
      let nextIndex = 0;
      let closestDistance = Number.POSITIVE_INFINITY;
      steps.forEach((step, index) => {
        const distance = Math.abs(step.getBoundingClientRect().top - anchor);
        if (distance < closestDistance) { closestDistance = distance; nextIndex = index; }
      });
      setActiveStory(nextIndex);
    };
    const onScroll = () => { window.cancelAnimationFrame(frame); frame = window.requestAnimationFrame(syncStory); };
    syncStory();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => { window.removeEventListener("scroll", onScroll); window.removeEventListener("resize", onScroll); window.cancelAnimationFrame(frame); };
  }, []);

  return (
    <main className="landing-root">
      <div className="cursor-snake" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <span key={index} ref={(element) => { trailRefs.current[index] = element; }} />)}
      </div>

      <section className="event-hero" id="inicio">
        <div className="hero-media" aria-hidden="true">
          {heroScenes.map((src, index) => <img className={`hero-scene-image ${activeHeroScene === index ? "is-active" : ""}`} src={src} alt="" key={src} fetchPriority={index === 0 ? "high" : "low"} loading="eager" decoding="async" />)}
        </div>
        <div className="hero-shade" aria-hidden="true" />

        <header className="hero-nav">
          <a href="#inicio" className="wordmark" aria-label="sendmass, início">
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>sendmass</span>
          </a>
          <nav className="hero-actions" aria-label="Navegação principal">
            <a href="#dores" className="hero-nav-link">O que muda</a>
            <a href="#como-funciona" className="hero-nav-link">Como funciona</a>
            <a href={whatsappUrl} className="hero-nav-cta" target="_blank" rel="noreferrer">Ver em ação</a>
          </nav>
        </header>

        <div className="hero-content">
          <h1>O evento de hoje<br />enche a sala<br />de <strong>amanhã.</strong></h1>
          <p className="hero-subheadline">O <strong>sendmass</strong> organiza confirmações, conversas e sinais de interesse no WhatsApp para o seu evento virar uma comunidade que volta, indica e já quer saber do próximo.</p>
          <a className="hero-cta hero-content-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><span>Quero ver o sendmass em ação</span></a>
        </div>

        <div className="hero-footer">
          <div className="feature-rail" ref={featureRailRef} aria-label="Funcionalidades públicas do sendmass">
            <p>o <strong>sendmass</strong> ajuda com</p>
            <div className="feature-track">
              {[...sendmassFeatures, ...sendmassFeatures].map((feature, index) => <span key={`${feature}-${index}`}><b>•</b>{feature}</span>)}
            </div>
          </div>
        </div>
      </section>

      <section className="pain-section" id="dores">
        <div className="pain-heading">
          <p className="section-kicker">o problema começa depois da confirmação</p>
          <h2>Quando a conversa esfria,<br /><em>a próxima edição começa do zero.</em></h2>
          <p>O produtor já sabe fazer o evento acontecer. O que escapa é saber quem veio de verdade e com quem falar enquanto o evento ainda está vivo na cabeça.</p>
        </div>
        <div className="marquee-frame" ref={painRailRef} aria-label="Carrossel contínuo de dores do público de eventos">
          <div className="marquee-track">
            {[...painCards, ...painCards].map((card, index) => (
              <article className="pain-card" key={`${card.tag}-${index}`} aria-hidden={index >= painCards.length}>
                <img src={card.src} alt={index < painCards.length ? card.alt : ""} />
                <div className="pain-card-content"><p>{card.tag}</p><h3>{card.title}</h3><span>{card.copy}</span></div>
              </article>
            ))}
          </div>
        </div>
        <div className="pain-footer">
          <p style={{fontSize: '14px'}}>Se a operação já está cansada de cruzar lista, confirmação e conversa manualmente, a próxima edição pode começar diferente.</p>
          <a className="section-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><span>Ver o sendmass em ação</span></a>
        </div>
      </section>

      <section className="story-section" ref={storyRef} id="como-funciona">
        <div className="story-intro">
          <p>o evento não termina na última foto</p>
          <h2>Ele continua quando o time sabe<br />o que fazer com <em><strong>quem apareceu.</strong></em></h2>
        </div>

        <div className="story-layout">
          <div className="story-copy-column">
            {storySteps.map((step, index) => (
              <article
                className={`story-step ${activeStory === index ? "is-active" : ""}`}
                data-story-step={index}
                key={step.number}
              >
                <div className="story-number">{step.number}</div>
                <div>
                  <p className="story-eyebrow">{step.eyebrow}</p>
                  <h3>{step.title}</h3>
                  <p className="story-copy">{step.copy}</p>
                  <p className="story-note">{step.note}</p>
                </div>
                <img className="story-mobile-image" src={step.src} alt={step.alt} />
              </article>
            ))}
          </div>

          <div className="story-visual-column" aria-live="polite">
            <div className="story-visual-frame">
              {storySteps.map((step, index) => (
                <img
                  key={step.number}
                  className={`story-visual-image ${activeStory === index ? "is-active" : ""}`}
                  src={step.src}
                  alt={activeStory === index ? step.alt : ""}
                />
              ))}
              <div className="story-visual-meta"><span>{storySteps[activeStory].number}</span><p>{storySteps[activeStory].eyebrow}</p></div>
            </div>
          </div>
        </div>
        <div className="story-outro" style={{fontSize: '16px'}}><p style={{fontSize: '16px'}}>O seu evento já faz a parte difícil: reúne as pessoas certas.<br />O <strong style={{fontSize: '16px'}}>sendmass</strong> entra para a conversa continuar depois.</p><a className="story-cta" href={whatsappUrl} target="_blank" rel="noreferrer" style={{fontSize: '16px'}}><span style={{fontSize: '16px'}}>Usar o sendmass no seus eventos</span></a></div>
      </section>
    </main>
  );
}
