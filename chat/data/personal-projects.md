# Personal Projects (Outside Professional Work)

## Portfolio AI Assistant (this website) – main showcase project
- **What it is:** a chat assistant in Łukasz's portfolio that answers recruiters' questions about him, based solely on materials he prepared.
- **Why he built it:**
  - to combine his professional web development experience with his interest in building AI tools,
  - to learn how to work with an AI coding agent on a project built from scratch, and to understand the limitations and risks of working this way,
  - to have a project that is not so much technically difficult as interesting, presentable and in line with current trends.
- **How he worked with the AI agent:** most of the code was written by the agent. This was a deliberate decision, because Łukasz wanted to test what this kind of tool can do. His role was to assign tasks to the agent and verify the results.
- **What he learned:**
  - the agent very often proposed overly complicated solutions to simple tasks, so you have to make sure the code stays simple,
  - the agent's work is much easier to manage when you assign more small tasks rather than fewer large ones.
- **What was built:** he built and deployed the entire product himself, without a team:
  - a frontend in Next.js, React, TypeScript and Tailwind CSS, with Motion animations and a Three.js background,
  - server-side integration with Google Gemini, with streamed responses,
  - request validation, a per-IP message limit, and system prompt rules protecting against prompt injection,
  - logs that are automatically deleted after 90 days, and a privacy policy,
  - unit tests in Vitest,
  - deployment with Docker on his own VPS, behind Traefik with HTTPS.
- **Code:** https://github.com/lukaszsliwinski/portfolio_website

## Music Website
- **What it is:** the official website of his solo music project.
- **What he did:** he built the entire website on his own, from start to finish: from concept, through implementation and content, to production deployment.
  - an interface without UI component libraries: guitar pick-shaped links built in pure CSS,
  - scrolling between sections with a custom animation,
  - the main content separated from the components and gathered in a single file, which makes it easy to edit,
  - responsiveness, including a separate background image on mobile devices.
- **Technologies:**
  - frontend: Next.js 16 (App Router, static prerendering), React 19, TypeScript, Tailwind CSS 4 (theme based on CSS variables), Motion (intro animation and scroll animations), an embedded SoundCloud player,
  - deployment: Docker (multi-stage build, Next.js standalone mode, non-root container) and Traefik (reverse proxy, TLS certificate, HSTS header).
- **Code:** https://github.com/lukaszsliwinski/music_website
- **Website:** https://lukaszsliwinski.pl

## Podatnik Accounting Office Website
- **What it is:** the website of an accounting office run by his mother.
- **What he did:** he built the entire website on his own, from start to finish: from concept, through implementation, to production deployment.
  - an interface without UI component libraries: a sequential intro animation, a photo gallery that expands on hover, and animated counters, all built from scratch,
  - preparation for local SEO: a semantic heading structure, a canonical URL, and counter values already present in the server-rendered HTML,
  - a Google map that loads only after a click, so that visitor data does not reach Google without their consent,
  - full responsiveness.
- **Technologies:**
  - frontend: Next.js 15 (Pages Router, static prerendering), React 19, TypeScript, Tailwind CSS 4 (theme based on CSS variables), Motion (sequential intro animation and scroll animations), Font Awesome, Google Maps Embed,
  - deployment: Docker (multi-stage build, Next.js standalone mode, non-root container) and Traefik (reverse proxy, TLS certificate, HSTS header).
- **Code:** https://github.com/lukaszsliwinski/podatnik_website
- **Website:** https://podatnik-chorzow.pl

## Wedding Website
- **What it is:** a multilingual website created for his friends' wedding, with event details and practical information about Poland for guests from abroad.
- **What he did:** he built the entire website on his own, from start to finish: from concept, through implementation, to production deployment.
  - visual design consistent with the printed wedding invitations, an interface without UI component libraries,
  - the website in three languages: English, German and Polish,
  - an animated intro and a live countdown to the ceremony,
  - a map that loads only after a click, with visitors' privacy in mind.
- **Showcase version:** the website at the link differs from the original, which he prepared for the bride and groom and which guests reached via a QR code on the invitations. In the showcase version he changed the names and personal details, and replaced the photos with sample images from https://pixabay.com (Pixabay Content License).
- **Technologies:**
  - frontend: Next.js 16 (App Router, static prerendering of each language version), React 19, TypeScript, next-intl (translations with plural form support), Tailwind CSS 4 (theme based on CSS variables), Motion (intro animation and scroll animations), Google Maps Embed,
  - deployment: Docker (multi-stage build, Next.js standalone mode, non-root container) and Traefik (reverse proxy, TLS certificate, HSTS header).
- **Code:** https://github.com/lukaszsliwinski/wedding_website
- **Website:** https://wedding.lukaszsliwinski.pl

## Market Predictor
- **What it is:** a machine learning research project in which Łukasz tests whether daily SPY (S&P 500) and VIX data can predict if the next session will continue the previous session's direction or reverse it. The model was meant to support day trading.
- **What he did:**
  - downloading data with yfinance and processing it in pandas, NumPy and TA-Lib,
  - changing the prediction target from up or down to continuation or reversal of the move, which improved the results,
  - choosing a daily interval instead of an hourly one, because shorter intervals carry more noise,
  - comparing models: a CNN + LSTM network in PyTorch had too little data to gain an edge, and LightGBM overfitted. In the end he chose logistic regression in scikit-learn, with feature and regularization selection on a separate validation set,
  - chronological evaluation (training, validation, a backtest on the last two years) compared with a constant prediction and an "always long" strategy,
  - walk-forward: the whole process repeated 8 times on shifting 12-year time windows.
- **Simplifications:** the model does not account for transaction costs or opening gaps.
- **Conclusions:**
  - a shorter data period improved the results, because older patterns may no longer hold in today's market,
  - results were not consistent across time windows, but the model gained an edge in periods of high volatility, especially during crashes,
  - ultimately, the model does not provide a stable edge over the "always long" strategy: the edge is small and period-dependent, too small for machine learning to replace a classic decision process based on technical and fundamental analysis.
- **Technologies:** Python 3.12, Jupyter Notebook, yfinance, pandas, NumPy, TA-Lib, PyTorch, scikit-learn, LightGBM, matplotlib.
- **Code:** https://github.com/lukaszsliwinski/market_predictor
