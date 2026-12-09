# pdau-cliente

Cliente web de la Tarea UT2.2 de PDAU (2º DAM). Es una aplicación en React que consume la API REST que hice en la UT2.1 ([pdau-app](https://github.com/fernandezadavid/pdau-app)).

Con ella llevo el control de mis tareas del ciclo: veo las próximas entregas, y si inicio sesión puedo crear, editar, cambiar de estado y borrar tareas. Todo se guarda en PostgreSQL a través de la API.

## Tecnologías

- React 19 con Vite 8
- React Router 8 para las rutas y la ruta protegida
- Context de React para la sesión (token JWT guardado en sessionStorage)
- CSS Modules para los estilos de cada componente
- Vitest y Testing Library para los tests
- oxlint para revisar el código

## Cómo arrancarlo

Primero tiene que estar en marcha pdau-app en `http://localhost:8080` (mira su README). Después:

```bash
npm install
npm run dev
```

Se abre en `http://localhost:5173`. Ese puerto es el que tiene permitido el CORS del servidor, por eso en `vite.config.js` lo dejo fijo.

Si la API está en otra dirección, copia `.env.example` como `.env.local` y cambia `VITE_API_URL`.

Para entrar en la zona de gestión hace falta el usuario y la contraseña que se configuran en el servidor (`APP_ADMIN_USER` y `APP_ADMIN_PASSWORD`).

## Otros comandos

```bash
npm test          # tests con Vitest
npm run lint      # revisión del código
npm run build     # versión final en dist/
npm run preview   # sirve la versión final (también en el puerto 5173)
```

## Estructura

```text
src/
  main.jsx               punto de entrada
  App.jsx                rutas de la aplicación
  index.css              estilos globales y variables de color
  context/               sesión global (AuthContext, AuthProvider, useAuth)
  services/              llamadas a la API, sesión y eventos personalizados
  components/            componentes reutilizables (formulario, lista, avisos...)
  pages/                 una página por ruta (Inicio, Login, Panel, NoEncontrada)
  utils/                 fechas, estados y validación del formulario
  test/setup.js          configuración de los tests
```

## Rutas

| Ruta       | Acceso   | Qué hay                                         |
|------------|----------|-------------------------------------------------|
| `/`        | pública  | Lista de entregas en modo solo lectura          |
| `/login`   | pública  | Inicio de sesión                                |
| `/gestion` | privada  | Crear, editar, cambiar estado y borrar tareas   |

Si entras en `/gestion` sin sesión, te manda a `/login`. Cuando inicias sesión vuelves a la página que querías ver.
