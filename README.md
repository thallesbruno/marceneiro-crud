# Kanban do Marceneiro

## Requisitos
- Node.js 18+
- MongoDB local ou MongoDB Atlas

## Backend
```bash
cd backend
npm install
```

Crie o arquivo `.env` em `backend/`:

```env
PORT=5000
MONGODB_URI=mongodb://127.0.0.1:27017/marceneiro_kanban
CLIENT_URL=http://localhost:5173
```

Também é aceito `MONGO_URI` em vez de `MONGODB_URI`.

Execute:

```bash
npm run dev
```

## Frontend
```bash
cd frontend
npm install
npm run dev
```

Se quiser, crie `frontend/.env`:

```env
VITE_API_URL=http://localhost:5000/api
```

## URLs
- Frontend: `http://localhost:5173`
- Backend: `http://localhost:5000`
- Health check: `http://localhost:5000/api/health`
- Tarefas: `http://localhost:5000/api/tasks`

## Observações
- O frontend usa Vite. Portanto o comando correto é `npm run dev`, não `npm start`.
- A listagem e o cadastro dependem de o backend estar conectado ao MongoDB.
