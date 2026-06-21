import React, { useState, useMemo } from "react";
import {
  Network,
  Terminal,
  Code2,
  Cpu,
  ChevronLeft,
  ChevronRight,
  Shuffle,
  ArrowLeft,
  Award,
  CheckCircle2,
  XCircle,
  RotateCw,
} from "lucide-react";

/* ----------------------------------------------------------------------- */
/* Design tokens                                                           */
/* ----------------------------------------------------------------------- */

const INK = "#EDF3EF"; // silkscreen white (primary text on dark)
const INK_MUTED = "#8FA89B"; // muted slate-green secondary text
const BOARD = "#0A1411"; // page background (soldermask black-green)
const PANEL = "#15281F"; // card surface
const PANEL_BACK = "#122620"; // card back surface
const COPPER = "#C8883A"; // base accent (copper trace)
const COPPER_SOFT = "rgba(200,136,58,0.18)";
const KNOW = "#4ADE80"; // mastered (LED green)
const LEARN = "#FB7148"; // still learning (LED amber/red)
const UNSEEN = "#2F4A3E"; // unseen dot

const FONT_DISPLAY = { fontFamily: "'Space Grotesk', sans-serif" };
const FONT_BODY = { fontFamily: "'IBM Plex Sans', sans-serif" };
const FONT_MONO = { fontFamily: "'JetBrains Mono', monospace" };

/* ----------------------------------------------------------------------- */
/* Content                                                                 */
/* ----------------------------------------------------------------------- */

const TOPICS = [
  {
    id: "net",
    name: "Hálózati ismeretek",
    prefix: "NET",
    desc: "IP-címzés, OSI-modell, protokollok",
    icon: Network,
    accent: "#5EC8D8",
  },
  {
    id: "py",
    name: "Programozási alapok",
    prefix: "PY",
    desc: "Python szintaxis, adatszerkezetek, vezérlés",
    icon: Terminal,
    accent: "#E8B339",
  },
  {
    id: "web",
    name: "Webkódolás",
    prefix: "WEB",
    desc: "HTML szemantika és CSS box modell",
    icon: Code2,
    accent: "#E8703A",
  },
  {
    id: "elec",
    name: "Elektronika és IT alapok",
    prefix: "EL",
    desc: "Áramkörök, logikai kapuk, számrendszerek",
    icon: Cpu,
    accent: COPPER,
  },
];

