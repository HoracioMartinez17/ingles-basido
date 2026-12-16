# Tutor de conversación local (pantalla «Hablar»)

La pantalla **Hablar** te deja mantener conversaciones de verdad en inglés con una IA que
corre en tu ordenador. Nada sale de tu casa y no cuesta nada.

- **Ollama** es el compañero de conversación (por defecto `gemma3:12b`).
- **Whisper** (local) entiende lo que dices por el micrófono.
- **Kokoro** (local) pone voz a sus respuestas, la misma voz que el resto de la app.

Al terminar cada conversación, el tutor te corrige con calma: qué dijiste, cómo se dice
bien y por qué. Esas frases pasan a tus repasos de «Tu sesión de hoy».

## Puesta en marcha (una sola vez)

Necesitas Python 3.10+ y Node (ya los usas para `npm run audio`).

```bash
pip install -r scripts/tutor/requirements.txt
```

La primera vez que hables, Whisper descarga su modelo (`small`, ~500 MB) y Kokoro el suyo
(~350 MB, si no lo tienes ya de `npm run audio`).

## Cada vez que quieras practicar

1. Abre **Ollama** (basta con que esté en marcha).
2. En una terminal, dentro de la carpeta del proyecto:

   ```bash
   npm run tutor
   ```

3. Abre la app → **Hablar**. Arriba verás: `Servidor local · gemma3:12b · Whisper · voz Kokoro`.

Funciona tanto con la app en local (`npm run dev`) como con la web publicada en Cloudflare
Pages (`ingles-basido-2zt.pages.dev` y sus vistas previas). Chrome puede preguntarte una vez si dejas que la web
acceda a dispositivos de tu red local: di que sí. Usa Chrome, Edge o Firefox: Safari no deja
que una web `https` hable con `localhost` (con la app en local, `npm run dev`, sí funciona).

## Elegir modelo

En **Hablar → Ajustes** puedes cambiar de modelo. Con tus modelos:

| Modelo | Para qué |
| --- | --- |
| `gemma3:12b` (por defecto) | Rápido, natural y corrige bien en español. El mejor para el día a día. |
| `gemma3:27b` | Correcciones más finas; algo más lento. |
| `mistral-small3.2:24b` | Muy buen inglés conversacional; también más lento. |
| `qwen3:8b` | El más ligero si la tarjeta va justa. |

Los modelos «de razonamiento» (`gpt-oss`) funcionan, pero tardan más en contestar y no
aportan mucho en una charla. `qwen2.5vl` es de visión y no aparece en la lista.

## Opciones del servidor

```bash
python scripts/tutor/server.py --whisper medium      # Whisper más preciso (más lento)
python scripts/tutor/server.py --whisper large-v3    # el mejor, si tienes GPU de sobra
python scripts/tutor/server.py --preload             # carga Whisper y Kokoro al arrancar
python scripts/tutor/server.py --origins https://mi-dominio.com   # otra web propia
```

Whisper usa la tarjeta NVIDIA si encuentra CUDA. Si al hablar ves un error de CUDA/cuDNN:

```bash
pip install nvidia-cublas-cu12 nvidia-cudnn-cu12
```

o deja que use la CPU (con `small` va bien).

Si al transcribir ves `open() got an unexpected keyword argument 'metadata_errors'`, tienes
PyAV 19, que no es compatible con faster-whisper 1.2.x. Instala la versión anterior:

```bash
pip install "av<19"
```

## Sin servidor: solo texto con Ollama directo

Si no arrancas el servidor, la app intenta hablar con Ollama directamente
(`http://localhost:11434`). Tendrás conversación y correcciones escribiendo, con la voz y el
micrófono del navegador.

- Con la app en local (`npm run dev`) funciona sin hacer nada.
- Desde la web publicada, Ollama tiene que permitir esa web una vez:
  - **Windows**: `setx OLLAMA_ORIGINS "https://ingles-basido-2zt.pages.dev"` y reinicia Ollama.
  - **macOS**: `launchctl setenv OLLAMA_ORIGINS "https://ingles-basido-2zt.pages.dev"` y reinicia Ollama.
  - **Linux** (servicio): añade `Environment="OLLAMA_ORIGINS=https://ingles-basido-2zt.pages.dev"`
    con `sudo systemctl edit ollama` y reinicia.

  Cambia la dirección por la de tu web si es otra (la pantalla «Hablar» te la muestra).

## Micrófono

- **Whisper** (con el servidor): pulsas el micro, hablas, pulsas el cuadrado y se envía.
  Está ajustado para transcribir lo que dices tal cual, con tus errores, para poder corregirte.
- **Navegador** (sin servidor): Chrome y Edge tienen reconocimiento de voz propio, pero
  envían el audio a sus servidores y tienden a «arreglar» lo que dices.
- Puedes elegir en **Ajustes → Micrófono** o escribir siempre.

## Seguridad

El servidor solo escucha en `127.0.0.1` (nadie de fuera de tu ordenador puede usarlo) y
solo acepta peticiones de `localhost` y de las webs de Cloudflare Pages de este proyecto
(o las que añadas con `--origins`).

## Acceso directo en el escritorio (Windows)

Una sola vez: haz doble clic en `scripts\windows\crear-acceso-directo.bat`. Aparece en tu
escritorio el icono **Ruta B1**.

Desde entonces, doble clic en **Ruta B1** y:

1. abre Ollama si no estaba abierto,
2. arranca el tutor (Whisper + Kokoro) en una ventana minimizada «Ruta B1 - tutor»
   (la primera vez instala lo que falte con `pip`),
3. abre la app en el navegador, directamente en **Hablar**.

Para apagar el tutor, cierra la ventana «Ruta B1 - tutor». La web que se abre se cambia
en la primera línea de `scripts\windows\iniciar-ruta-b1.ps1`.
