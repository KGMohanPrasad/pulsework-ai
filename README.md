# PulseWork Docker Desktop

Start Docker Desktop with Linux containers, then run from this directory:

```powershell
docker compose up -d --build
```

Open http://localhost:8080. The API is available at http://localhost:3000/api.
Docker Desktop lists all three containers under the `pulsework` project.

The backend uses `backend/.env` for JWT, Gemini, and Cloudinary credentials.
If creating that file from `.env.example`, supply a JWT secret and Gemini API key
before starting. Compose overrides the database address to use its MongoDB service.
Secrets are excluded from the Docker build.

MongoDB uses a persistent Docker volume. This starts a separate database;
existing host MongoDB data is not automatically imported.

```powershell
docker compose ps
docker compose logs -f
docker compose down
```

`down` stops the project and preserves database data. After code changes, rerun
`docker compose up -d --build`.
