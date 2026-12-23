# Powerups

Los tres marcos de `frames/` y los símbolos de `icons/` se combinan con `npm run assets:powerups` desde la raíz. El comando escribe los dieciocho PNG transparentes de 144 × 144 en `client/public/assets/powerups/`. Phaser los muestra a 72 × 72. También se generan los sprites de cancha de las bombas y del invasor y la vista previa en `preview.png`.

El color indica si el efecto favorece a quien dio el último toque. Lo define `POWERUP_DISPLAY` en `client/src/game/powerups.ts`. Para cambiar el tamaño o el giro de cada símbolo, editá `scripts/powerups.ts`.

El amarillo identifica los efectos compartidos. La pelota, la bomba y el invasor son SVG originales. El generador cambia la escala y el color de la pelota según el efecto.

## Ilustraciones

Los marcos, el rayo, el resorte, el arco y la flecha son SVG. El hielo y el yeso se generaron con la herramienta integrada ImageGen, con fondo transparente y las siguientes instrucciones.

### Hielo

Use case: stylized-concept. Create one isolated icon for a tiny 2D arcade soccer game, a freezing powerup. A single solid-looking bright cyan ICE CUBE with slightly chamfered corners. Three visible faces, isometric view from slightly above, vertical sides, balanced symmetrical hexagonal silhouette. Top face almost white with a glossy highlight, right face pale frosted aqua, left face saturated sky blue. A couple of bold angular white reflections crossing the edges. Clean cel-shaded cartoon vector illustration with a chunky dark navy ink outline around its silhouette, crisp bold facets, simplified for 28px readability. Centered and filling 80% of a square transparent canvas with clear space around. No other objects, no smaller ice cubes, no puddle or drops, no cast shadow, no snowflake, no sparkles outside the cube, no background, no badge, no star, no text.

### Yeso

Use case: stylized-concept. Create a single inventory sprite for a tiny 2D arcade soccer game, the broken-leg powerup. A simple bold cartoon white orthopedic plaster lower-leg cast in side view, short vertical shin on left and foot facing RIGHT, chunky L shape with rounded closed toe, slightly tilted clockwise 8 degrees. Only the empty cast, with a small dark oval opening visible along the top cuff and about three wide diagonal white bandage wraps. Ice-light blue gray shadows and pure white highlights, black chunky clean continuous ink outline around silhouette, thin dark lines between the wraps. Crisp cel-shaded vector-like art, designed to read instantly even at 28 pixels. Straight-on side view. Square transparent background, one centered isolated icon filling 80% of the square, clear space all sides. No skin, no person, no toes, no laces, no shoe sole, no cross symbol, no crutches, no badge, no surrounding border, no star, no background, no lettering, no sparkles, no ground shadow.
