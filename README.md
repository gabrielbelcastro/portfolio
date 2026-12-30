# Portfolio: Gabriel Belcastro

Automation and AI developer: agents and voice AI. Self-contained static pages, no build step, vanilla JS, PT/EN toggle.

Design: résumé-first, light and quiet (Geist and Geist Mono, near-white background, ink text, one blue accent #2747E6, dark cards only for the test call and the contact). See `DESIGN.md`.

**Live:** https://gabrielbelcastro.labsaero.com/ (canonical). https://portfolio.labsaero.com/ keeps working: it is the GitHub Pages domain in `CNAME`, and the canonical address proxies it.

## Pages
- `index.html`: home. Opens with the voice AI work: a player with a test call by Clara, the Domus voice assistant (`audio/clara-ligacao-de-teste.mp3`, 1:42, fictitious data, simulated agent), how the call center works and the full transcript. Then the Domus ecosystem, the Labs Aero tools, more projects, about and contact.
- `miles-terminal.html`: case page for Miles Terminal. Linked from the home (projects table and card).
- `capturador-azul.html`: case page for Capturador Azul, the Domus ticketing team's Chrome extension.
- `central-de-atendimento.html`: case page for the Domus call center (voice agent).
- `automacao-de-navegador.html`: case page for the browser automation with anti-bot work.
- `og.jpg`: social preview image (1200x630).
- `privacidade.html`: what the visit measurement collects, for how long and how to refuse it. Linked from every footer.
- `medicao.js`: visit measurement (Microsoft Clarity, no cookies). Runs only on the canonical address. A new page needs this script in the head and the privacy link in the footer.
- `404.html`: not-found page, bilingual, with a link back home (GitHub Pages serves it).
- `demos/`: replicas of client sites whose original addresses were retired (Renda Aérea, Apple House, Turistaê, Viajá). Sample contacts, nothing is sent, `noindex`, no measurement script and no line in the sitemap. Generated files: do not edit by hand.
- `sitemap.xml` and `robots.txt`: a new page needs a line in the sitemap.
- `favicon.svg`: icon used by every page.

## Images
Pages load the `.webp` files in `screenshots/`. The `.jpg` next to each one is the source, and the social preview tags (`og:image`) keep using JPG.

Below 640 px the home page swaps each screenshot for a tighter `*-celular.webp` crop and folds the details behind the `.mais` buttons (`painel.css`). On wider screens, or without JavaScript, everything stays visible.

## Links out
- Domus dashboard demo (fictitious data): https://domuspi.com.br/demonstracao.html
- Domus website: https://domuspi.com.br/servicos.html
- Capturador Smiles on the Chrome Web Store, labsaero.com, LinkedIn, GitHub

## i18n rule
Elements with `data-pt` hold text only (the script swaps `textContent`), never child elements.

## Contact
- Email: gabrielbelcastro.contatos@gmail.com
- LinkedIn: https://www.linkedin.com/in/gabrielbelcastro
