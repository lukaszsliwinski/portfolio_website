# Portfolio Website

**[portfolio.lukaszsliwinski.pl](https://portfolio.lukaszsliwinski.pl)**

![Screenshot of the website landing section](app/opengraph-image.jpg)

## About the project

This portfolio, with its AI assistant, is a complete product I built on my own from scratch with the help of an AI coding agent, from the first line of code to deployment. My goal was to learn how to work with such a tool and to understand its limitations and risks. I wrote the app in Next.js and TypeScript and deployed it myself with Docker on my own VPS, while Google Gemini generates the answers based on my materials. Due to API limits, each IP address can send up to 10 messages per hour.

## Technologies

**Frontend**

- **Next.js 16 (App Router)** – static prerendering of pages and an API route for the chat
- **React 19 and TypeScript** – typed components and data shared between the server and the client
- **Tailwind CSS 4** – styling and responsiveness
- **Motion** – section animations
- **Three.js** – animated 3D background

**AI assistant**

- **Google GenAI SDK (Gemini)** – streamed answers based on a local Markdown knowledge base
- **Request validation and rate limiting** – message length limits and a per-IP request limit
- **JSON Lines logs** – daily audit logs of conversations and errors

**Testing**

- **Vitest** – unit tests for the chat API, streaming, validation, rate limiting and logging

**Deployment**

- **Docker** – multi-stage build, Next.js standalone mode, container running without root privileges
- **Traefik** – reverse proxy with domain routing, TLS certificate and HSTS header
