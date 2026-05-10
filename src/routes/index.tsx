import { createFileRoute } from "@tanstack/react-router";
import { useEffect, useState } from "react";
import logo from "@/assets/logo.png";
import atvTraceLinhas from "@/assets/atv-trace-linhas.jpg";
import atvTraceCurvas from "@/assets/atv-trace-curvas.jpg";
import atvSombra from "@/assets/atv-sombra.jpg";
import atvNaoCombina from "@/assets/atv-nao-combina.jpg";
import atvVogalO from "@/assets/atv-vogal-o.jpg";
import atvPuzzle from "@/assets/atv-puzzle-palavras.jpg";
import atvFormando from "@/assets/atv-formando-palavras.jpg";
import atvColorir from "@/assets/atv-colorir-polvo.jpg";
import bonusHistorinha from "@/assets/bonus-historinha.jpg";
import bonusCaligrafia from "@/assets/bonus-caligrafia.jpg";
import bonusRotina from "@/assets/bonus-rotina.jpg";
import caixas from "@/assets/caixas-produto.jpg";
import { appendParamsToUrl, trackInitiateCheckout, trackViewContent } from "@/lib/tracking";

export const Route = createFileRoute("/")({
  component: Index,
});

const CHECKOUT_URL = "https://pay.lowify.com.br/checkout?product_id=PoFJn0";
const SCROLL_TARGET = "ultima-oportunidade";

function CTAButton({ children, variant = "green" }: { children: React.ReactNode; variant?: "green" | "orange" }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    document.getElementById(SCROLL_TARGET)?.scrollIntoView({ behavior: "smooth", block: "start" });
  };
  return (
    <a href={`#${SCROLL_TARGET}`} onClick={handleClick} className={`btn-cta ${variant === "orange" ? "btn-cta-orange" : ""}`}>
      {children}
    </a>
  );
}

function CheckoutButton({ children, className = "btn-cta mt-5" }: { children: React.ReactNode; className?: string }) {
  const handleClick = (e: React.MouseEvent<HTMLAnchorElement>) => {
    e.preventDefault();
    trackInitiateCheckout({ content_name: "Kit Pequeno Inteligente", value: 29.9, currency: "BRL" });
    window.open(appendParamsToUrl(CHECKOUT_URL), "_blank", "noopener,noreferrer");
  };
  return (
    <a href={CHECKOUT_URL} onClick={handleClick} target="_blank" rel="noopener noreferrer" className={className}>
      {children}
    </a>
  );
}

const ACTIVITIES = [
  { src: atvTraceLinhas, label: "Trace as linhas" },
  { src: atvTraceCurvas, label: "Trace as curvas" },
  { src: atvSombra, label: "Combine a sombra" },
  { src: atvNaoCombina, label: "Não combina" },
  { src: atvVogalO, label: "Vogal O" },
  { src: atvPuzzle, label: "Puzzle de palavras" },
  { src: atvFormando, label: "Formando palavras" },
  { src: atvColorir, label: "Vamos colorir" },
];

function PhoneCarousel({ total = 34, startAt = 27 }: { total?: number; startAt?: number }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const t = setInterval(() => setI((p) => (p + 1) % ACTIVITIES.length), 2400);
    return () => clearInterval(t);
  }, []);
  const next = () => setI((p) => (p + 1) % ACTIVITIES.length);
  const prev = () => setI((p) => (p - 1 + ACTIVITIES.length) % ACTIVITIES.length);

  return (
    <div className="relative mx-auto max-w-[280px]">
      <div className="phone-frame">
        <div className="phone-screen relative">
          {ACTIVITIES.map((img, idx) => (
            <img
              key={idx}
              src={img.src}
              alt={img.label}
              loading="lazy"
              className={`absolute inset-0 h-full w-full object-cover transition-opacity duration-700 ${
                idx === i ? "opacity-100" : "opacity-0"
              }`}
            />
          ))}
          <div className="absolute right-3 top-3 rounded-full bg-black/70 px-2 py-1 text-[10px] font-bold text-white">
            {startAt + i} de {total}
          </div>
        </div>
      </div>
      <button
        aria-label="Anterior"
        onClick={prev}
        className="absolute -left-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-foreground shadow-card hover:bg-white"
      >
        ‹
      </button>
      <button
        aria-label="Próximo"
        onClick={next}
        className="absolute -right-3 top-1/2 -translate-y-1/2 grid h-9 w-9 place-items-center rounded-full bg-white/90 text-foreground shadow-card hover:bg-white"
      >
        ›
      </button>
    </div>
  );
}