const CARDS = {
  net: [
    {
      q: "Hány bites egy IPv4-cím, és hány bites egy IPv6-cím?",
      a: "Az IPv4-cím 32 bites (4 oktett, pl. 192.168.1.1), az IPv6-cím pedig 128 bites (8 darab 16 bites csoport, pl. 2001:0db8::1). Az IPv6 bevezetésének fő oka az IPv4-címek kifogyása.",
    },
    {
      q: "Az OSI-modell mely rétegén működik a switch, és melyiken a router?",
      a: "A switch a 2. rétegen (adatkapcsolati réteg) működik, MAC-címek alapján továbbít kereteket egy hálózaton belül. A router a 3. rétegen (hálózati réteg) működik, IP-címek alapján irányítja a csomagokat különböző hálózatok között.",
    },
    {
      q: "Mi a fő különbség a TCP és az UDP protokoll között?",
      a: "A TCP kapcsolat-orientált, megbízható, garantálja a csomagok sorrendjét és kézbesítését (pl. weboldal, fájlátvitel). Az UDP kapcsolat nélküli, nem garantál kézbesítést, de gyorsabb, kisebb a többletterhelése (pl. videohívás, online játék).",
    },
    {
      q: "Mi a DNS feladata egy hálózatban?",
      a: "A DNS (Domain Name System) a könnyen megjegyezhető domain neveket (pl. www.pelda.hu) IP-címekre fordítja le, így a felhasználóknak nem kell numerikus címeket megjegyezniük.",
    },
    {
      q: "Mit jelent a /24-es alhálózati maszk, és hány hosztcímet tesz lehetővé?",
      a: "A /24 azt jelenti, hogy az IP-cím első 24 bitje a hálózati részt azonosítja (255.255.255.0). Ez 256 címet ad (2 a 8-on), amelyből 254 használható hosztcímként a hálózati és a broadcast cím kivételével.",
    },
    {
      q: "Mi a különbség a MAC-cím és az IP-cím között?",
      a: "A MAC-cím a hálózati kártya gyárilag beégetett, fizikai (hardver) azonosítója, 48 bites, és a helyi hálózaton belüli kommunikációhoz használt. Az IP-cím logikai, szoftveresen beállítható cím, amely a hálózatok közötti útválasztáshoz szükséges.",
    },
    {
      q: "Mire szolgál a tűzfal (firewall) egy hálózatban?",
      a: "A tűzfal a be- és kimenő hálózati forgalmat előre meghatározott szabályok alapján szűri, ezzel védi a hálózatot a jogosulatlan hozzáféréstől és a kártevőktől.",
    },
  ],
  py: [
    {
      q: "Mi a fő különbség a lista (list) és a tuple között Pythonban?",
      a: "A lista módosítható (mutable): elemei hozzáadhatók, törölhetők, módosíthatók, pl. [1, 2, 3]. A tuple nem módosítható (immutable): létrehozás után tartalma nem változtatható, pl. (1, 2, 3). A tuple emiatt gyorsabb és biztonságosabb, ha az adatok nem változhatnak.",
    },
    {
      q: "Milyen tartományt ad vissza a range(1, 5) függvény?",
      a: "A range(1, 5) az 1, 2, 3, 4 számokat adja vissza. A kezdőérték (1) benne van a tartományban, a záróérték (5) viszont kizárt, nem szerepel az eredményben.",
    },
    {
      q: "Mi a különbség a == és az is operátor között?",
      a: "A == az értékegyezőséget vizsgálja, tehát hogy a két objektum tartalma megegyezik-e. Az is az azonosságot vizsgálja, tehát hogy a két változó ugyanarra a memóriabeli objektumra mutat-e.",
    },
    {
      q: "Hogyan néz ki egy függvény definíciójának alapszintaxisa Pythonban?",
      a: "A def kulcsszóval kezdődik, utána a függvény neve, zárójelben a paraméterek, majd kettőspont zárja a sort. A törzs behúzással tartozik a függvényhez, az eredményt a return utasítás adja vissza a hívónak.",
    },
    {
      q: "Mikor érdemes for ciklust, és mikor while ciklust használni?",
      a: "A for ciklust akkor használjuk, ha előre tudjuk, hányszor vagy milyen elemeken kell végigfutni, például egy lista bejárásakor. A while ciklust akkor, ha egy feltétel teljesüléséig kell ismételni egy műveletet, és a futások száma előre nem ismert.",
    },
    {
      q: "Mit eredményez ez a list comprehension: [x*x for x in range(5)]?",
      a: "Létrehoz egy listát a 0-tól 4-ig terjedő számok négyzeteiből: [0, 1, 4, 9, 16]. A list comprehension a lista tömör felépítésére szolgál, ciklus és append hívások helyett.",
    },
    {
      q: "Mi a különbség a print() és a return utasítás között egy függvényen belül?",
      a: "A print() csak kiírja az értéket a képernyőre, de a függvény ezzel nem ad vissza semmit a hívó kódnak. A return ténylegesen visszaadja az értéket a függvényhívás helyére, ahol az egy változóban eltárolható és továbbhasználható.",
    },
  ],
  web: [
    {
      q: "Mi a különbség a HTML id és class attribútuma között?",
      a: "Az id egyedi azonosító, egy dokumentumban egy adott érték csak egyszer fordulhat elő, CSS-ben kettőskereszttel (#) hivatkozunk rá. A class több elemre is alkalmazható, egy elem akár több class-t is kaphat, CSS-ben ponttal (.) hivatkozunk rá.",
    },
    {
      q: "Mi a különbség a CSS margin és padding tulajdonsága között?",
      a: "A padding a tartalom és az elem szegélye (border) közötti belső térköz. A margin az elem szegélye és a szomszédos elemek közötti külső térköz. Együtt alkotják a CSS box modellt: tartalom – padding – border – margin.",
    },
    {
      q: "Sorolj fel legalább négy szemantikus HTML5 elemet, és röviden mondd el mire valók!",
      a: "Például a header a fejlécre, a nav a navigációra, a main a fő tartalomra, az article egy önálló tartalmi egységre, a section egy tartalmi szakaszra, a footer pedig a lábléc jelölésére szolgál. Ezek jelzik a böngészőnek és a keresőmotoroknak a tartalom szerepét, javítva az olvashatóságot és a kereshetőséget.",
    },
    {
      q: "Milyen értékeket vehet fel a CSS position tulajdonsága, és mit jelentenek?",
      a: "static az alapértelmezett, normál dokumentumfolyam szerinti elhelyezés. relative a normál helyéhez képest tolja el az elemet. absolute a legközelebbi pozicionált szülőhöz igazítja, kikerülve a dokumentumfolyamból. fixed a böngészőablakhoz rögzíti. sticky görgetésig relatív, utána fixálttá válik.",
    },
    {
      q: "Mi a flexbox elrendezési modell fő célja a CSS-ben?",
      a: "A flexbox egydimenziós, sor vagy oszlop irányú elrendezést tesz lehetővé, megkönnyítve az elemek igazítását, sorrendjét és a rendelkezésre álló hely rugalmas elosztását, ezzel ideális reszponzív felületek kialakításához.",
    },
    {
      q: "Milyen attribútumokkal adjuk meg egy hivatkozás (a elem) célját és megnyitási módját?",
      a: "A href attribútum adja meg a cél URL-t, például href=\"https://pelda.hu\". A target=\"_blank\" attribútummal érhető el, hogy a link új böngészőlapon nyíljon meg.",
    },
    {
      q: "Mi a különbség a block és az inline megjelenítésű HTML elemek között?",
      a: "A block szintű elemek, mint a div vagy a p, új sorban kezdődnek és a teljes rendelkezésre álló szélességet elfoglalják. Az inline elemek, mint a span vagy az a, nem törnek sort, csak a saját tartalmuk szélességét foglalják el, és egymás mellé rendezhetők.",
    },
  ],
  elec: [
    {
      q: "Mondd ki Ohm törvényét, és írd fel a képletét!",
      a: "Ohm törvénye szerint egy fogyasztón eső feszültség egyenesen arányos a rajta átfolyó árammal: U = I × R, ahol U a feszültség voltban, I az áramerősség amperben, R pedig az ellenállás ohmban kifejezve.",
    },
    {
      q: "Hogyan működik az AND és az OR logikai kapu?",
      a: "Az AND kapu kimenete csak akkor 1 (igaz), ha mindkét bemenet 1. Az OR kapu kimenete akkor 1, ha legalább az egyik bemenet 1. Ha mindkét bemenet 0, mindkét kapu kimenete is 0 lesz.",
    },
    {
      q: "Hogyan írjuk fel a decimális 13-as számot kettes (bináris) számrendszerben?",
      a: "A decimális 13 kettes számrendszerben 1101, mivel 8 + 4 + 0 + 1 = 13. Az átváltás a kettő hatványaival (1, 2, 4, 8, 16…) történő felbontással végezhető el.",
    },
    {
      q: "Mi a kondenzátor szerepe egy elektronikus áramkörben?",
      a: "A kondenzátor elektromos töltést, energiát tárol egy elektromos mező formájában, majd azt képes leadni. Szűrésre, jelsimításra, energiatárolásra és időzítő áramkörökben is gyakran használják.",
    },
    {
      q: "Mi a fő különbség az analóg és a digitális jel között?",
      a: "Az analóg jel folytonos, egy adott tartományon belül végtelen sok értéket vehet fel, például a hangerő. A digitális jel diszkrét, csak meghatározott, jellemzően két értéket vehet fel, bitek, vagyis 0 és 1 formájában kódolva.",
    },
    {
      q: "Mi a különbség a RAM és a ROM memória között?",
      a: "A RAM, vagyis Random Access Memory felejtő, írható-olvasható memória, amely a futó programok adatait tárolja, de áramszünet esetén tartalma elvész. A ROM, vagyis Read-Only Memory nem felejtő, jellemzően csak olvasható memória, amely áramszünet után is megőrzi tartalmát, például a BIOS-t.",
    },
    {
      q: "Hogyan működik a NOT és a XOR logikai kapu?",
      a: "A NOT kapu, vagyis inverter megfordítja a bemenetet: 0-ból 1-et, 1-ből 0-t készít. A XOR, azaz kizáró vagy kapu kimenete csak akkor 1, ha a két bemenet különbözik egymástól, vagyis az egyik 0, a másik 1.",
    },
  ],
};

