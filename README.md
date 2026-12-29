# Simón Parrilla

Página web de Simón Parrilla (https://simonparrilla.com.ar): menú y pedidos por WhatsApp. React con Vite.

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

WhatsApp, teléfono, dirección, horarios, feriados cerrados y lunes que abre.