function StarRow() {
  return (
    <div className="flex items-center justify-center gap-2">
      <div className="flex -space-x-2">
        {["👩🏽", "👩🏻", "👩🏼", "👩🏾"].map((e, i) => (
          <div
            key={i}
            className="grid h-9 w-9 place-items-center rounded-full border-2 border-white bg-gradient-to-br from-orange-200 to-pink-300 text-lg shadow"
          >
            {e}
          </div>
        ))}
      </div>
      <div className="flex flex-col items-start leading-tight">
        <div className="text-amber-400">★★★★★</div>
        <div className="text-[11px] font-bold text-white/95">4,9 de 5 (927)</div>
      </div>
    </div>
  );
}

function Pain({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card">
      <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-red-100 text-red-600 font-black">✕</span>
      <p className="text-sm font-semibold text-foreground">{children}</p>
    </div>
  );
}

function FAQItem({ q, a, defaultOpen = false }: { q: string; a: string; defaultOpen?: boolean }) {
  const [open, setOpen] = useState(defaultOpen);
  return (
    <div className="rounded-2xl bg-white shadow-card">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex w-full items-center gap-3 px-5 py-4 text-left"
      >
        <span className="text-2xl font-light text-foreground/60 w-5">{open ? "−" : "+"}</span>
        <span className="font-bold text-foreground">{q}</span>
      </button>
      {open && <div className="px-5 pb-5 pl-12 text-sm leading-relaxed text-foreground/80">{a}</div>}
    </div>
  );
}

function FloatingNotification() {
  const names = ["Neide", "Priscila", "Fernanda", "Ana", "Carla", "Juliana", "Maria", "Rafael"];
  const [n, setN] = useState(names[0]);
  const [show, setShow] = useState(true);
  useEffect(() => {
    let i = 0;
    const t = setInterval(() => {
      setShow(false);
      setTimeout(() => {
        i = (i + 1) % names.length;
        setN(names[i]);
        setShow(true);
      }, 400);
    }, 6000);
    return () => clearInterval(t);
  }, []);
  return (
    <div
      className={`fixed bottom-4 left-4 z-50 flex items-center gap-2 rounded-full bg-white px-4 py-2 shadow-card transition-all duration-500 ${
        show ? "opacity-100 translate-y-0" : "opacity-0 translate-y-2"
      }`}
    >
      <span className="grid h-6 w-6 place-items-center rounded-full bg-green-500 text-xs font-black text-white">✓</span>
      <span className="text-sm">
        <strong>{n}</strong> <span className="text-foreground/60">acabou de comprar</span>
      </span>
    </div>
  );
}

