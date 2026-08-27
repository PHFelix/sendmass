/**
 * Direção: Blue Signal — hero full-bleed de eventos, azul dominante, amarelo para decisão,
 * vermelho para tensão. Só existem hero e trilho contínuo de dores; tipografia editorial e cursor em rastro.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowDownRight, ArrowUpRight } from "lucide-react";

const heroScenes = [
  {
    src: "/manus-storage/sendflow-events-hero_b8b35a16.jpg",
    alt: "Público conversando em um evento corporativo brasileiro iluminado por azul e vermelho",
    label: "A sala cheia é só o começo",
  },
  {
    src: "/manus-storage/sendflow-hero-networking-blue_5d2668d3.jpg",
    alt: "Profissionais fazendo networking em um evento corporativo com luzes azuis",
    label: "A conversa continua quando o evento acaba",
  },
  {
    src: "/manus-storage/sendflow-hero-stage-blue_a700aa11.jpg",
    alt: "Produtora observa um auditório cheio antes de uma palestra",
    label: "Presença é mais do que confirmação",
  },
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

export default function Home() {
  const [activeScene, setActiveScene] = useState(0);
  const [isPaused, setIsPaused] = useState(false);
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);

  useEffect(() => {
    if (isPaused) return;
    const timer = window.setInterval(() => {
      setActiveScene((scene) => (scene + 1) % heroScenes.length);
    }, 4800);
    return () => window.clearInterval(timer);
  }, [isPaused]);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;

    const trail = trailRefs.current.filter(Boolean) as HTMLSpanElement[];
    const positions = trail.map(() => ({ x: window.innerWidth / 2, y: window.innerHeight / 2 }));
    const target = { x: window.innerWidth / 2, y: window.innerHeight / 2 };
    let frame = 0;

    const move = (event: PointerEvent) => {
      target.x = event.clientX;
      target.y = event.clientY;
    };

    const animate = () => {
      positions.forEach((position, index) => {
        const leader = index === 0 ? target : positions[index - 1];
        const speed = index === 0 ? 0.31 : 0.19;
        position.x += (leader.x - position.x) * speed;
        position.y += (leader.y - position.y) * speed;
        const scale = 1 - index * 0.06;
        trail[index].style.transform = `translate3d(${position.x}px, ${position.y}px, 0) translate(-50%, -50%) scale(${scale})`;
      });
      frame = window.requestAnimationFrame(animate);
    };

    window.addEventListener("pointermove", move);
    frame = window.requestAnimationFrame(animate);
    return () => {
      window.removeEventListener("pointermove", move);
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="landing-root">
      <div className="cursor-snake" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => (
          <span key={index} ref={(element) => { trailRefs.current[index] = element; }} />
        ))}
      </div>

      <section className="event-hero" id="inicio" onMouseEnter={() => setIsPaused(true)} onMouseLeave={() => setIsPaused(false)}>
        <div className="scene-stack" aria-live="polite">
          {heroScenes.map((scene, index) => (
            <figure className={`hero-scene ${index === activeScene ? "is-active" : ""}`} key={scene.src}>
              <img src={scene.src} alt={scene.alt} />
            </figure>
          ))}
        </div>

        <header className="hero-nav">
          <a href="#inicio" className="wordmark" aria-label="SendFlow Eventos, início">
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>sendflow</span>
          </a>
          <div className="nav-microcopy">comunidades que seguem<br />depois do evento</div>
          <a href="#dores" className="nav-scroll">ver as dores <ArrowDownRight size={17} aria-hidden="true" /></a>
        </header>

        <div className="hero-copy">
          <p className="eyebrow"><span /> para quem organiza eventos recorrentes</p>
          <h1>Antes de pedir<br />300 coffees,<br />você precisa saber<br />quem realmente vem.</h1>
          <p className="hero-subheadline">Confirmar não é aparecer.</p>
          <p className="hero-detail">E quem aparece não pode virar um nome perdido na planilha na segunda. O SendFlow organiza a conversa antes, durante e logo depois do evento.</p>
          <a className="hero-cta" href="https://sendflow.com.br/#planos" target="_blank" rel="noreferrer">
            <span>Quero ver o SendFlow em ação</span><ArrowUpRight size={20} aria-hidden="true" />
          </a>
        </div>

        <div className="hero-bottom">
          <div className="scene-controls" aria-label="Cenas da hero">
            {heroScenes.map((scene, index) => (
              <button key={scene.label} className={index === activeScene ? "is-active" : ""} onClick={() => setActiveScene(index)} aria-label={`Mostrar cena ${index + 1}: ${scene.label}`}>
                <b>0{index + 1}</b><span>{scene.label}</span>
              </button>
            ))}
          </div>
          <p className="hero-aside">role ou mexa o mouse.<br />a página também responde.</p>
        </div>
      </section>

      <section className="pain-section" id="dores">
        <div className="pain-heading">
          <p className="section-kicker">a dor não é falta de inscrito</p>
          <h2>É perder a pessoa<br /><em>entre o “eu vou” e o depois.</em></h2>
          <p>O produtor já sabe fazer o evento acontecer. O que escapa é saber quem veio de verdade e com quem falar enquanto o evento ainda está vivo na cabeça.</p>
        </div>

        <div className="marquee-frame" aria-label="Carrossel contínuo de dores do público de eventos">
          <div className="marquee-track">
            {[...painCards, ...painCards].map((card, index) => (
              <article className="pain-card" key={`${card.tag}-${index}`} aria-hidden={index >= painCards.length}>
                <img src={card.src} alt={index < painCards.length ? card.alt : ""} />
                <div className="pain-card-content">
                  <p>{card.tag}</p>
                  <h3>{card.title}</h3>
                  <span>{card.copy}</span>
                </div>
              </article>
            ))}
          </div>
        </div>

        <div className="pain-footnote">
          <span>passa o mouse para pausar</span>
          <i />
          <span>arrasta para pensar melhor</span>
        </div>
      </section>
    </main>
  );
}
