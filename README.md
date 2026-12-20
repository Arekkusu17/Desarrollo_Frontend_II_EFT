# Lecturas para Todos

Evaluación Final Transversal de Desarrollo Frontend II (PFY2202), semana 9, forma B.
Biblioteca de consulta con datos ficticios y acceso directo. El catálogo permite buscar por título, autor o ISBN y filtrar por género. Al abrir un libro se muestran las copias disponibles y prestadas, los lectores y las fechas. La vista Préstamos agrupa los préstamos activos por persona. No hay autenticación ni edición.

![Catálogo en escritorio con búsqueda, géneros, portadas y disponibilidad de cada libro](docs/evidencias/semana-9/catalog-1366.png)

## Aplicación en línea

[Abrir Lecturas para Todos](https://arekkusu17.github.io/Desarrollo_Frontend_II_EFT/)

Cada actualización de `main` ejecuta ESLint, las pruebas de Jest con cobertura y la compilación de Vite. Si todos los pasos terminan correctamente, GitHub Actions publica el contenido de `dist` en GitHub Pages.

## Ejecución local

Usa Node.js 22.13 o posterior de la rama 22, o Node.js 24 o superior, npm y un navegador con Service Workers. Desde la raíz del repositorio ejecuta lo siguiente.

```sh
npm ci
npm run dev
```

Abre http://127.0.0.1:5173. Para revisar la versión compilada, ejecuta `npm run build` y luego `npm run preview`. La aplicación usa rutas con hash para admitir alojamiento estático bajo HTTPS.

## Organización

- React Router define las páginas en `src/App.jsx`. Redux Toolkit y React Redux mantienen el género y la búsqueda al navegar durante la sesión.
- `src/pages` contiene el catálogo, el detalle y los usuarios. `src/components` contiene las portadas y los préstamos. Tailwind CSS y `src/styles.css` definen el diseño.
- `src/api/library.js` solicita el catálogo por REST (GET api/books) y los usuarios con sus préstamos por GraphQL (consulta GetReaders mediante Apollo Client).
- MSW intercepta ambas solicitudes en `src/mocks`. Los datos representan una instantánea fija de diciembre de 2026. La devolución corresponde a la fecha prevista y el estado del préstamo depende del registro en el mock.
- `src/library.js` valida y relaciona los datos. Calcula los resultados con un máximo de diez por género después de buscar. Hay 17 libros y 16 resultados iniciales. Buscar Mujercitas permite comprobar el acceso a la undécima novela.

## Verificación

Ejecuta `npm run lint`, `npm run build` y `npm run test:coverage -- --runInBand`. Jest y React Testing Library usan MSW en Node. El informe HTML queda en `coverage/lcov-report/index.html`. Se excluyen el arranque del navegador y el registro del worker.

Para Cypress, detén el servidor normal y ejecuta `npm run dev:coverage`. En otra terminal del mismo directorio ejecuta `npm run test:e2e`. La primera instalación de Cypress requiere descargar su binario. El comando E2E necesita el servidor instrumentado. Si el puerto 5173 está ocupado, detén el servidor anterior con Ctrl+C. La instrumentación de Istanbul se activa solo en modo coverage. El informe se guarda en `coverage/cypress.json`. Cada métrica debe superar el 50 %. Se interpreta la cobertura E2E como código de la aplicación ejecutado durante los recorridos del navegador.

## Comprobación manual

| Acción | Resultado esperado |
|---|---|
| Seleccionar Novela | 10 títulos de 11 disponibles en el género |
| Buscar 9788413628448 | Aparece Mujercitas, la undécima novela |
| Abrir Asesinato en el Orient Express | Dos copias prestadas, ninguna disponible, con fechas para Diego y Tomás |
| Abrir Préstamos y seleccionar la portada de Dune | Tres copias disponibles y una en préstamo |
| Consultar a Sofía Pérez | Se informa que no tiene préstamos activos |

## Evidencias de la semana 9

Verificación del 17 de diciembre de 2026 sobre el código de la revisión `b84caba`, con Node.js 22.22.3 y Electron 138. La instalación limpia, ESLint y la compilación de producción finalizaron correctamente.

| Suite | Pruebas aprobadas | Líneas | Sentencias | Funciones | Ramas |
|---|---:|---:|---:|---:|---:|
| Jest | 12/12 | 100 % | 98,95 % | 100 % | 94,91 % |
| Cypress | 4/4 | 91,57 % | 90,47 % | 94,87 % | 89,83 % |

- [Informe Jest](docs/evidencias/semana-9/jest.txt) e [informe Cypress](docs/evidencias/semana-9/cypress.json)
- [Ediciones y portadas](docs/portadas.md)

### Filtro por género y detalle de un libro

Al seleccionar **Misterio** aparecen dos títulos. Las dos copias de *Asesinato en el Orient Express* están prestadas.

![Catálogo filtrado por Misterio con dos resultados](docs/evidencias/semana-9/mystery.png)

La ficha muestra quién tiene cada copia y cuándo debe devolverla.

![Detalle de Asesinato en el Orient Express con las fechas de préstamo y devolución de Diego y Tomás](docs/evidencias/semana-9/detail.png)

### Catálogo y préstamos en el teléfono

| Catálogo | Préstamos por lector |
|:---:|:---:|
| ![Búsqueda y filtros en una pantalla de 375 píxeles](docs/evidencias/semana-9/catalog-375.png) | ![Libros de cada lector con portada, ISBN y fechas de devolución](docs/evidencias/semana-9/loans-mobile.png) |

### Catálogo en tableta

![Catálogo en dos columnas a 768 píxeles de ancho](docs/evidencias/semana-9/catalog-768.png)
