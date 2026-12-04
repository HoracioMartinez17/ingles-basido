# Voces locales con Kokoro

Todos los textos en inglés de la app (frases, diálogos, vocabulario, ejemplos, respuestas
de ejercicios, conversación guiada, textos modelo y audios de los controles) tienen voz
generada en local, gratis y sin conexión, con [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M)
(Apache 2.0). Las 21 frases con MP3 de ElevenLabs conservan el suyo.

## Generar lo que falta

```bash
pip install -r scripts/audio/requirements.txt
npm run audio            # = python scripts/audio/generate_kokoro.py
```

- Solo genera los textos nuevos o cambiados; lo que ya existe no se toca.
- La primera vez descarga el modelo (~350 MB) en `scripts/audio/models/` (no se sube a git).
- `npm run audio:check` cuenta cuántos textos tienen voz y avisa si dos personajes de un
  mismo diálogo comparten voz.
- `python scripts/audio/generate_kokoro.py --prune` borra audios de textos que ya no existen.
- `--dry-run`, `--only af_heart`, `--limit 5` para probar.

En CPU va a ~1 audio por segundo (todo el temario en unos 15 minutos). Con una NVIDIA,
cambia `onnxruntime` por `onnxruntime-gpu` (`pip uninstall onnxruntime && pip install onnxruntime-gpu`)
y el script la usa sola.

## Cómo encuentra la app cada audio

- `src/lib/audio.js` define la voz de cada personaje (`SPEAKER_VOICES`) y el id de cada
  audio, que sale del texto y de la voz. Cambiar una frase cambia su id: el script genera el
  audio nuevo en la siguiente pasada.
- Los archivos quedan en `public/audio/tts/<voz>/<id>.mp3` y la lista en
  `src/data/audioManifest.json`.
- Si un texto todavía no tiene MP3, la app lo lee con la voz del navegador.

## Voces

Voces de serie de Kokoro; ninguna es un clon de una persona real.

| Quién | Voz |
| --- | --- |
| Frases, vocabulario, ejemplos | `af_heart` (americana) |
| Tú / camarero / Horacio | `am_michael` |
| Huésped, cliente | `af_bella` (Guest 2: `bm_george`, Guest 3: `af_nicole`) |
| Recepción, personal | `af_sarah` · encargada: `bf_isabella` |
| Liam, Tom, Ana, vendedor, padres | `bm_fable`, `am_puck`, `bf_emma`, `bm_lewis`, `bf_emma` / `am_fenrir` |
| Examinador de los controles | `bf_emma` (británica) |

Para cambiar una voz, edita `SPEAKER_VOICES` y vuelve a ejecutar `npm run audio`.
