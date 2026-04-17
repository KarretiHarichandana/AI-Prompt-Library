# AI Prompt Library

## Overview
This is a full-stack web application to manage AI image generation prompts. Users can add prompts, view all prompts, and view details including view count.

## Tech Stack
- Frontend: React.js
- Backend: Node.js, Express.js
- Database: In-memory (array)
- Cache: In-memory (simulating Redis)

## Features
- Add new prompts
- View all prompts
- View prompt details
- View count increases on each visit

## API Endpoints
- GET /api/prompts → Get all prompts
- POST /api/prompts → Create a prompt
- GET /api/prompts/:id → Get single prompt with view count

## How to Run 
### Backend
cd backend/src
node server.js


### Frontend
cd frontend
npm start