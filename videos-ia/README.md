# IA en 1 minuto: serie de videos para TikTok

Videos verticales (1080×1920, unos 40 s) que explican la IA tema por tema, con texto animado y música de fondo.

## Cómo generar los videos

```bash
npm install
node render.mjs                      # renderiza todos los episodios en out/
node render.mjs ep02-machine-learning  # renderiza solo uno
npm run studio                       # vista previa interactiva
```

Los guiones están en `src/episodes.ts`. Para crear un episodio nuevo, copia uno existente y cambia sus escenas.
Tipos de escena: `hook`, `point`, `steps`, `compare`, `network`, `quote`, `cta`.

## Cómo publicar en TikTok

1. Sube el `.mp4` desde la app de TikTok.
2. **Opcional pero recomendado:** añade voz con *Texto a voz* de TikTok o grábala tú. También puedes cambiar la música por un sonido en tendencia (quita el audio original para que no se mezclen).
3. Pega la descripción de abajo.
4. Portada: elige el fotograma del gancho (el primero).

### Descripciones

**Parte 1: ¿Qué es la Inteligencia Artificial?**
> ¿Qué es realmente la Inteligencia Artificial? 🤖 Parte 1 de la serie "IA en 1 minuto". #inteligenciaartificial #IA #aprendeentiktok #tecnologia #chatgpt

**Parte 2: Machine Learning**
> ¿Cómo aprende una máquina sin que nadie le explique nada? 🐱📸 Parte 2 de "IA en 1 minuto". #machinelearning #inteligenciaartificial #IA #aprendeentiktok

**Parte 3: Redes neuronales**
> ¿Una IA con "neuronas"? 🧠 Así funcionan las redes neuronales. Parte 3 de "IA en 1 minuto". #redesneuronales #deeplearning #inteligenciaartificial #IA #aprendeentiktok

## Próximos temas propuestos

4. ¿Cómo funciona ChatGPT? (modelos de lenguaje, predecir la siguiente palabra)
5. ¿Qué es un prompt y cómo escribir uno bueno?
6. Alucinaciones: por qué la IA inventa cosas
7. IA generativa: cómo se crean imágenes y videos
8. Sesgos en la IA
9. Agentes de IA: cuando la IA hace tareas por ti
10. ¿Me va a quitar el trabajo la IA?

Ritmo sugerido: 3 o 4 videos por semana, a la misma hora (por ejemplo, de 19:00 a 21:00).
