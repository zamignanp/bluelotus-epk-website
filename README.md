# BLUE LOTUS — Sito Ufficiale (Aggiornamento v14)

Versione **v14**:
- **Tipografia email coerente**: ripristinato il carattere editoriale del sito (`Cormorant Garamond`) per `0bluelotus.band@gmail.com` nel footer e nella pagina Contatti, eliminando il font monospace fuori stile.
- **Player Audio nella pagina Media / EPK (`media.html`)**: aggiunta una sezione dedicata all'ascolto divisa in **Demo Studio** (4 tracce di *«Ormai va bene così»*) e **Registrazioni Live** (spazio pronto per una o più registrazioni dal vivo).

## Come inserire i file audio (Demo e Live)
1. Copia i file audio nella cartella `assets/audio/`:
   - Demo studio: `ti-aspetto.mp3`, `echoes.mp3`, `koghoput.mp3`, `zunami.mp3`
   - Registrazioni live: `live-01.mp3`, `live-02.mp3` (puoi aggiungerne quante ne vuoi in `js/content.js` sotto `registrazioniLive`)
2. Finché il file `.mp3` non viene caricato nella cartella, il player mostra automaticamente lo stato *"DEMO IN ARRIVO"* senza errori.
