/**
 * Direção: Blue Signal — hero abstrata e editorial, azul dominante, amarelo para ação,
 * vermelho apenas para tensão. A página mostra hero + carrossel de dores, com cursor em rastro no desktop.
 */
import { useEffect, useRef } from "react";
import { ArrowDownRight, ArrowUpRight, MessageCircle } from "lucide-react";

const whatsappUrl = "https://wa.me/5518998084440?text=Oi%2C%20Paulo.%20Quero%20entender%20como%20o%20SendFlow%20pode%20ajudar%20no%20meu%20pr%C3%B3ximo%20evento.";

const sendflowFeatures = [
  "grupos e comunidades",
  "criação automática de grupos",
  "mensagens e agendamentos",
  "enquetes em tempo real",
  "lead scoring",
  "listas exportáveis",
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
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);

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
        const speed = index === 0 ? 0.3 : 0.18;
        position.x += (leader.x - position.x) * speed;
        position.y += (leader.y - position.y) * speed;
        const scale = 1 - index * 0.065;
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

      <section className="event-hero" id="inicio">
        <div className="hero-grid" aria-hidden="true" />
        <div className="hero-visual" aria-hidden="true">
          <div className="visual-disc disc-blue" />
          <div className="visual-disc disc-black" />
          <div className="visual-ring ring-one" />
          <div className="visual-ring ring-two" />
          <div className="visual-line line-one" />
          <div className="visual-line line-two" />
          <div className="visual-pip pip-yellow" />
          <div className="visual-pip pip-red" />
          <div className="visual-label">presença<br />com contexto</div>
        </div>

        <header className="hero-nav">
          <a href="#inicio" className="wordmark" aria-label="SendFlow Eventos, início">
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>sendflow</span>
          </a>
          <div className="nav-microcopy">comunidade · presença · retorno</div>
          <a href="#dores" className="nav-scroll">ver as dores <ArrowDownRight size={17} aria-hidden="true" /></a>
        </header>

        <div className="hero-copy">
          <p className="eyebrow"><span /> para quem organiza eventos recorrentes</p>
          <h1>Quem apareceu<br />não pode virar<br /><em>planilha.</em></h1>
          <p className="hero-subheadline">O SendFlow organiza presença, interesse e a próxima conversa.</p>
          <p className="hero-detail">Grupo, lembrete, enquete e sinais de engajamento no mesmo fluxo. Para o seu time não virar investigador de print em pleno credenciamento.</p>
        </div>

        <div className="hero-footer">
          <a className="hero-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            <span>Falar no WhatsApp</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <div className="feature-rail" aria-label="Funcionalidades públicas do SendFlow">
            <p>o SendFlow cuida de</p>
            <div className="feature-window">
              <div className="feature-track">
                {[...sendflowFeatures, ...sendflowFeatures].map((feature, index) => (
                  <span key={`${feature}-${index}`}><b>✦</b>{feature}</span>
                ))}
              </div>
            </div>
          </div>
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

        <div className="pain-footer">
          <p>Se a operação já está cansada de cruzar lista, confirmação e conversa manualmente, a próxima edição pode começar diferente.</p>
          <a className="section-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            <span>Falar no WhatsApp</span><ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </section>
    </main>
  );
}
