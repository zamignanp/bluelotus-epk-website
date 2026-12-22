// ==========================================================================
// BLUE LOTUS — LOGICA DEL SITO E COLLEGAMENTO CONTENUTI (v14)
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
  const C = window.BLUE_LOTUS_CONTENUTI || {};

  // 1. Header allo scroll
  const header = document.getElementById("site-header");
  if (header) {
    const syncHeader = () => header.classList.toggle("is-scrolled", window.scrollY > 36);
    window.addEventListener("scroll", syncHeader, { passive: true });
    syncHeader();
  }

  // 2. Menu mobile
  const toggle = document.querySelector(".menu-toggle");
  const nav = document.querySelector(".main-nav");
  if (toggle && nav) {
    toggle.addEventListener("click", () => {
      const open = nav.classList.toggle("open");
      toggle.setAttribute("aria-expanded", String(open));
    });
    nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => {
      nav.classList.remove("open");
      toggle.setAttribute("aria-expanded", "false");
    }));
  }

  // 3. Animazioni reveal allo scroll
  const prefersReduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const reveals = document.querySelectorAll(".reveal");
  if (prefersReduced || !("IntersectionObserver" in window)) {
    reveals.forEach(el => el.classList.add("is-visible"));
  } else {
    const observer = new IntersectionObserver(entries => {
      entries.forEach(entry => {
        if (entry.isIntersecting) {
          entry.target.classList.add("is-visible");
          observer.unobserve(entry.target);
        }
      });
    }, { threshold: 0.12 });
    reveals.forEach(el => observer.observe(el));
  }

  // 4. Parallasse leggera nella Hero
  if (!prefersReduced) {
    let ticking = false;
    window.addEventListener("scroll", () => {
      if (!ticking) {
        window.requestAnimationFrame(() => {
          const y = window.scrollY;
          if (y < window.innerHeight * 1.2) {
            document.querySelectorAll("[data-parallax]").forEach(el => {
              const factor = parseFloat(el.getAttribute("data-parallax")) || 0.04;
              el.style.transform = `translate3d(0, ${(y * factor).toFixed(1)}px, 0)`;
            });
          }
          ticking = false;
        });
        ticking = true;
      }
    }, { passive: true });
  }

  // 5. Anno corrente nel footer
  document.querySelectorAll("[data-year]").forEach(el => {
    el.textContent = new Date().getFullYear();
  });

  // 6. Email booking & info
  if (C.contatti) {
    document.querySelectorAll("[data-email-booking]").forEach(el => {
      el.textContent = C.contatti.emailBooking;
      el.href = `mailto:${C.contatti.emailBooking}`;
    });
    document.querySelectorAll("[data-email-info]").forEach(el => {
      el.textContent = C.contatti.emailInfo;
      el.href = `mailto:${C.contatti.emailInfo}`;
    });
  }

  // 7. Link social
  if (C.canali) {
    ["instagram", "youtube", "spotify", "bandcamp"].forEach(key => {
      if (C.canali[key]) {
        document.querySelectorAll(`[data-social="${key}"]`).forEach(el => {
          el.href = C.canali[key];
        });
      }
    });
  }

  // 8. Formazione e foto dei 5 componenti
  if (Array.isArray(C.membri) && C.membri.length) {
    const miniStrip = document.getElementById("home-members-strip");
    if (miniStrip) {
      miniStrip.innerHTML = C.membri.map((m, idx) => `
        <div class="member-mini-slot">
          <span>0${idx + 1} — ${m.nome}</span>
          <em>${m.strumento}</em>
        </div>
      `).join("");
    }

    const aboutGrid = document.getElementById("about-members-grid");
    if (aboutGrid) {
      aboutGrid.innerHTML = C.membri.map((m, idx) => `
        <article class="member-card ${m.foto ? "has-photo" : ""}">
          ${m.foto ? `<img class="member-photo" src="${m.foto}" alt="${m.nome}" loading="lazy" onerror="this.remove(); this.parentElement.classList.remove('has-photo');">` : ""}
          <span>0${idx + 1} ✦</span>
          <div class="member-meta">
            <strong>${m.nome}</strong>
            <small>${m.strumento}</small>
          </div>
        </article>
      `).join("");
    }
  }

  // 9. Date Live (pagina Live + anteprima Home)
  const renderEvents = (elId, items) => {
    const el = document.getElementById(elId);
    if (!el || !Array.isArray(items) || !items.length) return;
    el.innerHTML = items.map(ev => `
      <div class="event-row">
        <time>${ev.data}</time>
        <div class="event-main">
          <b>${ev.titolo}</b>
          ${ev.dettagli ? `<span class="event-detail">${ev.dettagli}</span>` : ""}
        </div>
        <span class="event-city">${ev.luogo || ""}</span>
      </div>
    `).join("");
  };

  renderEvents("live-future-list", C.dateLiveFuture);
  renderEvents("live-past-list", C.dateLivePassate);

  const homeFuture = document.getElementById("home-live-future-list");
  if (homeFuture && Array.isArray(C.dateLiveFuture) && C.dateLiveFuture.length) {
    homeFuture.innerHTML = C.dateLiveFuture.map(ev => `
      <div class="live-mini-row">
        <time>${ev.data}</time>
        <div>
          <strong>${ev.titolo}</strong>
          <span>${ev.dettagli} • ${ev.luogo}</span>
        </div>
      </div>
    `).join("");
  }

  // 10. Foto Diario / Dietro il Suono
  if (C.fotoStudio) {
    document.querySelectorAll("[data-studio-photo]").forEach(img => {
      img.src = C.fotoStudio;
    });
  }
  if (C.fotoAncestralita) {
    document.querySelectorAll("[data-ancestralita-photo]").forEach(img => {
      img.src = C.fotoAncestralita;
    });
  }
  if (C.fotoLive) {
    document.querySelectorAll("[data-live-photo]").forEach(img => {
      img.src = C.fotoLive;
    });
  }

  // 11. Player Audio (Demo Studio & Registrazioni Live in Media / EPK)
  const formatTime = sec => {
    if (!Number.isFinite(sec) || sec < 0) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${s < 10 ? "0" : ""}${s}`;
  };

  let activeAudio = null;
  let activeCard = null;
  let activeBtn = null;

  const stopActiveAudio = () => {
    if (activeAudio) {
      activeAudio.pause();
    }
    if (activeCard) activeCard.classList.remove("is-playing");
    if (activeBtn) activeBtn.textContent = "▶";
    activeAudio = null;
    activeCard = null;
    activeBtn = null;
  };

  const renderAudioList = (containerId, tracks) => {
    const container = document.getElementById(containerId);
    if (!container || !Array.isArray(tracks) || !tracks.length) return;

    container.innerHTML = tracks.map((t, idx) => `
      <div class="audio-track-card" data-track-idx="${idx}">
        <div class="audio-track-top">
          <button class="audio-play-btn" type="button" aria-label="Riproduci ${t.titolo}">▶</button>
          <div class="audio-track-meta">
            <strong>${t.numero ? `${t.numero} — ` : ""}${t.titolo}</strong>
            <span class="audio-sub">${t.sottotitolo || ""}</span>
          </div>
          <span class="audio-time">0:00</span>
        </div>
        <div class="audio-progress-wrap">
          <input class="audio-progress" type="range" min="0" max="100" value="0" step="0.1" aria-label="Avanzamento ${t.titolo}">
        </div>
        <audio preload="metadata" src="${t.file}"></audio>
      </div>
    `).join("");

    container.querySelectorAll(".audio-track-card").forEach(card => {
      const audio = card.querySelector("audio");
      const btn = card.querySelector(".audio-play-btn");
      const slider = card.querySelector(".audio-progress");
      const timeEl = card.querySelector(".audio-time");
      const subEl = card.querySelector(".audio-sub");

      audio.addEventListener("loadedmetadata", () => {
        timeEl.textContent = formatTime(audio.duration);
      });

      audio.addEventListener("error", () => {
        btn.disabled = true;
        slider.disabled = true;
        timeEl.textContent = "DEMO IN ARRIVO";
        if (subEl && !subEl.dataset.missingMarked) {
          subEl.dataset.missingMarked = "1";
          subEl.textContent = `File audio pronto per l'inserimento (${audio.getAttribute("src")})`;
        }
      });

      btn.addEventListener("click", () => {
        if (activeAudio === audio) {
          stopActiveAudio();
          return;
        }
        stopActiveAudio();
        audio.play().then(() => {
          activeAudio = audio;
          activeCard = card;
          activeBtn = btn;
          card.classList.add("is-playing");
          btn.textContent = "❚❚";
        }).catch(() => {});
      });

      audio.addEventListener("timeupdate", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          slider.value = ((audio.currentTime / audio.duration) * 100).toFixed(1);
          timeEl.textContent = `${formatTime(audio.currentTime)} / ${formatTime(audio.duration)}`;
        }
      });

      slider.addEventListener("input", () => {
        if (Number.isFinite(audio.duration) && audio.duration > 0) {
          audio.currentTime = (parseFloat(slider.value) / 100) * audio.duration;
        }
      });

      audio.addEventListener("ended", () => {
        slider.value = "0";
        timeEl.textContent = formatTime(audio.duration);
        stopActiveAudio();
      });
    });
  };

  renderAudioList("epk-demo-player-list", C.demoAudio);
  renderAudioList("epk-live-player-list", C.registrazioniLive);
});
