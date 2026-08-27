/**
 * Estilo: Afterglow Signal — landing editorial de evento, com carvão, laranja solar,
 * rosa elétrico e azul-cobalto. Headline sempre em superfície sólida; mídia comprova cenas reais.
 */
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, MoveRight } from "lucide-react";
import {
  Carousel,
  CarouselContent,
  CarouselItem,
  CarouselNext,
  CarouselPrevious,
} from "@/components/ui/carousel";

const stories = [
  {
    number: "01",
    eyebrow: "Antes do palco",
    title: "“Confirmado” não paga cadeira vazia.",
    copy: "Você não precisa adivinhar quantos coffees pedir. Precisa de uma conversa que faça o inscrito lembrar por que disse que vinha.",
    image: "/manus-storage/sendflow-card-no-show_6c89a640.jpg",
    alt: "Cadeiras vazias em uma sala de evento antes de uma palestra",
  },
  {
    number: "02",
    eyebrow: "Na porta",
    title: "A lista certa não mora em cinco abas.",
    copy: "Quando alguém chega, o time deveria receber o participante. Não abrir a caça ao print do WhatsApp na frente da fila.",
    image: "/manus-storage/sendflow-card-checkin_74cf492d.jpg",
    alt: "Participantes chegando a um credenciamento organizado de evento",
  },
  {
    number: "03",
    eyebrow: "Depois da última foto",
    title: "A energia dura mais que o palco.",
    copy: "O evento acabou. A conversa boa não precisa acabar junto. Conteúdo, convite e próximo passo ainda fazem sentido enquanto tudo está fresco.",
    image: "/manus-storage/sendflow-card-followup_e0c3d431.jpg",
    alt: "Produtora fazendo follow-up depois de um evento em processo de desmontagem",
  },
];

const workflow = [
  ["01", "Prepara", "A comunidade entra sabendo o que vai acontecer e por que vale aparecer."],
  ["02", "Acompanha", "O time enxerga presença, interesse e conversa sem criar mais uma planilha."],
  ["03", "Continua", "A próxima mensagem chega com contexto, enquanto o evento ainda mora na cabeça."],
];

