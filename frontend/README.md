# Pulse Works frontend

Run locally with Node.js 24:

```sh
npm ci
npm run dev
```

Copy `.env.example` to `.env.local` to configure `VITE_API_BASE_URL`.
The URL must be reachable from the user's browser and include `/api`.
Authentication, tasks, workspaces, and live updates use this backend address.

Build and run the production Docker image from the repository directory:

```sh
docker build -t pulse-frontend ./frontend
docker run --rm -p 8080:80 pulse-frontend
```

Open http://localhost:8080. The default backend is http://localhost:3000/api.
For a remote backend, provide its public URL when building:

```sh
docker build --build-arg VITE_API_BASE_URL=https://api.example.com/api -t pulse-frontend ./frontend
```

Vite embeds this value at build time; rebuild the image when changing it.
Use HTTPS for the API when serving the frontend over HTTPS. Socket.IO must
be available at the same origin as the API. The backend runs separately.
Nginx serves the compiled frontend and supports direct links to React routes.

Validation:

```sh
npm run build
npm run lint
```
