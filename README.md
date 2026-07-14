# D4B Events Web

React frontend for the D4B Events application, built with Vite.

The frontend loads events, event details, registrations, and admin
authentication from the D4B Events API.

The organization management area is available at `/admin`. After logging in,
administrators can list participants per event, open registration details, edit
participant information, and soft-cancel registrations.

The project and group introduction is available at `/about`. Replace the
placeholder students in `src/pages/AboutPage.jsx` with your group members.

## API configuration

The default API URL is `http://localhost:5000/api`. For local Vite development,
copy `.env.example` to `.env` and change `VITE_API_BASE_URL` if needed.

For a Docker build, set the API URL with a build argument:

```bash
docker build \
  --build-arg VITE_API_BASE_URL=http://localhost:5000/api \
  -t d4b-events-web .
```

The value is embedded into the browser bundle at build time. It must be a URL
the browser can reach; a Docker-only hostname such as `api` will not work in the
browser.

For Bitbucket deployments, define `VITE_API_BASE_URL` as a repository or
deployment variable. The pipeline passes it into the Docker build.

## Run locally with Docker

From the `d4b-events-web` directory, build the image:

```bash
docker build -t d4b-events-web .
```

Start a container and expose the site at
`http://localhost:8080`:

```bash
docker run --rm --name d4b-events-web -p 8080:80 d4b-events-web
```

If port 8080 is already in use, choose another host port, for example
`-p 8081:80`, and open that port in the browser instead.

Stop the container with `Ctrl+C`. If it was started in detached mode, stop it
with:

```bash
docker stop d4b-events-web
```

## Run locally without Docker

```bash
npm ci
npm run dev
```

Vite will print the local development URL in the terminal.

## Quality checks

```bash
npm run lint
npm run build
```
