<p align="center">
  <picture>
    <source media="(prefers-color-scheme: dark)" srcset="docs/images/banner-dark.png">
    <img src="docs/images/banner-light.png" width="820" alt="Authenticated Blog: A React frontend and Express HTTPS API for registering users, signing in and creating, listing, editing and deleting blog posts in MongoDB.">
  </picture>
</p>

<p align="center">
  <img src="https://img.shields.io/badge/React-0891b2?logo=react&logoColor=white" alt="React">
  <img src="https://img.shields.io/badge/Express-6e7681?logo=express&logoColor=white" alt="Express">
</p>

<p align="center">
  <a href="#see-it-in-action">See it in action</a> ·
  <a href="#build-and-run">Build and run</a> ·
  <a href="#known-limitations">Known limitations</a>
</p>

A React frontend and Express HTTPS API for registering users, signing in and creating, listing, editing and deleting blog posts in MongoDB.

## See it in action

<p align="center">
  <img src="docs/images/demo.webp" width="760" alt="Animated walkthrough of the screens shown below">
</p>

<table>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/signup.png" width="400" alt="Sign up: Name, email and password."></td>
    <td align="center" width="50%"><img src="docs/screenshots/login.png" width="400" alt="Login: Sign in to reach the posts."></td>
  </tr>
  <tr>
    <td align="center"><b>Sign up.</b> Name, email and password.</td>
    <td align="center"><b>Login.</b> Sign in to reach the posts.</td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/blogs.png" width="400" alt="Blog list: Every post, with Edit and Delete."></td>
    <td align="center" width="50%"><img src="docs/screenshots/edit.png" width="400" alt="Edit in place: The post turns into a small form."></td>
  </tr>
  <tr>
    <td align="center"><b>Blog list.</b> Every post, with Edit and Delete.</td>
    <td align="center"><b>Edit in place.</b> The post turns into a small form.</td>
  </tr>
  <tr>
    <td align="center" width="50%"><img src="docs/screenshots/add.png" width="400" alt="Add a post: A title and some content."></td>
  </tr>
  <tr>
    <td align="center"><b>Add a post.</b> A title and some content.</td>
  </tr>
</table>

<details>
<summary><b>About these pictures</b></summary>

- The pictures come from the real pages, running on a local computer.
- The React pages ran in a real browser, but the server's answers were stand-ins with sample data. No database was used for the pictures.

</details>

## Build and run

### Prerequisites and install

Use Node.js 22+ and npm, a MongoDB instance you control, and a locally trusted TLS certificate/key for localhost. Native bcrypt packages may require build tools if a prebuilt binary is unavailable.

```powershell
cd Backend
npm ci
Copy-Item .env.example .env
cd ../frontend
npm ci
Copy-Item .env.example .env
```

Edit the ignored `.env` files before starting. Generate a fresh JWT secret, for example with `node -e "console.log(require('crypto').randomBytes(32).toString('hex'))"`, and save it only in local configuration.

Backend settings:

| Variable | Purpose |
| --- | --- |
| `MONGODB_URI` | Your MongoDB connection URI; example uses loopback without credentials. |
| `MONGODB_DATABASE` | Database name, default `blog_demo`. |
| `JWT_SECRET` | Required signing secret, at least 32 characters. |
| `TLS_KEY_PATH`, `TLS_CERT_PATH` | Required paths to your local PEM private key and certificate. |
| `PORT` | HTTPS port, default 8888. |
| `FRONTEND_ORIGIN` | Allowed browser origin, default `http://localhost:3000`. |

Frontend `REACT_APP_API_URL` defaults to `https://localhost:8888`. Restart its development server after changing it. Use your own TLS setup; old certificates are not included. For example, with mkcert already installed, `mkcert -install` then `mkcert localhost 127.0.0.1 ::1` creates a locally trusted certificate. Reference the generated certificate and key in backend configuration and keep them ignored.

MongoDB creates `Users` and `Blogs` collections when written; no migrations or seed data are included. User documents contain name, email and password hash; blog documents contain title, content and an ISO timestamp. Use synthetic data when evaluating the prototype.

### Run, build and test

In one terminal from `Backend/`: `npm start`. In another from `frontend/`: `npm start`.

From `frontend/`:

```powershell
npm run build
npm test -- --watchAll=false --runInBand
```

From `Backend/`: `npm test`. There is no backend compilation step.

## Known limitations

This is an educational prototype. Any authenticated user can edit/delete any post; there is no per-post ownership enforcement. Tokens are stored in browser localStorage, and validation, rate limiting, recovery, pagination and production hardening are incomplete. Blog listing is public. Database indexes are not initialized by a migration, so concurrent duplicate registrations are not robustly prevented. The original scaffold supplied no meaningful application tests. Passing the new focused tests does not prove database-backed features work.

<details>
<summary><b>Technical notes</b></summary>

### Technology and structure

- JavaScript: React 19.1, React Router 7.8, Axios and Create React App/react-scripts 5.0.1.
- Express 5.1, MongoDB Node driver 6.18, bcrypt 6 and jsonwebtoken 9.
- `Backend/Server.js`: HTTPS entry point; `Auth/`: registration and bearer-token checks; `Models/index.js`: blog routes.
- `frontend/src/App.js`: browser routes; `Components/`: sign-up, login and blog forms.
- Separate dependency manifests and lock files are kept in `Backend/` and `frontend/`; both belong to this one application.

### Verification and repairs

Dependency restore and frontend production build passed. Two direct JWT middleware tests and one rendered login-screen test passed. The JSX test environment maps package exports to CommonJS entry points for the older CRA Jest runner. No MongoDB-backed CRUD, TLS deployment or real-browser login was exercised.

Repairs: case-correct backend startup command; configurable JWT secret, database and TLS paths; removed connection-string/token logging; returned the actual JWT to the existing login form; moved CORS before routes; corrected delete URL/header interpolation, Axios instance use and update HTTP method; generate timestamps per write; centralized frontend API configuration. Unrelated scaffold test replaced with a check of the actual login screen.

### Source preparation and security

Published as a clean snapshot. The two original frontend commits do not represent the combined application and their author metadata was not suitable for republication. Originals remain untouched. Only the new sanitized snapshot is published, with a GitHub noreply author; original commit hashes are not preserved. No existing remote history is rewritten.

Local environment files, old TLS certificates/private keys, personal account bindings, machine settings, dependency installations and build output are excluded. Configuration templates intentionally contain no working credentials. Supply resources belonging to you; discovered original credentials were never used. Only a credential's owner can revoke it. The presence of credential-shaped data does not establish that it is active.

</details>