function Index() {
  useEffect(() => {
    trackViewContent({ content_name: "Kit Pequeno Inteligente", content_type: "product", value: 29.9, currency: "BRL" });
  }, []);
  return (
    <main className="overflow-x-hidden">
      {/* HERO */}
      <section className="bg-hero px-5 pt-10 pb-12">
        <div className="mx-auto max-w-md text-center">
          <img src={logo} alt="Pequeno Inteligente" className="mx-auto h-24 w-auto" />

          <h1 className="mt-4 text-3xl font-black leading-tight text-white text-shadow-soft">
            <span className="highlight-bar">Menos</span> tempo planejando.
            <br />
            <span className="highlight-bar">Mais</span> tempo ensinando.
          </h1>

          <p className="mt-5 text-[15px] leading-relaxed text-white">
            Tenha acesso a <strong>+ de 5.000 atividades prontas</strong> para Educação Infantil,
            aplique em minutos, mesmo com a <strong>rotina corrida</strong> da sala de aula. ✨
          </p>

          <p className="mt-4 text-[13px] leading-relaxed text-white/95">
            Um acervo completo em PDF para professoras e pedagogas que querem aulas organizadas,
            lúdicas, sem estresse e sem precisar criar tudo do zero.
          </p>

          <div className="mt-5">
            <StarRow />
          </div>

          <div className="mt-8">
            <PhoneCarousel />
          </div>

          <div className="mt-8">
            <CTAButton>Quero Facilitar Minhas Aulas Agora!</CTAButton>
          </div>
        </div>
      </section>

      {/* DORES */}
      <section className="bg-purple-gradient px-5 py-14">
        <div className="mx-auto max-w-md">
          <h2 className="text-center text-2xl font-black text-white text-shadow-soft">
            Se você é professora,
            <br />
            provavelmente isso já te ocorreu... 😩
          </h2>

          <div className="mt-8 space-y-3">
            <Pain>Chegou em casa cansada e ainda precisava montar atividades</Pain>
            <Pain>Perdeu horas procurando material pronto</Pain>
            <Pain>Teve que improvisar aula por falta de tempo</Pain>
            <Pain>Sentiu culpa por não entregar algo melhor</Pain>
          </div>

          <div className="mt-6 flex items-center gap-3 rounded-2xl bg-white p-4 shadow-card">
            <span className="grid h-10 w-10 shrink-0 place-items-center rounded-full bg-green-500 text-xl font-black text-white">
              ✓
            </span>
            <p className="text-[15px] font-semibold leading-snug text-foreground">
              O <strong>Kit Pequeno Inteligente</strong> foi criado exatamente para
              <strong> acabar com isso!</strong> ❤️
            </p>
          </div>
        </div>
      </section>

      {/* O QUE É */}
      <section className="bg-purple-gradient px-5 pb-14">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-2xl font-black text-white text-shadow-soft">
            O que é o Kit Pequeno Inteligente?
          </h2>
          <p className="mt-4 text-[14px] leading-relaxed text-white">
            O Kit Pequeno Inteligente é um acervo digital com mais de{" "}
            <strong>5.000 atividades prontas em PDF</strong>, pensado para facilitar o planejamento
            e tornar suas aulas mais dinâmicas, organizadas e atrativas para as crianças.
          </p>

          <div className="mt-5 inline-flex items-center gap-2 rounded-lg bg-primary px-4 py-2 text-sm font-bold text-white">
            🖍️ Você imprime e aplica!
          </div>

          <div className="mt-6">
            <PhoneCarousel />
          </div>

          <div className="mt-8">
            <CTAButton>Quero Parar de Perder Tempo!</CTAButton>
          </div>
        </div>
      </section>

      {/* TUDO QUE VAI RECEBER */}
      <section className="bg-purple-gradient px-5 pb-14">
        <div className="mx-auto max-w-md">
          <h2 className="text-center text-2xl font-black text-white text-shadow-soft">
            Tudo o que você vai
            <br />
            receber ao acessar o Kit
          </h2>

          <div className="mt-6 rounded-2xl bg-white p-4 shadow-card flex items-center gap-3">
            <span className="text-2xl">🎁</span>
            <div className="text-left">
              <p className="font-black text-foreground">3 Arquivos BÔNUS</p>
              <p className="text-xs font-bold text-green-600">BÔNUS EXCLUSIVO DESSA OFERTA</p>
            </div>
          </div>

          <ul className="mt-4 space-y-3">
            {[
              "+ de 5.000 atividades prontas para imprimir",
              "Vogais, alfabeto e palavrinhas",
              "Famílias silábicas simples e complexas",
              "Numerais e atividades de contagem",
              "Pintura e traçados",
              "Lógica, percepção e coordenação motora",
              "Atividades de ligar os pontos",
            ].map((it) => (
              <li key={it} className="flex items-center gap-3 rounded-xl bg-white px-4 py-3 shadow-card">
                <span className="grid h-7 w-7 shrink-0 place-items-center rounded-full bg-green-500 text-white text-sm font-black">✓</span>
                <span className="text-sm font-semibold text-foreground">{it}</span>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* PARA QUEM */}
      <section className="bg-purple-gradient px-5 pb-14">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-2xl font-black text-white text-shadow-soft">
            Para quem são as nossas atividades 👇
          </h2>

          <div className="mt-6 space-y-4 text-left">
            <div className="rounded-2xl bg-white/95 p-5 shadow-card">
              <h3 className="text-center text-lg font-black text-foreground">Para professoras 👩‍🏫</h3>
              <ul className="mt-3 space-y-1 text-[14px] font-semibold text-foreground">
                <li>– Menos tempo criando, mais aplicando</li>
                <li>– Planejamento pronto em PDF</li>
                <li>– Rotina pedagógica mais organizada</li>
                <li>– Aulas mais dinâmicas</li>
                <li>– Mais controle e menos estresse</li>
              </ul>
            </div>
            <div className="rounded-2xl bg-white/95 p-5 shadow-card">
              <h3 className="text-center text-lg font-black text-foreground">Para Pais 👨‍👩‍👧</h3>
              <ul className="mt-3 space-y-1 text-[14px] font-semibold text-foreground">
                <li>– Tire os pequenos das telas</li>
                <li>– Brinque e ensine de forma leve</li>
                <li>– Estimule o aprendizado mesmo nas férias</li>
              </ul>
            </div>
          </div>

          <div className="mt-7">
            <CTAButton>Quero Usar o Material Agora!</CTAButton>
          </div>
        </div>
      </section>

      {/* PROVA SOCIAL — Carrossel estilo Instagram */}
      <SocialProofCarousel />


      {/* OFERTA */}
      <section id="oferta" className="bg-soft-blue px-5 pb-14">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-xl font-black text-foreground">
            ⏰ Criar tudo isso do zero levaria meses de trabalho.
          </h2>

          <img
            src={caixas}
            alt="Kit Pequeno Inteligente"
            loading="lazy"
            className="mx-auto mt-5 w-full max-w-sm rounded-xl"
          />

          <p className="mt-5 text-[15px] font-bold text-foreground">
            Hoje, você pode ter tudo pronto por menos do que o valor de um lanche.
          </p>

          <div className="mt-5">
            <p className="text-3xl font-black price-old">De R$297,00</p>
            <p className="text-3xl font-black price-new">Por R$29,90</p>
            <p className="text-xs font-bold text-foreground">(Valor promocional somente HOJE)</p>
          </div>

          <div className="mt-6">
            <CTAButton>Quero Aproveitar Essa Condição Agora!</CTAButton>
          </div>
        </div>
      </section>

      {/* BÔNUS */}
      <section className="bg-purple-gradient px-5 py-14">
        <div className="mx-auto max-w-md space-y-6">
          <BonusCard
            n={1}
            title="Primeira Historinha"
            img={bonusHistorinha}
            description={
              <>
                Nesse bônus, você terá acesso a <strong>Historinha Pula e Pula</strong> para
                trabalhar a imaginação e percepção do pequeno.
              </>
            }
            originalPrice="R$ 20,00"
          />
          <BonusCard
            n={2}
            title="Desenvolvendo a Caligrafia"
            img={bonusCaligrafia}
            description={
              <>
                Nesse bônus, você terá acesso a <strong>Atividades de Caligrafia</strong> para
                trabalhar o desenvolvimento das crianças. O material é formado por números, letras,
                figuras e formas.
              </>
            }
            originalPrice="R$ 21,00"
          />
          <BonusCard
            n={3}
            title="Rotina do pequeno"
            img={bonusRotina}
            description={
              <>
                Nesse bônus, você terá acesso a <strong>Atividades de Rotina</strong> para ser
                preenchido com o dia da semana, estação do ano, sentimento, como está o dia, qual
                tarefinha irá fazer, rotina da manhã, tarde e noite.
              </>
            }
            originalPrice="R$ 21,00"
          />
        </div>
      </section>

      {/* ÚLTIMA OPORTUNIDADE — card escuro */}
      <section id="ultima-oportunidade" className="bg-soft-blue px-5 py-14">
        <div className="mx-auto max-w-md text-center">
          <h2 className="text-xl font-black text-foreground">
            <strong>Última oportunidade</strong> para garantir seu Kit Pequeno Inteligente
          </h2>

          <div className="mt-6 rounded-2xl bg-[oklch(0.22_0.06_260)] p-6 text-left shadow-card">
            <img src={logo} alt="" className="mx-auto h-20 w-auto" />

            <div className="mt-4 text-center">
              <p className="text-2xl font-black">
                <span className="line-through text-red-500">R$297</span>{" "}
                <span className="text-green-400">R$29,90</span>
              </p>
              <p className="text-xs font-bold text-white">Valor exclusivo somente HOJE!</p>
            </div>

            <ul className="mt-5 space-y-2 text-white text-sm font-bold">
              {[
                ["Kit P. Inteligente", "R$ 297,00"],
                ["BÔNUS  Historinha", "R$ 20,00"],
                ["BÔNUS Caligrafia", "R$ 21,00"],
                ["BÔNUS Rotina", "R$ 21,00"],
              ].map(([t, p]) => (
                <li key={t} className="flex items-center gap-2">
                  <span className="text-green-400">✅</span>
                  <span>{t}</span>
                  <span className="ml-auto line-through text-red-400 text-xs">{p}</span>
                </li>
              ))}
              <li className="flex items-center gap-2">
                <span>🛡️</span>
                <span>Garantia de 7 dias</span>
              </li>
            </ul>

            <CheckoutButton>COMPRAR AGORA</CheckoutButton>

            <p className="mt-4 text-center text-[11px] text-white/80">
              🛡️ <strong>Compra segura</strong> com <strong>garantia de 7 dias</strong>.
              <br />
              Receba seu acesso imediato após o pagamento.
            </p>
            <p className="mt-3 text-center text-[10px] text-white/60">
              Pix • PagarMe • VISA • Mastercard • Boleto
            </p>
          </div>
        </div>
      </section>

      {/* INFO CARDS */}
      <section className="bg-soft-blue px-5 pb-8">
        <div className="mx-auto max-w-md space-y-4">
          <div className="rounded-2xl bg-white p-5 text-center shadow-card">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-foreground text-2xl text-white">
              ✉️
            </div>
            <p className="mt-2 text-sm font-bold text-foreground">
              Receba no e-mail após<br/>
              <strong>confirmação do seu pagamento.</strong>
            </p>
          </div>
          <div className="rounded-2xl bg-white p-5 text-center shadow-card">
            <div className="mx-auto grid h-12 w-12 place-items-center rounded-full bg-foreground text-2xl text-white">
              📅
            </div>
            <p className="mt-2 text-lg font-black">
              Acesso <span style={{ color: "var(--cta-orange)" }}>Vitalício</span>
            </p>
            <p className="text-xs font-bold text-foreground">
              Você terá <strong>acesso vitalício</strong> a todo material, imprima quando quiser.
            </p>
          </div>
        </div>
      </section>

      {/* GARANTIA */}
      <section className="bg-soft-blue px-5 pb-14">
        <div className="mx-auto max-w-md rounded-2xl bg-white p-6 text-center shadow-card">
          <div className="mx-auto grid h-14 w-14 place-items-center rounded-full bg-foreground text-3xl text-white">
            🛡️
          </div>
          <p className="mt-3 text-2xl font-black">
            <span style={{ color: "var(--cta-orange)" }}>7 dias</span>
            <span className="text-foreground"> de garantia</span>
          </p>
          <p className="mt-2 text-sm leading-relaxed text-foreground">
            Se não amar dentro desse prazo,
            <br />
            <strong>devolveremos 100% do seu dinheiro.</strong>
          </p>
        </div>
      </section>

      {/* FAQ */}
      <section className="bg-hero px-5 py-14">
        <div className="mx-auto max-w-md">
          <h2 className="text-center text-2xl font-black text-white text-shadow-soft">
            Perguntas Frequentes
          </h2>
          <div className="mt-6 space-y-3">
            <FAQItem
              defaultOpen
              q="Como receberei os materiais após a compra?"
              a="Assim que a confirmação de pagamento for feita pela plataforma, você receberá um link por e-mail para fazer o download imediato de todos os materiais em PDF. É tudo 100% digital e rápido!"
            />
            <FAQItem
              q="Posso imprimir quantas vezes quiser?"
              a="Sim! Após a compra, você pode imprimir os materiais quantas vezes precisar para uso pessoal ou em sala de aula."
            />
            <FAQItem
              q="Preciso ter formação em pedagogia para usar os materiais?"
              a="Não. Os materiais foram pensados para serem aplicados por professores e também por pais sem formação específica."
            />
            <FAQItem
              q="E se eu não gostar ou achar que não valeu a pena?"
              a="Você estará 100% protegido pela nossa Garantia Incondicional de 7 Dias. Se dentro desse prazo sentir que o material não atendeu suas expectativas, é só solicitar o reembolso e seu dinheiro será devolvido sem burocracia."
            />
          </div>
          <div className="mt-6">
            <CTAButton variant="orange">Acessar Agora</CTAButton>
          </div>
        </div>
      </section>

      {/* FOOTER */}
      <footer className="bg-gradient-to-b from-[oklch(0.45_0.15_240)] to-[oklch(0.35_0.12_245)] px-5 py-10 text-white">
        <div className="mx-auto max-w-md">
          <h3 className="text-lg font-black">Pequeno Inteligente</h3>
          <p className="mt-2 text-sm text-white/80">2026 - Todos os direitos reservados.</p>
          <p className="mt-4 text-xs text-white/70">
            Termos de Uso | Políticas de Privacidade | Declaração de Resultados
          </p>
        </div>
      </footer>

      <FloatingNotification />
    </main>
  );
}

type IGComment = {
  avatar: string; // emoji or letter
  avatarBg: string;
  username: string;
  weeks: number;
  text: string;
  likes: number;
};

type WAMsg =
  | { side: "in" | "out"; type: "text"; text: string; time: string; read?: boolean }
  | { side: "in" | "out"; type: "pdf"; title: string; meta: string; time: string; read?: boolean }
  | { side: "in" | "out"; type: "image"; src: string; time: string; read?: boolean };

type WASlide = {
  comment: IGComment;
  statusTime: string;
  battery: number;
  signal: string;
  contactName: string;
  contactSub?: string;
  messages: WAMsg[];
  bannerBuyer?: string;
};

const SLIDES: WASlide[] = [
  {
    comment: {
      avatar: "G",
      avatarBg: "linear-gradient(135deg,#f58529,#dd2a7b,#8134af)",
      username: "glendathamires",
      weeks: 14,
      text: "Comprei e chegou direitinho!",
      likes: 1,
    },
    statusTime: "16:09",
    battery: 100,
    signal: "4G",
    contactName: "+55 82 ●●●●●●●●",
    contactSub: "online",
    messages: [
      { side: "out", type: "pdf", title: "Apostila de Leitura Letra Cursiva.pdf", meta: "28 páginas · 9,9 MB · pdf", time: "16:06", read: true },
      { side: "out", type: "pdf", title: "BÔNUS - Caligrafia.pdf", meta: "54 páginas · 11,4 MB · pdf", time: "16:06", read: true },
      { side: "in", type: "text", text: "Material lindo 😍\nMuito satisfeita, obrigada", time: "16:07" },
      { side: "out", type: "text", text: "Perfeito, fico feliz que tenha gostado, aproveitem bastante! ❤️😊", time: "16:08", read: true },
    ],
  },
  {
    comment: {
      avatar: "a",
      avatarBg: "linear-gradient(135deg,#b91c1c,#7f1d1d)",
      username: "aidieami",
      weeks: 12,
      text: "Adorei",
      likes: 0,
    },
    statusTime: "11:50",
    battery: 51,
    signal: "4G",
    contactName: "+55 91 ●●●●●●●●",
    contactSub: "online",
    messages: [
      { side: "in", type: "text", text: "Foi", time: "11:44" },
      { side: "in", type: "text", text: "Comprovante de transferência\nMERCADO PAGO IP LTDA", time: "11:44" },
      { side: "in", type: "text", text: "●●●●●●●●@gmail.com", time: "11:44" },
      { side: "out", type: "text", text: "Acabei de te enviar, confirma se deu tudo certo, por favor", time: "11:47", read: true },
      { side: "in", type: "text", text: "Tudo certo querido, muito obrigada", time: "11:47" },
      { side: "out", type: "text", text: "Perfeito, eu que agradeço pela sua compra! Esperamos que aproveite muito! 😊", time: "11:49", read: true },
    ],
    bannerBuyer: "Raissa",
  },
];

function SocialProofCarousel() {
  const [idx, setIdx] = useState(0);
  const total = SLIDES.length;
  const go = (d: number) => setIdx((i) => (i + d + total) % total);
  const slide = SLIDES[idx];

  return (
    <section
      className="relative px-4 py-12"
      style={{
        background:
          "linear-gradient(180deg, #b6a6e9 0%, #9aa9e8 35%, #7fb6e2 70%, #6fc1de 100%)",
      }}
    >
      <div className="mx-auto max-w-md text-center">
        <h2 className="text-2xl font-black leading-tight text-white drop-shadow-sm">
          📣 Professoras que já usam<br />o Kit no dia a dia 👩‍🏫
        </h2>

        {/* Comentário Instagram */}
        <div className="mt-6 rounded-2xl bg-white/95 p-3 shadow-card">
          <div className="rounded-xl bg-[#1c1c1e] px-3 py-3 text-left text-white">
            <div className="flex items-start gap-2">
              <div
                className="grid h-7 w-7 shrink-0 place-items-center rounded-full text-[11px] font-bold"
                style={{ background: slide.comment.avatarBg }}
              >
                {slide.comment.avatar}
              </div>
              <div className="flex-1">
                <p className="text-[12px]">
                  <span className="font-semibold">{slide.comment.username}</span>
                  <span className="text-white/50"> {slide.comment.weeks} sem</span>
                  <span className="text-white/50"> · </span>
                  <span className="text-rose-400">❤</span>
                  <span className="text-white/50"> pelo autor</span>
                </p>
                <p className="mt-0.5 text-[13px]">{slide.comment.text}</p>
                <p className="mt-1 text-[11px] text-white/50">
                  Responder &nbsp;&nbsp; Responder com um reel &nbsp;&nbsp; Ocultar
                </p>
              </div>
              <div className="flex flex-col items-center">
                <span className="text-rose-500">❤</span>
                {slide.comment.likes > 0 && (
                  <span className="text-[11px] text-white/70">{slide.comment.likes}</span>
                )}
              </div>
            </div>
          </div>
        </div>

        {/* Screenshot WhatsApp */}
        <div className="relative mt-4">
          {/* Setas */}
          <button
            aria-label="Anterior"
            onClick={() => go(-1)}
            className="absolute left-1 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-lg text-foreground shadow-md"
          >
            ‹
          </button>
          <button
            aria-label="Próximo"
            onClick={() => go(1)}
            className="absolute right-1 top-1/2 z-10 grid h-9 w-9 -translate-y-1/2 place-items-center rounded-full bg-white text-lg text-foreground shadow-md"
          >
            ›
          </button>

          <div className="overflow-hidden rounded-2xl bg-white p-2 shadow-card">
            <WhatsAppScreenshot slide={slide} />
          </div>

          {/* Banner "acabou de comprar" */}
          {slide.bannerBuyer && (
            <div className="mt-3 flex items-center gap-3 rounded-xl bg-[#22c55e] px-4 py-3 text-left text-white shadow-card">
              <div className="grid h-8 w-8 place-items-center rounded-full bg-white text-[#16a34a]">✓</div>
              <p className="text-sm">
                <span className="font-bold">{slide.bannerBuyer}</span> acabou de comprar
              </p>
            </div>
          )}
        </div>

        {/* Pill URL */}
        <div className="mt-5 inline-flex items-center gap-2 rounded-full bg-[#1c1c1e] px-4 py-2 text-white shadow-card">
          <span className="grid h-5 w-5 place-items-center rounded-full bg-white text-[10px] text-[#1c1c1e]">📕</span>
          <span className="text-[13px] font-semibold">pequenointeligente.com</span>
          <span className="text-[12px] text-white/60">— Privado</span>
        </div>

        {/* Dots */}
        <div className="mt-4 flex justify-center gap-1.5">
          {SLIDES.map((_, i) => (
            <button
              key={i}
              aria-label={`Slide ${i + 1}`}
              onClick={() => setIdx(i)}
              className={`h-1.5 rounded-full transition-all ${i === idx ? "w-6 bg-white" : "w-1.5 bg-white/50"}`}
            />
          ))}
        </div>
      </div>
    </section>
  );
}

function WhatsAppScreenshot({ slide }: { slide: WASlide }) {
  return (
    <div className="overflow-hidden rounded-xl">
      {/* Status bar */}
      <div className="flex items-center justify-between bg-[#0b1014] px-4 pt-2 pb-1 text-[11px] text-white">
        <span className="font-semibold">{slide.statusTime}</span>
        <div className="flex items-center gap-1">
          <span>●●●</span>
          <span>{slide.signal}</span>
          <span className="rounded-sm border border-white/70 px-1 text-[9px]">{slide.battery}</span>
        </div>
      </div>
      {/* Header */}
      <div className="flex items-center gap-2 bg-[#1f2c33] px-3 py-2 text-white">
        <span className="text-base text-white/80">‹</span>
        <span className="text-[10px] text-white/70">384</span>
        <div className="grid h-7 w-7 place-items-center rounded-full bg-pink-300 text-xs">👩</div>
        <div className="flex-1 text-left">
          <p className="text-[12px] font-semibold">{slide.contactName}</p>
        </div>
        <span className="text-sm">📷</span>
        <span className="text-sm">📞</span>
      </div>

      {/* Chat */}
      <div
        className="space-y-2 px-3 py-3"
        style={{
          background:
            "linear-gradient(180deg,#3a2b1e 0%, #5b4a35 40%, #b08a5c 100%)",
          minHeight: 360,
        }}
      >
        {slide.messages.map((m, i) => (
          <div key={i} className={`flex ${m.side === "out" ? "justify-end" : "justify-start"}`}>
            <div
              className={`max-w-[85%] rounded-lg px-2 py-1.5 text-[12px] leading-snug shadow ${
                m.side === "out" ? "bg-[#005c4b] text-white" : "bg-[#202c33] text-white"
              }`}
            >
              {m.type === "text" && (
                <>
                  <p className="whitespace-pre-line">{m.text}</p>
                  <p className="mt-0.5 text-right text-[9px] text-white/60">
                    {m.time} {m.read && <span className="text-sky-300">✓✓</span>}
                  </p>
                </>
              )}
              {m.type === "pdf" && (
                <div className="flex items-center gap-2">
                  <div className="grid h-9 w-9 place-items-center rounded bg-rose-600 text-[9px] font-bold">PDF</div>
                  <div className="min-w-0">
                    <p className="truncate text-[12px] font-medium">{m.title}</p>
                    <p className="truncate text-[10px] text-white/70">{m.meta}</p>
                    <p className="mt-0.5 text-right text-[9px] text-white/60">
                      {m.time} {m.read && <span className="text-sky-300">✓✓</span>}
                    </p>
                  </div>
                </div>
              )}
            </div>
          </div>
        ))}
      </div>

      {/* Input bar */}
      <div className="flex items-center gap-2 bg-[#1f2c33] px-3 py-2 text-white">
        <span className="grid h-6 w-6 place-items-center rounded-full bg-white/10 text-sm">+</span>
        <div className="h-6 flex-1 rounded-full bg-[#2a3942]" />
        <span>📷</span>
        <span>🎤</span>
      </div>
    </div>
  );
}

function BonusCard({
  n,
  title,
  img,
  description,
  originalPrice,
}: {
  n: number;
  title: string;
  img: string;
  description: React.ReactNode;
  originalPrice: string;
}) {
  return (
    <div className="overflow-hidden rounded-2xl bg-white shadow-card">
      <div className="px-6 pt-6 text-center">
        <p className="text-sm font-bold text-foreground">🎁 Bônus {n}</p>
        <h3 className="mt-1 text-2xl font-black text-foreground">{title}</h3>
      </div>
      <div className="px-6 pt-4">
        <img src={img} alt={title} loading="lazy" className="w-full rounded-lg" />
      </div>
      <div className="px-6 py-5 text-center text-[14px] leading-relaxed text-foreground">
        {description}
      </div>
      <div className="bg-[var(--cta-orange)] px-6 py-4 text-center">
        <p className="text-sm text-foreground">
          de <span className="line-through opacity-70">{originalPrice}</span> e você levará
        </p>
        <p className="text-2xl font-black text-foreground">DE GRAÇA</p>
      </div>
    </div>
  );
}