export default function Home() {
  const [carouselApi, setCarouselApi] = useState<any>(null);
  const [carouselPaused, setCarouselPaused] = useState(false);

  useEffect(() => {
    if (!carouselApi || carouselPaused) return;
    const timer = window.setInterval(() => carouselApi.scrollNext(), 3400);
    return () => window.clearInterval(timer);
  }, [carouselApi, carouselPaused]);

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
        });
      },
      { threshold: 0.12 }
    );

    document.querySelectorAll(".reveal").forEach((element) => observer.observe(element));
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const dot = document.querySelector<HTMLElement>(".cursor-dot");
    const ring = document.querySelector<HTMLElement>(".cursor-ring");
    if (!dot || !ring) return;

    let targetX = window.innerWidth / 2;
    let targetY = window.innerHeight / 2;
    let currentX = targetX;
    let currentY = targetY;
    let frame = 0;

    const move = (event: PointerEvent) => {
      targetX = event.clientX;
      targetY = event.clientY;
      dot.style.transform = `translate3d(${targetX}px, ${targetY}px, 0) translate(-50%, -50%)`;
    };

    const animate = () => {
      currentX += (targetX - currentX) * 0.17;
      currentY += (targetY - currentY) * 0.17;
      ring.style.transform = `translate3d(${currentX}px, ${currentY}px, 0) translate(-50%, -50%)`;
      frame = window.requestAnimationFrame(animate);
    };

    const enter = () => ring.classList.add("is-active");
    const leave = () => ring.classList.remove("is-active");
    const targets = Array.from(document.querySelectorAll("a, button"));
    targets.forEach((target) => {
      target.addEventListener("pointerenter", enter);
      target.addEventListener("pointerleave", leave);
    });
    window.addEventListener("pointermove", move);
    frame = window.requestAnimationFrame(animate);

    return () => {
      window.removeEventListener("pointermove", move);
      targets.forEach((target) => {
        target.removeEventListener("pointerenter", enter);
        target.removeEventListener("pointerleave", leave);
      });
      window.cancelAnimationFrame(frame);
    };
  }, []);

  return (
    <main className="landing-root">
      <div className="cursor-dot" aria-hidden="true" />
      <div className="cursor-ring" aria-hidden="true" />

      <section className="hero" id="inicio">
        <div className="hero-gridline" aria-hidden="true" />
        <header className="site-header">
          <a className="brand" href="#inicio" aria-label="SendFlow Eventos, início">
            <img src="/manus-storage/sendflow-events-mark_a44e0f72.png" alt="" />
            <span className="brand-name">sendflow</span><span className="brand-dot" aria-hidden="true" />
            <small>eventos</small>
          </a>

          <nav className="main-nav" aria-label="Navegação principal">
            <a href="#sinais">o problema</a>
            <a href="#fluxo">o fluxo</a>
            <a href="#conversa">a conversa</a>
          </nav>

          <a className="header-cta" href="https://sendflow.com.br/#planos" target="_blank" rel="noreferrer">
            ver SendFlow <ArrowUpRight size={15} aria-hidden="true" />
          </a>
        </header>

        <div className="hero-layout">
          <div className="hero-copy-panel">
            <div className="hero-kicker reveal">
              <span className="pulse-dot" />
              Comunidades de evento no WhatsApp, com contexto.
            </div>
            <h1 className="hero-title reveal">
              Seu evento não precisa virar uma <em>planilha cansada</em> na segunda-feira.
            </h1>
            <p className="hero-description reveal">
              O SendFlow ajuda a transformar confirmação, presença e conversa em uma comunidade que continua viva depois que a última foto sobe no grupo.
            </p>
            <div className="hero-action reveal">
              <a className="primary-cta" href="https://sendflow.com.br/#planos" target="_blank" rel="noreferrer">
                <span>Quero levar o SendFlow para meu próximo evento</span>
                <MoveRight size={22} aria-hidden="true" />
              </a>
              <p>Sem lista fria. Sem mensagem com cara de robô em dia de credenciamento.</p>
            </div>
          </div>

          <figure className="hero-media reveal" aria-label="Bastidores de um evento profissional em movimento">
            <img src="/manus-storage/sendflow-events-hero_b8b35a16.jpg" alt="Profissionais brasileiros em um evento corporativo após uma palestra" />
            <figcaption className="media-stamp">
              <span>Depois do check-in</span>
              <strong>a conversa começa</strong>
            </figcaption>
            <div className="media-orbit orbit-one" aria-hidden="true" />
            <div className="media-orbit orbit-two" aria-hidden="true" />
          </figure>
        </div>

        <div className="hero-index" aria-label="Etapas da jornada">
          <span>01</span><span>antes</span><i />
          <span>02</span><span>durante</span><i />
          <span>03</span><span>depois</span>
        </div>
      </section>

      <div className="pulse-strip" aria-label="Pontos centrais da página">
        <div className="pulse-track">
          <span>presença com contexto</span><b>✦</b>
          <span>menos caça ao print</span><b>✦</b>
          <span>pós-evento que continua</span><b>✦</b>
          <span>comunidade que volta</span><b>✦</b>
          <span>presença com contexto</span><b>✦</b>
          <span>menos caça ao print</span><b>✦</b>
          <span>pós-evento que continua</span><b>✦</b>
          <span>comunidade que volta</span><b>✦</b>
        </div>
      </div>

      <section className="signals-section" id="sinais">
        <div className="section-heading reveal">
          <p className="section-label">O que costuma acontecer</p>
          <h2>Quem organiza evento já sabe: a parte difícil não é só abrir a porta.</h2>
          <p className="section-intro">É não perder a pessoa no caminho — nem antes de chegar, nem depois de ir embora.</p>
        </div>

        <Carousel
          className="story-carousel reveal"
          opts={{ align: "start", loop: true }}
          setApi={setCarouselApi}
          onMouseEnter={() => setCarouselPaused(true)}
          onMouseLeave={() => setCarouselPaused(false)}
          onFocus={() => setCarouselPaused(true)}
          onBlur={() => setCarouselPaused(false)}
        >
          <CarouselContent className="story-track">
            {stories.map((story) => (
              <CarouselItem key={story.number} className="story-slide">
                <article className="story-card">
                  <div className="story-photo-wrap">
                    <img src={story.image} alt={story.alt} className="story-photo" />
                    <span className="story-number">{story.number}</span>
                  </div>
                  <div className="story-copy">
                    <p>{story.eyebrow}</p>
                    <h3>{story.title}</h3>
                    <div className="story-divider" />
                    <span>{story.copy}</span>
                  </div>
                </article>
              </CarouselItem>
            ))}
          </CarouselContent>
          <div className="carousel-controls" aria-label="Controles do carrossel">
            <CarouselPrevious className="carousel-control carousel-prev" aria-label="Ver história anterior"><ArrowLeft size={18} /></CarouselPrevious>
            <CarouselNext className="carousel-control carousel-next" aria-label="Ver próxima história"><ArrowRight size={18} /></CarouselNext>
            <span>o trilho continua — passe o mouse para pausar</span>
          </div>
        </Carousel>
      </section>

      <section className="truth-section">
        <div className="truth-statement reveal">
          <p className="section-label">A verdade simples</p>
          <h2>Grupo cheio é fácil.<br /><em>Grupo vivo</em> é outra história.</h2>
        </div>
        <div className="truth-copy reveal">
          <p>Todo produtor conhece a cena: 400 confirmações, coffee calculado, cadeira montada… e uma sala que parece que perdeu o último metrô.</p>
          <p>O evento passa, todo mundo diz que foi lindo e, dois dias depois, sobram fotos, três listas diferentes e a pergunta simpática: <strong>“afinal, quem vale chamar agora?”</strong></p>
          <span className="truth-note">A operação boa não elimina o humano. Ela dá contexto para ele aparecer na hora certa.</span>
        </div>
      </section>

      <section className="flow-section" id="fluxo">
        <div className="flow-header reveal">
          <p className="section-label">De antes até depois</p>
          <h2>Uma operação de comunidade que não pede mais heroísmo do seu time.</h2>
        </div>
        <div className="workflow-list">
          {workflow.map(([number, title, copy]) => (
            <article className="workflow-item reveal" key={number}>
              <span>{number}</span>
              <h3>{title}</h3>
              <p>{copy}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="closing-section" id="conversa">
        <div className="closing-ribbon" aria-hidden="true">A PRÓXIMA EDIÇÃO NÃO COMEÇA DO ZERO —</div>
        <div className="closing-copy reveal">
          <p className="section-label">Na próxima edição</p>
          <h2>Quando o evento vira comunidade, a próxima edição não começa do zero.</h2>
          <p>Se a sua operação já sente o peso de confirmar, receber e continuar a conversa, talvez faça sentido olhar o SendFlow por esse ângulo.</p>
          <a className="closing-cta" href="https://sendflow.com.br/#planos" target="_blank" rel="noreferrer">
            <span>Quero levar o SendFlow para meu próximo evento</span>
            <ArrowUpRight size={26} aria-hidden="true" />
          </a>
        </div>
        <div className="closing-mark reveal" aria-hidden="true">
          <img src="/manus-storage/sendflow-events-mark_a44e0f72.png" alt="" />
        </div>
      </section>

      <footer className="site-footer">
        <span>SendFlow / Eventos</span>
        <span>Protótipo estratégico de nicho · 2026</span>
        <a href="#inicio">voltar ao começo ↑</a>
      </footer>
    </main>
  );
}
