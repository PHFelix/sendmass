/**
 * Direção: hero inspirada na BEWM — mídia profissional em tela cheia, navegação discreta,
 * hierarquia sans premium e um único ponto de ação. A seção 2 preserva o carrossel aprovado.
 */
import { useEffect, useRef, useState } from "react";
import { ArrowUpRight, MessageCircle } from "lucide-react";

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

const storySteps = [
  {
    number: "01",
    eyebrow: "Antes da porta abrir",
    title: "A confirmação não pode morrer no print.",
    copy: "Antes do evento começar, o time já precisa saber quem confirmou, quem sumiu e quem merece um lembrete sem parecer cobrança de boleto vencido.",
    note: "Menos adivinhação. Mais gente certa na sala.",
    src: "/manus-storage/sendflow-section3-checkin_d53bea01.jpeg",
    alt: "Profissionais realizando credenciamento em evento corporativo",
  },
  {
    number: "02",
    eyebrow: "Durante o evento",
    title: "Interesse bom aparece no detalhe.",
    copy: "Pergunta feita, enquete respondida, participante ativo no grupo. É ali que alguém levanta a mão — só que sem tocar sino no palco.",
    note: "Participação deixa de ser sensação e vira sinal.",
    src: "/manus-storage/sendflow-section3-audience_3865638c.jpeg",
    alt: "Participantes atentos a uma apresentação em um evento",
  },
  {
    number: "03",
    eyebrow: "Logo depois",
    title: "O follow-up não pode esperar a ressaca da segunda.",
    copy: "Nas primeiras horas depois do evento, a conversa ainda está quente. Se o time demora, vira aquele “vamos marcar” que vai morar no calendário do nunca.",
    note: "Presença e intenção organizadas enquanto ainda importam.",
    src: "/manus-storage/sendflow-section3-followup_d7503f40.jpeg",
    alt: "Equipe discutindo dados e ações após uma reunião",
  },
  {
    number: "04",
    eyebrow: "Próxima edição",
    title: "Comunidade boa vende antes do anúncio.",
    copy: "Quando o relacionamento continua, a próxima edição não começa do zero. Começa com gente que já participou, respondeu, indicou e quer saber o que vem depois.",
    note: "O evento vira relacionamento, não só data no calendário.",
    src: "/manus-storage/sendflow-section3-community_b9605109.jpeg",
    alt: "Profissionais conversando durante um momento de networking",
  },
];

export default function Home() {
  const trailRefs = useRef<(HTMLSpanElement | null)[]>([]);
  const storyRef = useRef<HTMLElement | null>(null);
  const [activeStory, setActiveStory] = useState(0);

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
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          const step = entry.target as HTMLElement;
          if (entry.isIntersecting) setActiveStory(Number(step.dataset.storyStep));
        });
      },
      { rootMargin: "-27% 0px -48% 0px", threshold: 0.06 },
    );
    steps.forEach((step) => observer.observe(step));
    return () => observer.disconnect();
  }, []);

  return (
    <main className="landing-root">
      <div className="cursor-snake" aria-hidden="true">
        {Array.from({ length: 10 }, (_, index) => <span key={index} ref={(element) => { trailRefs.current[index] = element; }} />)}
      </div>

      <section className="event-hero" id="inicio">
        <div className="hero-media" aria-hidden="true">
          <img className="hero-scene" src="/manus-storage/sendflow-hero-checkin_43db464d.jpeg" alt="" />
          <img className="hero-scene" src="/manus-storage/sendflow-hero-conference_50fe803c.jpeg" alt="" />
          <img className="hero-scene" src="/manus-storage/sendflow-hero-networking_bab0ad37.jpeg" alt="" />
        </div>
        <div className="hero-shade" aria-hidden="true" />

        <header className="hero-nav">
          <a href="#inicio" className="wordmark" aria-label="SendFlow, início">
            <span className="wordmark-mark" aria-hidden="true"><i /><i /><i /></span>
            <span>sendflow</span>
          </a>
        </header>

        <div className="hero-content">
          <h1>Quando o palco apaga,<br />sua melhor oportunidade<br />não pode apagar <strong>junto.</strong></h1>
          <p className="hero-subheadline">O SendFlow transforma presença, participação e interesse em comunidade e próximas conversas — enquanto o evento ainda está vivo na cabeça.</p>
        </div>

        <div className="hero-footer">
          <a className="hero-cta hero-footer-cta" href={whatsappUrl} target="_blank" rel="noreferrer">
            <MessageCircle size={18} aria-hidden="true" />
            <span>Quero ver o SendFlow em ação</span>
            <ArrowUpRight size={20} aria-hidden="true" />
          </a>
          <div className="feature-rail" aria-label="Funcionalidades públicas do SendFlow">
            <p>o SendFlow cuida de</p>
            <div className="feature-track">
              {[...sendflowFeatures, ...sendflowFeatures].map((feature, index) => <span key={`${feature}-${index}`}><b>•</b>{feature}</span>)}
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
                <div className="pain-card-content"><p>{card.tag}</p><h3>{card.title}</h3><span>{card.copy}</span></div>
              </article>
            ))}
          </div>
        </div>
        <div className="pain-footer">
          <p>Se a operação já está cansada de cruzar lista, confirmação e conversa manualmente, a próxima edição pode começar diferente.</p>
          <a className="section-cta" href={whatsappUrl} target="_blank" rel="noreferrer"><span>Falar no WhatsApp</span><ArrowUpRight size={18} aria-hidden="true" /></a>
        </div>
      </section>

      <section className="story-section" ref={storyRef} id="como-funciona">
        <div className="story-intro">
          <p>O evento não termina na última foto</p>
          <h2>Ele continua quando o time sabe<br />o que fazer <em>com quem apareceu.</em></h2>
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
      </section>
    </main>
  );
}
