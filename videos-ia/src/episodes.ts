export type Scene =
  | { type: 'hook'; text: string; emoji?: string; sec?: number }
  | { type: 'point'; emoji: string; title: string; body: string; sec?: number }
  | { type: 'steps'; title: string; items: string[]; sec?: number }
  | { type: 'compare'; title: string; left: [string, string]; right: [string, string]; sec?: number }
  | { type: 'network'; title: string; caption: string; sec?: number }
  | { type: 'quote'; text: string; sec?: number }
  | { type: 'cta'; next: string; sec?: number };

export type Episode = { id: string; part: number; title: string; caption: string; scenes: Scene[] };

export const SERIES = 'IA en 1 minuto';

export const episodes: Episode[] = [
  {
    id: 'ep01-que-es-la-ia',
    part: 1,
    title: '¿Qué es la Inteligencia Artificial?',
    caption:
      '¿Qué es realmente la Inteligencia Artificial? 🤖 Parte 1 de la serie "IA en 1 minuto". #inteligenciaartificial #IA #aprendeentiktok #tecnologia #chatgpt',
    scenes: [
      { type: 'hook', emoji: '🤯', text: 'Usas IA todos los días… y quizá no lo sabes' },
      { type: 'point', emoji: '🤖', title: 'IA = máquinas que imitan habilidades humanas', body: 'Reconocer, aprender, decidir y comunicarse.' },
      { type: 'steps', title: '¿Dónde ya la usas?', items: ['📱 Desbloquear el celular con tu cara', '🎵 Recomendaciones de TikTok y Spotify', '🗺️ Rutas de Google Maps', '💬 Asistentes como ChatGPT o Claude'], sec: 7 },
      { type: 'compare', title: 'Programa normal vs. IA', left: ['💻 Programa normal', 'Le das las reglas: “si pasa X, haz Y”'], right: ['🧠 IA', 'Le das ejemplos y descubre las reglas sola'], sec: 7 },
      { type: 'point', emoji: '🔍', title: 'No piensa como tú', body: 'Encuentra patrones en millones de datos. No tiene conciencia ni sentimientos.' },
      { type: 'quote', text: 'IA = datos + patrones + predicciones' },
      { type: 'cta', next: '¿Cómo aprende una máquina?' },
    ],
  },
  {
    id: 'ep02-machine-learning',
    part: 2,
    title: 'Machine Learning: ¿cómo aprende una máquina?',
    caption:
      '¿Cómo aprende una máquina sin que nadie le explique nada? 🐱📸 Parte 2 de "IA en 1 minuto". #machinelearning #inteligenciaartificial #IA #aprendeentiktok',
    scenes: [
      { type: 'hook', emoji: '🐱', text: 'Nadie le explicó a la IA qué es un gato' },
      { type: 'point', emoji: '📸', title: 'Le mostraron miles de fotos', body: 'Unas con la etiqueta “gato” y otras con “no es gato”.' },
      { type: 'steps', title: 'Así aprende', items: ['1️⃣ Mira un ejemplo', '2️⃣ Hace una predicción', '3️⃣ La compara con la respuesta correcta', '4️⃣ Se ajusta… y repite millones de veces'], sec: 7 },
      { type: 'compare', title: 'Es como tirar al aro 🏀', left: ['🙋 Tú', 'Fallas, corriges el ángulo y vuelves a tirar'], right: ['🤖 La IA', 'Se equivoca, ajusta sus números y vuelve a intentar'], sec: 7 },
      { type: 'point', emoji: '📊', title: 'Más datos = mejor aprendizaje', body: 'Pero si los datos están mal o sesgados, aprende mal.' },
      { type: 'quote', text: 'Machine Learning = aprender de ejemplos, no de reglas' },
      { type: 'cta', next: 'Redes neuronales' },
    ],
  },
  {
    id: 'ep03-redes-neuronales',
    part: 3,
    title: 'Redes neuronales explicadas fácil',
    caption:
      '¿Una IA con "neuronas"? 🧠 Así funcionan las redes neuronales. Parte 3 de "IA en 1 minuto". #redesneuronales #deeplearning #inteligenciaartificial #IA #aprendeentiktok',
    scenes: [
      { type: 'hook', emoji: '🧠', text: '¿Una IA con “neuronas”?' },
      { type: 'point', emoji: '🔵', title: 'Una neurona artificial es solo una cuenta', body: 'Recibe números, les da más o menos importancia y decide si se “activa”.' },
      { type: 'network', title: 'Muchas neuronas conectadas', caption: 'Foto → capas → “Es un gato: 92%”', sec: 7 },
      { type: 'steps', title: 'Capa por capa', items: ['👀 Primeras capas: bordes y colores', '🧩 Capas del medio: formas, orejas, ojos', '🐱 Últimas capas: “¡es un gato!”'], sec: 7 },
      { type: 'point', emoji: '⚡', title: '“Profunda” = muchas capas', body: 'Por eso se llama Deep Learning. Las IA de hoy tienen miles de millones de conexiones.' },
      { type: 'quote', text: 'No copian el cerebro: se inspiran en él' },
      { type: 'cta', next: '¿Cómo funciona ChatGPT?' },
    ],
  },
];

export const FPS = 30;
export const sceneSec = (s: Scene) => s.sec ?? (s.type === 'hook' ? 3.5 : s.type === 'cta' ? 4.5 : s.type === 'quote' ? 4.5 : 6);
export const episodeFrames = (e: Episode) => Math.round(e.scenes.reduce((a, s) => a + sceneSec(s), 0) * FPS);
