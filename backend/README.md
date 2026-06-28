# Python backend for Capstone Project Tracker

## Setup

1. Create and activate a Python virtual environment.
2. Install dependencies:
   ```bash
   pip install -r requirements.txt
   ```
3. Start the API:
   ```bash
   uvicorn app.main:app --reload --host 0.0.0.0 --port 8000
   ```

## Environment

Set a PostgreSQL connection string in a `.env` file:

```env
DATABASE_URL=postgresql://postgres:postgres@localhost:5432/capstone_tracker
```
