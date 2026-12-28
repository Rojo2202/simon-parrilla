# Simón Parrilla

Propuesta de página web para Simón Parrilla (todavía no es la página oficial): menú y pedidos por WhatsApp. React con Vite.

```
npm install
npm run dev      # para trabajar
npm run build    # deja la página lista en dist/
```

## Cambiar el menú: `src/data/menu.json`

Cada plato tiene:

- `precio`: número sin puntos ni signo, por ejemplo `29000`.
- `foto`: nombre del archivo dentro de `public/fotos/`. Si va vacío (`""`), no muestra foto.
- `disponible`: con `false` el plato desaparece del menú.
- `soloSalon`: con `true` se muestra pero no se puede pedir.
- `recomendado`: con `true` aparece como recomendado.
- `id`: no se puede repetir.

## Cambiar datos del local: `src/data/local.json`

WhatsApp, teléfono, dirección, descuentos, horarios, feriados cerrados y lunes que abre.

## Cuando sea la página oficial

Borrar la línea `noindex` de `index.html` para que aparezca en Google.
