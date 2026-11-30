# TORFUMS · Tienda de perfumes (React + Vite)

Página de ventas negra con dorada, carrito local y pedidos por WhatsApp.

## Requisitos

Node.js 20.19 o superior (Vite 7).

## Arrancar

```bash
npm install
npm run dev
```

Abrí <http://localhost:5174>.

Para generar la versión de producción:

```bash
npm run build
npm run preview
```

## Estructura

```
src/
  App.jsx                 Layout general y animaciones de entrada
  styles.css              Colores, tipografías y diseño responsive
  data/products.js        Catálogo importado de PERFUMES.xlsx (68 productos)
  data/site.js            Marca, WhatsApp, Instagram y beneficios
  context/CartContext.jsx Carrito persistente en localStorage
  components/             Navbar, Hero, Carrusel, Catálogo, Modal, Carrito, etc.
  utils/                  Formato de precios y enlace de WhatsApp
public/logo.jpeg          Logo de TORFUMS
public/productos/         Fotos TF-0001.avif ... TF-0068.avif
```

## Productos cargados

El archivo `PERFUMES.xlsx` aportó **código, perfume, marca, precio y stock**.
`public/productos/` contiene las fotos nuevas recibidas. Hasta ahora se cargaron
los códigos `TF-0001` a `TF-0068` (las ilustraciones vectoriales quedan como
fallback por si algún producto no tiene foto). Las fotos se convirtieron a AVIF.
Todas se regeneraron desde los originales: se recortó el frasco completo con
segmentación (U2Netp, combinada con el fondo blanco original en los casos que
habían quedado incompletos), se centró con margen en un lienzo 750×1000 (4:5) y
se compuso sobre un degradado negro muy sutil, más claro en el centro. Se
rellenaron los huecos internos de la silueta para conservar etiquetas, reflejos
y el pico del frasco (antes se veían como manchas negras). Sólo `TF-0001` mantiene
integrado al degradado el hueco blanco que tenía en la etiqueta. En `TF-0034` se
excluyó el objeto rojo separado del frasco. En `TF-0050`, `TF-0051`, `TF-0055` y
`TF-0063` se quitó el círculo blanco, dejando ver el mismo degradado. Esas seis
fotos (`TF-0031`, `TF-0050`, `TF-0051`, `TF-0055`, `TF-0062`, `TF-0063`) se
guardaron con AVIF `quality=100`, `speed=0` y un leve enfoque. Las fotos de
`TF-0001`, `TF-0031`, `TF-0038`, `TF-0062` y `TF-0063` se reemplazaron por
versiones nuevas aportadas por el usuario, con el mismo degradado y los círculos
blancos integrados al fondo donde los tenían. Así ningún frasco se recorta ni se
pierde contra el fondo.
Las tarjetas, el modal, el carrito y el carrusel usan `object-fit: contain`.
Para cambiar una, reemplazá el archivo con el nombre `TF-XXXX.avif` o editá el
campo `image` en `src/data/products.js`.

Como el Excel no trae descripción, familia olfativa ni notas:

- La **marca** se usa como filtro del catálogo.
- La descripción muestra un texto neutro: *“Consultá disponibilidad y detalles por WhatsApp.”*
- Los colores de la ilustración se generan de forma determinística desde el código.
- Los productos con `STOCK = NO` muestran **Sin stock** y no se pueden agregar al carrito.

Formato de cada objeto en `src/data/products.json`:

```js
{
  id: "tf-0001",
  sku: "TF-0001",
  name: "ODYSSEY MANDARIN SKY",
  brand: "ARMAF",
  family: "ARMAF",
  category: "ARMAF",
  price: 60000,
  inStock: true,
  image: "/productos/TF-0001.avif",
  badge: "",
  colors: { dark: "#111e22", mid: "#275968", glow: "#152328" },
  description: '',
  notes: null,
}
```

Si querés cambiar una foto, reemplazá el archivo con el mismo nombre en
`public/productos/` o editá el campo `image`. Si el valor es `null`, se dibuja
una ilustración vectorial con los colores de `colors`.

## Datos de la tienda

- Marca, WhatsApp, Instagram (`@torfums`) y teléfono: `src/data/site.js`.
- Precios: se formatean automáticamente en pesos argentinos.
- El enlace a Instagram aparece en Contacto y en el pie de página.

## Pedidos

El carrito se guarda en `localStorage`. **Finalizar por WhatsApp** abre
`wa.me/5493472469321` con productos, cantidades, total, nombre y zona de
entrega prellenados. No hay pagos en línea ni backend.

## Publicación y edición del catálogo

Sitio público: **https://torfumsweb.netlify.app** (conectado a GitHub; Netlify
republica solo cuando hay un cambio en `main`).

Para editar el catálogo, abrí este link estando logueado en GitHub:

**https://github.com/alejopaoloni06-byte/torfums/edit/main/src/data/products.json**

1. Buscá el producto (por `sku` o `name`).
2. Cambiá los valores que quieras: `name`, `brand`, `category`, `price`,
   `inStock` (`true`/`false`) o `image`.
3. Nosotros usamos `true` para "Con stock" y `false` para "Sin stock".
4. Tocá **Commit changes** (directo a `main`).
5. En 1 o 2 minutos Netlify publica la versión nueva. No hace falta tocar
   nada más ni depender de la PC donde está el proyecto.

Si querés cambiar una foto, subila a `public/productos/` en el repo con el mismo
nombre (`TF-0001.avif`, etc.) y dejá el campo `image` como
`/productos/TF-0001.avif`.

También podés editar los archivos en `C:\Users\alejo\App\torfums` y hacer doble
clic en `C:\Users\alejo\App\deploy\publicar-torfums.cmd`: eso sincroniza,
hace commit y push con el Git ya logueado, y Netlify publica solo.
