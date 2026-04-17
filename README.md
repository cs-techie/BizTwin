# BizTwin AI Frontend

Professional React dashboard designed for seamless N8N integration.

## Quick Start

```bash
npm install
npm run dev
```

Visit `http://localhost:5173`

## Environment Setup

Copy `.env.example` to `.env` and configure:

```bash
VITE_API_BASE_URL=http://localhost:8080
VITE_N8N_WEBHOOK_URL=http://localhost:5679/webhook/biztwin
VITE_USE_MOCK=false
```

## Features

- **Dashboard** - Sales metrics, trends, predictions
- **Simulation** - Price impact analysis
- **Chat** - AI assistant interface
- **N8N Ready** - Direct webhook integration

## Project Structure

```
src/
├── components/      # Reusable UI components
├── pages/          # Feature pages (Dashboard, Simulation, Chat)
├── services/       # API integration layer
├── mocks/          # Mock data for testing
└── utils/          # Helper utilities
```

## N8N Integration

See [N8N_INTEGRATION.md](./N8N_INTEGRATION.md) for detailed webhook setup and examples.

### Supported Webhooks

- `/webhook/biztwin/insights` - Dashboard data
- `/webhook/biztwin/predictions` - AI predictions
- `/webhook/biztwin/simulation` - Price simulations
- `/webhook/biztwin/chat` - Chat queries

## Development

```bash
# Install dependencies
npm install

# Start dev server
npm run dev

# Build for production
npm run build
```

## Configuration

| Variable | Default | Description |
|----------|---------|-------------|
| `VITE_API_BASE_URL` | `http://localhost:8080` | REST API base URL |
| `VITE_N8N_WEBHOOK_URL` | `http://localhost:5679/webhook/biztwin` | N8N webhook base URL |
| `VITE_USE_MOCK` | `false` | Use mock data instead of API |
| `VITE_API_KEY` | (empty) | Optional API key for authentication |

## Technologies

- **React 18** - UI framework
- **Vite 4** - Build tool
- **Tailwind CSS** - Styling
- **N8N** - Workflow automation

## License

MIT
- `GET /api/predictions`
- `POST /api/simulate`
- `POST /api/chat`

By default, mock mode is enabled (`VITE_USE_MOCK=true`) for hackathon/demo speed.

## Run

1. Install dependencies
2. Start the app
3. Run tests

## Environment

Copy `.env.example` to `.env` and adjust:

- `VITE_API_BASE_URL=` (set this to your n8n base URL later)
- `VITE_USE_MOCK=true|false`

## Notes

- No backend logic included.
- UI uses dark theme + green accent with lightweight glassmorphism.
- Loading and error states are present on all API-driven views.
