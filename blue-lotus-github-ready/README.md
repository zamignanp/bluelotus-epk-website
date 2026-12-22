# BLUE LOTUS — sito ufficiale

Sito statico multipagina del progetto musicale Blue Lotus. Realizzato con HTML, CSS e JavaScript vanilla; non richiede framework, build o installazione di dipendenze.

## Pubblicazione gratuita con GitHub Pages

1. Crea su GitHub un repository **pubblico** chiamato `blue-lotus-website`.
2. Carica **il contenuto di questa cartella** nella directory principale del repository: `index.html`, `about.html`, `css/`, `js/`, `assets/` e gli altri file. Non caricare lo ZIP come unico file e non creare un'ulteriore cartella contenitore.
3. Apri **Settings → Pages**.
4. In **Build and deployment**, seleziona **Deploy from a branch**.
5. Seleziona branch `main` e cartella `/ (root)`, poi premi **Save**.
6. Attendi il completamento della pubblicazione. L'indirizzo sarà normalmente `https://NOMEUTENTE.github.io/blue-lotus-website/`.

## Struttura

- `index.html` — homepage
- `about.html`, `music.html`, `live.html`, `journal.html`, `media.html`, `contact.html` — pagine interne
- `css/` — stili e responsive design
- `js/content.js` — contenuti modificabili (membri, date, contatti, audio, social)
- `js/main.js` — interazioni e rendering
- `assets/photos/` — fotografie
- `assets/press-kit/` — PDF Artist Profile & Technical Rider

## Aggiornare i contenuti

Per aggiornare testi, formazione, date, link e tracce audio, modifica `js/content.js`. Mantieni la sintassi JavaScript: virgolette, virgole e parentesi sono importanti.

## File audio

La cartella `assets/audio/` contiene un README con i nomi attesi. I file MP3 delle demo e delle registrazioni live non erano inclusi nel pacchetto ricevuto: i player sono predisposti e gestiscono l'assenza dei file mostrando uno stato di attesa. Per attivare l'ascolto, aggiungi i file MP3 con i nomi indicati in `assets/audio/README.txt` e in `js/content.js`.

## Note

- Il sito non usa un processo di compilazione: `index.html` è direttamente nella root ed è pronto per GitHub Pages.
- È presente `.nojekyll` per evitare elaborazioni automatiche non necessarie di GitHub Pages.
- I collegamenti interni e i riferimenti locali agli asset sono stati verificati nel pacchetto.
