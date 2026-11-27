# EduReach — React + JavaScript + Tailwind CSS + Django REST Framework + MySQL

This conversion keeps the existing EduReach React UI (home page, sections, login/signup, chat drawer and counselor call UI), changes the client source from TypeScript/TSX to JavaScript/JSX, and replaces the Express/MongoDB API with Django REST Framework and MySQL.

## Stack
- Frontend: React 19, JavaScript (JSX), Vite, Tailwind CSS v4
- Backend: Python 3.11–3.14 (Python 3.13 recommended), Django 5.2, Django REST Framework
- Database: MySQL
- Authentication: JWT (SimpleJWT)
- Optional AI chat: Google Gemini API
- Optional outbound calls: Vapi API

## 1. MySQL setup

Open MySQL Workbench or the MySQL command line and run:

```sql
CREATE DATABASE edureach_db CHARACTER SET utf8mb4 COLLATE utf8mb4_unicode_ci;
CREATE USER 'edureach_user'@'localhost' IDENTIFIED BY 'Choose_A_Strong_Password';
GRANT ALL PRIVILEGES ON edureach_db.* TO 'edureach_user'@'localhost';
FLUSH PRIVILEGES;
```

Use the same database username/password in `backend/.env`.

## 2. Backend setup (Windows PowerShell)

```powershell
cd edureach-react-django\backend
py -3.13 -m venv .venv
.\.venv\Scripts\Activate.ps1
python -m pip install --upgrade pip
pip install -r requirements.txt
Copy-Item .env.example .env
```

Edit `backend/.env` and set the MySQL credentials. Then:

```powershell
python manage.py check
python manage.py makemigrations accounts
python manage.py migrate
python manage.py createsuperuser
python manage.py runserver
```

Backend runs at `http://127.0.0.1:8000`. Django admin: `http://127.0.0.1:8000/admin/`.

If `mysqlclient` installation fails on Windows, install the matching Microsoft C++ Build Tools and MySQL development libraries, or use a Python version with a compatible prebuilt wheel.

## 3. Frontend setup (new PowerShell window)

```powershell
cd edureach-react-django\client
npm install
Copy-Item .env.example .env
npm run dev
```

Frontend runs at `http://localhost:5173`.

## API routes

| Method | Route | Purpose |
|---|---|---|
| POST | `/api/auth/register` | Create account |
| POST | `/api/auth/login` | Login and return JWT |
| GET | `/api/auth/me` | Current authenticated user |
| POST | `/api/chat/message` | EduReach knowledge-base assistant |
| POST | `/api/vapi/call` | Start authenticated counselor call |

The API response shape is kept compatible with the existing frontend services. JWT should be sent as `Authorization: Bearer <token>`.

## Optional integrations

- To enable Gemini answers, set `GOOGLE_API_KEY` in `backend/.env`. The API retrieves relevant text snippets from `backend/knowledge_base/edureach-knowledge.txt` and passes them to Gemini.
- To enable Vapi calling, set `VAPI_API_KEY`, `VAPI_ASSISTANT_ID`, and `VAPI_PHONE_NUMBER_ID` in `backend/.env`.
- The project can run without these integrations; chat returns matching knowledge-base text/fallback responses and calling reports that it is not configured.

## Important security notes

- Never commit `.env` files or put provider keys in React/Vite variables. Frontend variables are public.
- The original uploaded archive contained a server `.env` with credentials/API keys. Those values have intentionally **not** been copied into this converted project. Rotate/revoke the exposed database password, Google API key, and Vapi key/credentials before using the services again.
- Before production, set `DEBUG=False`, configure a strong `DJANGO_SECRET_KEY`, restrict `ALLOWED_HOSTS` and CORS origins, use HTTPS, and review Django security settings.

## Notes about the conversion

- Existing page and component UI has been retained and transpiled to plain JSX; existing Tailwind utility classes and the maroon/cream theme remain.
- The old Node/Express + MongoDB server has been removed from this package.
- Django uses a custom user model with email, name (`first_name`) and phone fields. Create migrations before first run.
- The AI retrieval implementation is a lightweight local text-chunk search, not the previous MongoDB Atlas vector-search pipeline. For a production RAG system, add a dedicated vector database or a MySQL-compatible vector extension and evaluate retrieval quality.
