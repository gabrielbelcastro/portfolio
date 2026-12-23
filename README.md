# Portfolio: Gabriel Belcastro

Automation and AI developer: agents and voice AI. Self-contained static pages, no build step, vanilla JS, PT/EN toggle.

Design: light and quiet (Manrope for titles, DM Sans for text, near-white background, ink text, blue #174FA9 for links, deep blue #16335D only for the test call and the contact). See `DESIGN.md`.

**Live:** https://gabrielbelcastro.labsaero.com/ (canonical). https://portfolio.labsaero.com/ keeps working: it is the GitHub Pages domain in `CNAME`, and the canonical address proxies it.

## Pages
- `index.html`: home. Opens with a player for a test call by Clara, the Domus voice assistant (`audio/clara-ligacao-de-teste.mp3`, 1:42, fictitious data, simulated agent). Then selected work, the index of 18 projects, the details and full transcript of the call, websites, experience, about and contact. Its styles live in the page.
- `projeto.css`: shared styles of every other page, with the same colors, type and spacing as the home.
- `miles-terminal.html`: case page for Miles Terminal. Linked from the home (projects table and card).
- `capturador-azul.html`: case page for Capturador Azul, the Domus ticketing team's Chrome extension.
- `central-de-atendimento.html`: case page for the Domus call center (voice agent).
- `automacao-de-navegador.html`: case page for the browser automation with anti-bot work.
- `og.jpg`: social preview image (1200x630).
- `privacidade.html`: what the visit measurement collects, for how long and how to refuse it. Linked from every footer.
- `medicao.js`: visit measurement (Microsoft Clarity, no cookies). Runs only on the canonical address. A new page needs this script in the head and the privacy link in the footer.
- `404.html`: not-found page, bilingual, with a link back home (GitHub Pages serves it).
- `sitemap.xml` and `robots.txt`: a new page needs a line in the sitemap.
- `favicon.svg`: icon used by every page.

## Images
Pages load the `.webp` files in `screenshots/`. The `.jpg` next to each one is the source, and the social preview tags (`og:image`) keep using JPG.

## Links out
- Domus dashboard demo (fictitious data): https://domuspi.com.br/demonstracao.html
- Domus website: https://domuspi.com.br/servicos.html
- Capturador Smiles on the Chrome Web Store, labsaero.com, rendaaerea.com.br, houseacessoriosmcz.com.br, LinkedIn, GitHub

## i18n rule
Elements with `data-pt` hold text only (the script swaps `textContent`), never child elements.

## Contact
- Email: gabrielbelcastro.contatos@gmail.com
- LinkedIn: https://www.linkedin.com/in/gabrielbelcastro
