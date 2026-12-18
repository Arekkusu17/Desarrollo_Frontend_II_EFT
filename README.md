# Lecturas para Todos

Evaluación Final Transversal de Desarrollo Frontend II (PFY2202), semana 9, forma B.
Biblioteca de consulta con datos ficticios y acceso directo. El catálogo permite buscar por título, autor o ISBN y filtrar por género. Al abrir un libro se muestran las copias disponibles y prestadas, los lectores y las fechas. La vista Préstamos agrupa los préstamos activos por persona. No hay autenticación ni edición.

## Ejecución local

Usa Node.js 22.13 o posterior de la rama 22, o Node.js 24, npm y un navegador con Service Workers. Desde la raíz del repositorio ejecuta lo siguiente.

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

Para Cypress, detén el servidor normal y ejecuta `npm run dev:coverage`. En otra terminal del mismo directorio ejecuta `npm run test:e2e`. La primera instalación de Cypress requiere descargar su binario. La instrumentación de Istanbul se activa solo en modo coverage. El informe se guarda en `coverage/cypress.json`. Cada métrica debe superar el 50 %. Se interpreta la cobertura E2E como código de la aplicación ejecutado durante los recorridos del navegador.

### Evidencias de la semana 9

Versión c697d80, Node 22.22.3 y Electron 138. ESLint y compilación correctos.

| Suite | Pruebas aprobadas | Líneas | Sentencias | Funciones | Ramas |
|---|---:|---:|---:|---:|---:|
| Jest | 10/10 | 100 % | 99 % | 100 % | 95,65 % |
| Cypress | 4/4 | 91,91 % | 90,90 % | 95,12 % | 91,30 % |

[Escritorio](docs/evidencias/semana-9/catalog-1366.png) · [Móvil](docs/evidencias/semana-9/catalog-375.png) · [Informe Cypress](docs/evidencias/semana-9/cypress.json)

[Fuentes de las portadas](docs/portadas.md)