/* ----------------------------------------------------------------------- */
/* Small decorative pieces                                                 */
/* ----------------------------------------------------------------------- */

function CircuitTraces({ accent, variant }) {
  const paths =
    variant === "back"
      ? [
          "M10,40 H90 V90 H170",
          "M390,30 H300 V70 H230",
          "M20,260 H110 V220",
          "M380,250 H300 V200 H340",
        ]
      : [
          "M12,18 H80 V70 H150",
          "M388,22 H320 V64 H250",
          "M14,262 H100 V210 H60",
          "M386,258 H310 V216",
        ];
  const dots =
    variant === "back"
      ? [
          [90, 40],
          [170, 90],
          [300, 30],
          [230, 70],
          [110, 260],
          [300, 250],
        ]
      : [
          [80, 18],
          [150, 70],
          [320, 22],
          [250, 64],
          [100, 262],
          [310, 216],
        ];
  return (
    <svg
      className="absolute inset-0 w-full h-full pointer-events-none"
      viewBox="0 0 400 280"
      preserveAspectRatio="none"
      aria-hidden="true"
    >
      {paths.map((d, i) => (
        <path
          key={i}
          d={d}
          fill="none"
          stroke={accent}
          strokeWidth="1.5"
          opacity="0.18"
        />
      ))}
      {dots.map(([cx, cy], i) => (
        <circle key={i} cx={cx} cy={cy} r="3.5" fill={accent} opacity="0.22" />
      ))}
    </svg>
  );
}

