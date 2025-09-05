<p align="center">
  <a href="http://nestjs.com/" target="blank"><img src="https://nestjs.com/img/logo-small.svg" width="120" alt="Nest Logo" /></a>
</p>

## Quick Start

1. Copy `.env.example` from the `backend` folder to `.env`:

   ```sh
   cp backend/.env.example backend/.env
   ```

2. Copy `.env.example` from the `frontend` folder to `.env`:

   ```sh
   cp frontend/.env.example frontend/.env
   ```

3. Start the project using Docker Compose:

   ```sh
   docker compose up
   ```

4. In the `app-backend` container, run the seed command:
   ```sh
   npm run seed
   ```
