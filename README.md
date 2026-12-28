# teleprompter-voz

Teleprompter que sigue su voz: resalta la palabra por la que va y avanza a su ritmo. Si improvisa, espera.

## Uso (Windows)

Necesita [Python](https://www.python.org/) y Google Chrome.

1. Descargue el repositorio.
2. Haga doble clic en `Teleprompter.bat` y deje abierta la ventana negra.
3. Pulse **Escuchar** y permita el micrófono.

En otros sistemas: `python -m http.server 8777 --bind 127.0.0.1` y abra <http://localhost:8777> en Chrome o Edge.

## Controles

| Acción | Cómo |
|---|---|
| Escuchar o pausar | Espacio |
| Volver al inicio | R |
| Moverse palabra por palabra | Flechas |
| Saltar a una palabra | Clic sobre ella |

También puede pegar su propio texto, cambiar el tamaño de letra, la posición y el ancho de la columna, y usar modo espejo.

Para cargar un texto fijo, cree un archivo `guion.js` junto a `index.html`:

```js
window.GUION = `Su texto aquí.`;
```

## Privacidad

El reconocimiento de voz es el del navegador: necesita internet y en Chrome envía el audio a los servidores de Google.
