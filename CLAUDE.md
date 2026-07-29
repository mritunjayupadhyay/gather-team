# Gather Lite

## Overview

Gather Lite is a browser-based multiplayer virtual world inspired by Gather.

This project is NOT a clone of Gather.

The long-term vision is to build a reusable multiplayer engine that can power:

- Gather Lite
- Cozy Village
- Mini Games
- Among Us style game
- RPG

The first milestone is only:

> Multiple users can join the same world and move smoothly in real time.

---

# Tech Stack

Frontend

- Next.js (App Router)
- React
- TypeScript
- PixiJS
- TailwindCSS

Backend

- NestJS
- Socket.IO
- Redis
- Drizzle ORM
- PostgreSQL (Neon)

Package Manager

- pnpm Workspace

---

# Monorepo Structure

apps/

- web
- api

packages/

- shared
- game-engine

---

# Architecture Rules

## React

React is responsible for:

- Authentication
- Routing
- Sidebar
- Modals
- Settings
- Chat UI
- Profile

React should NOT contain game logic.

---

## PixiJS

PixiJS is responsible for:

- Rendering
- Camera
- Player
- Map
- Collision
- Animation

Game logic must not be mixed into React components.

---

## Backend

NestJS is responsible for:

- Authentication
- WebSocket Gateway
- Player Presence
- Rooms
- Chat
- Persistence

Backend is authoritative.

Clients only send intentions.

Example:

Move Up

Backend validates

Backend broadcasts

---

## Shared Package

Never duplicate types.

Shared package should contain:

- DTOs
- Events
- Types
- Zod Schemas
- Constants

---

## Coding Style

- TypeScript Strict Mode
- Functional programming where practical
- Small files
- Small classes
- Single Responsibility Principle
- No duplicated logic
- Avoid magic strings
- Prefer composition over inheritance

---

## Folder Guidelines

Never place unrelated code together.

Game engine should remain reusable.

---

## Performance

Always think about scalability.

Prefer O(1) lookups.

Avoid unnecessary re-renders.

Avoid creating objects inside render loops.

Target:

60 FPS.

---

## Development Principles

Build vertical slices.

Each feature should be usable before starting the next.

Never implement future features before the current milestone is complete.

---

## Milestone 1

Render:

- Tiled map
- Camera
- One player
- WASD movement

Nothing else.

---

## Milestone 2

Multiplayer.

---

## Milestone 3

Collision.

---

## Milestone 4

Chat.

---

## Milestone 5

Voice.
