# Taitosi frontend

The React frontend is in this folder. The Express/MongoDB API is in the sibling `server` folder. The browser calls the API; it must never receive MongoDB credentials or connect directly to MongoDB.

## Run locally

```sh
npm install
npm start
```

The development API defaults to `http://localhost:3001/api/v1`. Override it with `REACT_APP_API_URL` when needed.

## Deploy the frontend to Netlify

The repository-root `netlify.toml` builds this folder and configures React Router routes.

The API remains separate in the sibling `server` folder. Before the deployed site can load jobs or sign users in, deploy the API to a public HTTPS Node.js host and set `REACT_APP_API_URL` in Netlify's build environment to that API root, including `/api/v1` (for example, `https://your-api-host.example.com/api/v1`). Do not use `localhost` or the Netlify site URL unless an API is actually running or being proxied there.

Set `MONGO_URL` and `MY_SECRET` only in the backend host's environment settings, and set `CLIENT_URL` there to the deployed Netlify site origin. Never place database credentials in frontend settings or commit them. Uploaded images are served by the backend, so preserve the `server/service` files or configure durable image storage on the backend host.

## Build locally

```sh
npm run build
```