function MountHole({ className }) {
  return (
    <div
      className={`absolute w-3 h-3 rounded-full ${className}`}
      style={{
        background:
          "radial-gradient(circle at 35% 35%, #d9b673, #8a6629 55%, #4a3815 100%)",
        boxShadow: "inset 0 1px 2px rgba(0,0,0,0.6)",
      }}
    />
  );
}

/* ----------------------------------------------------------------------- */
/* Main app                                                                */
/* ----------------------------------------------------------------------- */

function shuffleArray(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export default function InformatikaFlashcards() {
  const [topicId, setTopicId] = useState(null);
  const [cardStatus, setCardStatus] = useState({}); // key "topicId_idx" -> "known" | "learning"
  const [deckOrder, setDeckOrder] = useState([]);
  const [pos, setPos] = useState(0);
  const [flipped, setFlipped] = useState(false);

  const topic = useMemo(() => TOPICS.find((t) => t.id === topicId), [topicId]);
  const total = topicId ? CARDS[topicId].length : 0;
  const currentIdx = deckOrder.length ? deckOrder[pos] : 0;
  const currentCard = topicId ? CARDS[topicId][currentIdx] : null;

  function topicStats(id) {
    const t = CARDS[id].length;
    let known = 0;
    let learning = 0;
    for (let i = 0; i < t; i++) {
      const s = cardStatus[`${id}_${i}`];
      if (s === "known") known++;
      else if (s === "learning") learning++;
    }
    return { total: t, known, learning, unseen: t - known - learning, pct: t ? Math.round((known / t) * 100) : 0 };
  }

  function openTopic(id) {
    const t = CARDS[id].length;
    setTopicId(id);
    setDeckOrder([...Array(t).keys()]);
    setPos(0);
    setFlipped(false);
  }

  function goTopics() {
    setTopicId(null);
  }

  function goNext() {
    setFlipped(false);
    setPos((p) => (deckOrder.length ? (p + 1) % deckOrder.length : 0));
  }

  function goPrev() {
    setFlipped(false);
    setPos((p) => (deckOrder.length ? (p - 1 + deckOrder.length) % deckOrder.length : 0));
  }

  function goShuffle() {
    setDeckOrder((order) => shuffleArray(order));
    setPos(0);
    setFlipped(false);
  }

  function jumpTo(origIdx) {
    const newPos = deckOrder.indexOf(origIdx);
    if (newPos >= 0) {
      setPos(newPos);
      setFlipped(false);
    }
  }

  function markStatus(status) {
    if (!topicId) return;
    const key = `${topicId}_${currentIdx}`;
    setCardStatus((prev) => ({ ...prev, [key]: status }));
    setTimeout(() => {
      goNext();
    }, 420);
  }

  const stats = topicId ? topicStats(topicId) : null;

  return (
    <div
      className="min-h-screen w-full relative"
      style={{ background: `linear-gradient(180deg, ${BOARD} 0%, #0D1A16 100%)`, ...FONT_BODY, color: INK }}
    >
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Space+Grotesk:wght@500;600;700&family=IBM+Plex+Sans:wght@400;500;600&family=JetBrains+Mono:wght@400;500;600&display=swap');
        .grid-bg {
          background-image:
            repeating-linear-gradient(0deg, rgba(200,136,58,0.05) 0px, rgba(200,136,58,0.05) 1px, transparent 1px, transparent 32px),
            repeating-linear-gradient(90deg, rgba(200,136,58,0.05) 0px, rgba(200,136,58,0.05) 1px, transparent 1px, transparent 32px);
        }
        @keyframes fadeUp {
          from { opacity: 0; transform: translateY(8px); }
          to { opacity: 1; transform: translateY(0); }
        }
        .fade-up { animation: fadeUp 0.35s ease both; }
        @media (prefers-reduced-motion: reduce) {
          * { animation-duration: 0.001ms !important; transition-duration: 0.001ms !important; }
        }
      `}</style>

      <div className="grid-bg absolute inset-0 pointer-events-none" />

      <div className="relative max-w-5xl mx-auto px-4 sm:px-6 py-10 sm:py-14">
        {!topicId ? (
          <TopicsScreen onOpen={openTopic} topicStats={topicStats} />
        ) : (
          <CardsScreen
            topic={topic}
            total={total}
            pos={pos}
            currentIdx={currentIdx}
            currentCard={currentCard}
            flipped={flipped}
            setFlipped={setFlipped}
            cardStatus={cardStatus}
            stats={stats}
            onBack={goTopics}
            onNext={goNext}
            onPrev={goPrev}
            onShuffle={goShuffle}
            onJump={jumpTo}
            onMark={markStatus}
          />
        )}
      </div>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Topics screen                                                           */
/* ----------------------------------------------------------------------- */

function TopicsScreen({ onOpen, topicStats }) {
  return (
    <div className="fade-up">
      <p
        className="text-xs sm:text-sm tracking-[0.2em] mb-3"
        style={{ ...FONT_MONO, color: COPPER }}
      >
        // INFORMATIKA ÁGAZATI ALAPVIZSGA · KKK
      </p>
      <h1
        className="text-3xl sm:text-5xl font-bold mb-4 leading-tight"
        style={{ ...FONT_DISPLAY, color: INK }}
      >
        Tételkártyák
      </h1>
      <p className="max-w-xl text-sm sm:text-base mb-10" style={{ color: INK_MUTED }}>
        Válassz egy modult, majd gyakorolj a húzott tételekhez hasonló kártyákkal.
        Minden válasz vizsgakész megfogalmazásban készült.
      </p>

      <div className="grid grid-cols-1 sm:grid-cols-2 gap-5">
        {TOPICS.map((t) => {
          const Icon = t.icon;
          const s = topicStats(t.id);
          return (
            <button
              key={t.id}
              onClick={() => onOpen(t.id)}
              className="group relative text-left rounded-xl border transition-all duration-200 hover:-translate-y-1 focus:outline-none focus:ring-2 focus:ring-offset-2"
              style={{
                background: PANEL,
                borderColor: "rgba(200,136,58,0.22)",
                boxShadow: "0 8px 24px rgba(0,0,0,0.35)",
                "--tw-ring-color": t.accent,
                "--tw-ring-offset-color": BOARD,
              }}
            >
              {/* pins */}
              <div className="absolute -top-1.5 left-6 right-6 flex justify-between">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="w-1.5 h-3 rounded-sm" style={{ background: "rgba(200,136,58,0.45)" }} />
                ))}
              </div>
              <div className="absolute -bottom-1.5 left-6 right-6 flex justify-between">
                {Array.from({ length: 5 }).map((_, i) => (
                  <span key={i} className="w-1.5 h-3 rounded-sm" style={{ background: "rgba(200,136,58,0.45)" }} />
                ))}
              </div>

              <div className="p-6 sm:p-7">
                <div className="flex items-start justify-between mb-5">
                  <div
                    className="w-11 h-11 rounded-lg flex items-center justify-center"
                    style={{ background: `${t.accent}1F`, border: `1px solid ${t.accent}55` }}
                  >
                    <Icon size={22} style={{ color: t.accent }} />
                  </div>
                  <span
                    className="text-[11px] px-2 py-1 rounded-md"
                    style={{ ...FONT_MONO, color: t.accent, background: `${t.accent}14`, border: `1px solid ${t.accent}33` }}
                  >
                    {s.total} kártya
                  </span>
                </div>

                <h2 className="text-lg sm:text-xl font-semibold mb-1.5" style={{ ...FONT_DISPLAY, color: INK }}>
                  {t.name}
                </h2>
                <p className="text-sm mb-5" style={{ color: INK_MUTED }}>
                  {t.desc}
                </p>

                <div className="flex items-center justify-between text-xs mb-2" style={{ ...FONT_MONO, color: INK_MUTED }}>
                  <span>Elsajátítva</span>
                  <span style={{ color: t.accent }}>{s.pct}%</span>
                </div>
                <div className="h-1.5 rounded-full overflow-hidden" style={{ background: "rgba(255,255,255,0.06)" }}>
                  <div
                    className="h-full rounded-full transition-all duration-500"
                    style={{ width: `${s.pct}%`, background: t.accent }}
                  />
                </div>
              </div>
            </button>
          );
        })}
      </div>

      <p className="mt-10 text-xs" style={{ ...FONT_MONO, color: "rgba(143,168,155,0.6)" }}>
        A haladásod ennek a munkamenetnek a végéig megmarad.
      </p>
    </div>
  );
}

/* ----------------------------------------------------------------------- */
/* Cards screen                                                            */
/* ----------------------------------------------------------------------- */

function CardsScreen({
  topic,
  total,
  pos,
  currentIdx,
  currentCard,
  flipped,
  setFlipped,
  cardStatus,
  stats,
  onBack,
  onNext,
  onPrev,
  onShuffle,
  onJump,
  onMark,
}) {
  const Icon = topic.icon;
  const accent = topic.accent;
  const tag = `${topic.prefix}-${String(currentIdx + 1).padStart(2, "0")}`;

  return (
    <div className="fade-up">
      {/* header */}
      <div className="flex items-center justify-between mb-6 gap-3 flex-wrap">
        <button
          onClick={onBack}
          className="flex items-center gap-2 text-sm rounded-lg px-3 py-2 border transition-colors hover:bg-white/5 focus:outline-none focus:ring-2"
          style={{ borderColor: "rgba(200,136,58,0.25)", color: INK_MUTED, "--tw-ring-color": accent }}
        >
          <ArrowLeft size={16} />
          Témák
        </button>

        <div className="flex items-center gap-2.5">
          <div
            className="w-9 h-9 rounded-lg flex items-center justify-center"
            style={{ background: `${accent}1F`, border: `1px solid ${accent}55` }}
          >
            <Icon size={18} style={{ color: accent }} />
          </div>
          <h2 className="text-base sm:text-lg font-semibold" style={{ ...FONT_DISPLAY, color: INK }}>
            {topic.name}
          </h2>
        </div>

        <div
          className="flex items-center gap-2 text-sm rounded-lg px-3 py-2 border"
          style={{ borderColor: `${accent}40`, background: `${accent}10` }}
        >
          <Award size={16} style={{ color: accent }} />
          <span style={{ ...FONT_MONO, color: accent }}>{stats.pct}%</span>
          <span style={{ color: INK_MUTED }}>elsajátítva</span>
        </div>
      </div>

      {/* progress */}
      <div className="flex items-center justify-between text-xs mb-2" style={{ ...FONT_MONO, color: INK_MUTED }}>
        <span>Kártya {pos + 1} / {total}</span>
        <span>{stats.known} tudom · {stats.learning} gyakorlom · {stats.unseen} új</span>
      </div>
      <div className="h-1.5 rounded-full overflow-hidden mb-5" style={{ background: "rgba(255,255,255,0.06)" }}>
        <div
          className="h-full rounded-full transition-all duration-400"
          style={{ width: `${((pos + 1) / total) * 100}%`, background: accent }}
        />
      </div>

      {/* LED dots */}
      <div className="flex flex-wrap gap-2 mb-8">
        {Array.from({ length: total }).map((_, i) => {
          const s = cardStatus[`${topic.id}_${i}`];
          const color = s === "known" ? KNOW : s === "learning" ? LEARN : UNSEEN;
          const isCurrent = i === currentIdx;
          return (
            <button
              key={i}
              onClick={() => onJump(i)}
              aria-label={`${i + 1}. kártya`}
              className="w-2.5 h-2.5 rounded-full transition-transform hover:scale-125 focus:outline-none"
              style={{
                background: color,
                boxShadow: isCurrent ? `0 0 0 2px ${BOARD}, 0 0 0 4px ${accent}` : "none",
              }}
            />
          );
        })}
      </div>

      {/* flip card */}
      <div className="max-w-xl mx-auto" style={{ perspective: "1600px" }}>
        <div
          className="relative w-full h-[380px] sm:h-[420px] cursor-pointer select-none"
          onClick={() => setFlipped((f) => !f)}
          style={{
            transformStyle: "preserve-3d",
            transition: "transform 0.6s cubic-bezier(0.4,0.2,0.2,1)",
            transform: flipped ? "rotateY(180deg)" : "rotateY(0deg)",
          }}
        >
          {/* front */}
          <div
            className="absolute inset-0 rounded-2xl border overflow-hidden flex flex-col"
            style={{
              background: PANEL,
              borderColor: `${accent}40`,
              boxShadow: `0 20px 50px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.02) inset`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
            }}
          >
            <CircuitTraces accent={accent} variant="front" />
            <MountHole className="top-3 left-3" />
            <MountHole className="top-3 right-3" />
            <MountHole className="bottom-3 left-3" />
            <MountHole className="bottom-3 right-3" />

            <div className="relative flex-1 flex flex-col p-7 sm:p-9">
              <div className="flex items-center justify-between mb-6">
                <span
                  className="text-[11px] px-2 py-1 rounded-md"
                  style={{ ...FONT_MONO, color: accent, background: `${accent}14`, border: `1px solid ${accent}33` }}
                >
                  {tag}
                </span>
                <Icon size={20} style={{ color: `${accent}AA` }} />
              </div>

              <div className="flex-1 flex items-center">
                <p
                  className="text-lg sm:text-2xl font-medium leading-snug"
                  style={{ ...FONT_DISPLAY, color: INK }}
                >
                  {currentCard.q}
                </p>
              </div>

              <div className="flex items-center gap-2 justify-center text-xs mt-4" style={{ ...FONT_MONO, color: INK_MUTED }}>
                <RotateCw size={13} />
                Kattints a megfordításhoz
              </div>
            </div>
          </div>

          {/* back */}
          <div
            className="absolute inset-0 rounded-2xl border overflow-hidden flex flex-col"
            style={{
              background: PANEL_BACK,
              borderColor: `${accent}40`,
              boxShadow: `0 20px 50px rgba(0,0,0,0.45), 0 0 0 1px rgba(255,255,255,0.02) inset`,
              backfaceVisibility: "hidden",
              WebkitBackfaceVisibility: "hidden",
              transform: "rotateY(180deg)",
            }}
          >
            <CircuitTraces accent={accent} variant="back" />
            <MountHole className="top-3 left-3" />
            <MountHole className="top-3 right-3" />
            <MountHole className="bottom-3 left-3" />
            <MountHole className="bottom-3 right-3" />

            <div className="relative flex-1 flex flex-col p-6 sm:p-8">
              <span
                className="text-[11px] tracking-[0.15em] mb-3"
                style={{ ...FONT_MONO, color: accent }}
              >
                VÁLASZ
              </span>
              <div className="flex-1 overflow-y-auto pr-1">
                <p className="text-sm sm:text-base leading-relaxed" style={{ color: INK }}>
                  {currentCard.a}
                </p>
              </div>

              <div className="grid grid-cols-2 gap-3 mt-5">
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMark("learning");
                  }}
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium border transition-colors focus:outline-none focus:ring-2"
                  style={{ borderColor: `${LEARN}55`, color: LEARN, background: `${LEARN}14`, "--tw-ring-color": LEARN }}
                >
                  <XCircle size={16} />
                  Még gyakorlom
                </button>
                <button
                  onClick={(e) => {
                    e.stopPropagation();
                    onMark("known");
                  }}
                  className="flex items-center justify-center gap-2 rounded-lg py-2.5 text-sm font-medium border transition-colors focus:outline-none focus:ring-2"
                  style={{ borderColor: `${KNOW}55`, color: KNOW, background: `${KNOW}14`, "--tw-ring-color": KNOW }}
                >
                  <CheckCircle2 size={16} />
                  Már tudom
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>

      {/* nav */}
      <div className="flex items-center justify-center gap-3 mt-7">
        <button
          onClick={onPrev}
          className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm border transition-colors hover:bg-white/5 focus:outline-none focus:ring-2"
          style={{ borderColor: "rgba(200,136,58,0.25)", color: INK, "--tw-ring-color": accent }}
        >
          <ChevronLeft size={16} />
          Előző
        </button>
        <button
          onClick={onShuffle}
          aria-label="Véletlenszerű"
          className="flex items-center justify-center w-11 h-11 rounded-full transition-transform hover:scale-105 focus:outline-none focus:ring-2"
          style={{ background: accent, color: "#0A1411", "--tw-ring-color": accent }}
        >
          <Shuffle size={18} />
        </button>
        <button
          onClick={onNext}
          className="flex items-center gap-1.5 rounded-lg px-4 py-2.5 text-sm border transition-colors hover:bg-white/5 focus:outline-none focus:ring-2"
          style={{ borderColor: "rgba(200,136,58,0.25)", color: INK, "--tw-ring-color": accent }}
        >
          Következő
          <ChevronRight size={16} />
        </button>
      </div>
    </div>
  );
}