const enter = document.getElementById("enter");
const audio = document.getElementById("audio");
const volumeInput = document.getElementById("volume");
const muteBtn = document.getElementById("mute-btn");
const playBtns = [document.getElementById("play-btn"), document.getElementById("l-play-btn")];
const prevBtns = [document.getElementById("prev-btn"), document.getElementById("l-prev-btn")];
const nextBtns = [document.getElementById("next-btn"), document.getElementById("l-next-btn")];
const progressInputs = [document.getElementById("music-progress"), document.getElementById("l-progress")];
const timeCurrents = [document.getElementById("time-current"), document.getElementById("l-time-current")];
const timeTotals = [document.getElementById("time-total"), document.getElementById("l-time-total")];
const trackNames = [document.getElementById("track-name"), document.getElementById("lyrics-track-name")];
const eqBars = document.getElementById("eq-bars");

(function createStars() {
    const space = document.getElementById("space");
    if (!space) return;
    const frag = document.createDocumentFragment();
    for (let i = 0; i < 65; i++) {
        const s = document.createElement("span");
        s.className = "star";
        s.style.left = `${Math.random() * 100}%`;
        s.style.top = `${Math.random() * 100}%`;
        s.style.setProperty("--op", (0.15 + Math.random() * 0.45).toFixed(2));
        frag.appendChild(s);
    }
    space.appendChild(frag);
})();

enter?.addEventListener("click", () => {
    enter.classList.add("is-leaving");
    audio.play().catch(() => {});
});

const canvas = document.getElementById("trail-canvas");
const ctx = canvas ? canvas.getContext("2d") : null;
const sparks = [];
let lastX = null;
let lastY = null;

function resizeCanvas() {
    if (!canvas) return;
    canvas.width = window.innerWidth;
    canvas.height = window.innerHeight;
}
resizeCanvas();
window.addEventListener("resize", resizeCanvas);

function spawnSparks(x, y, count) {
    for (let i = 0; i < count; i++) {
        sparks.push({
            x: x + (Math.random() - 0.5) * 4,
            y: y + (Math.random() - 0.5) * 4,
            vx: (Math.random() - 0.5) * 0.9,
            vy: (Math.random() - 0.5) * 0.9 + 0.35,
            size: Math.random() * 1.6 + 0.7,
            alpha: 1,
            decay: Math.random() * 0.008 + 0.006
        });
    }
    if (sparks.length > 650) sparks.splice(0, sparks.length - 650);
}

window.addEventListener("mousemove", (e) => {
    const x = e.clientX;
    const y = e.clientY;
    if (lastX === null || lastY === null) {
        lastX = x;
        lastY = y;
        spawnSparks(x, y, 2);
        return;
    }
    const dx = x - lastX;
    const dy = y - lastY;
    const dist = Math.hypot(dx, dy);
    const step = 3;
    if (dist >= step) {
        const steps = Math.min(Math.floor(dist / step), 18);
        for (let i = 1; i <= steps; i++) {
            const t = i / steps;
            spawnSparks(lastX + dx * t, lastY + dy * t, 1);
        }
        lastX = x;
        lastY = y;
    }
});

function animateTrail() {
    if (!ctx || !canvas) return;
    ctx.clearRect(0, 0, canvas.width, canvas.height);
    for (let i = sparks.length - 1; i >= 0; i--) {
        const s = sparks[i];
        s.x += s.vx;
        s.y += s.vy;
        s.alpha -= s.decay;
        if (s.alpha <= 0) {
            sparks.splice(i, 1);
            continue;
        }
        ctx.fillStyle = `rgba(255, 255, 255, ${s.alpha})`;
        ctx.shadowColor = "rgba(255, 255, 255, 0.9)";
        ctx.shadowBlur = 6;
        ctx.beginPath();
        ctx.arc(s.x, s.y, s.size, 0, Math.PI * 2);
        ctx.fill();
    }
    ctx.shadowBlur = 0;
    requestAnimationFrame(animateTrail);
}
animateTrail();

const tiltWrap = document.getElementById("tilt-wrap");
if (tiltWrap && window.matchMedia("(pointer: fine)").matches) {
    document.addEventListener("pointermove", (e) => {
        const rect = tiltWrap.getBoundingClientRect();
        const dx = (e.clientX - (rect.left + rect.width / 2)) / (window.innerWidth / 2);
        const dy = (e.clientY - (rect.top + rect.height / 2)) / (window.innerHeight / 2);
        tiltWrap.style.transform = `perspective(900px) rotateY(${dx * 10.5}deg) rotateX(${-dy * 10.5}deg)`;
    });
}

const bioLines = Array.isArray(CONFIG.profile.lines) && CONFIG.profile.lines.length
    ? CONFIG.profile.lines
    : ["founder of mjal.lol"];
const twEl = document.getElementById("typewriter");
let lineIdx = 0, charIdx = 0, deleting = false;

function typeLoop() {
    if (!twEl) return;
    const current = bioLines[lineIdx];
    if (!deleting) {
        charIdx++;
        twEl.textContent = current.slice(0, charIdx);
        if (charIdx === current.length) {
            deleting = true;
            setTimeout(typeLoop, 1700);
            return;
        }
        setTimeout(typeLoop, 85);
    } else {
        charIdx--;
        twEl.textContent = current.slice(0, charIdx);
        if (charIdx === 0) {
            deleting = false;
            lineIdx = (lineIdx + 1) % bioLines.length;
            setTimeout(typeLoop, 300);
            return;
        }
        setTimeout(typeLoop, 38);
    }
}
typeLoop();

const SOCIAL_ICONS = {
    tiktok: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M19.59 6.69a4.83 4.83 0 0 1-3.77-4.25V2h-3.45v13.67a2.89 2.89 0 0 1-5.2 1.74 2.89 2.89 0 0 1 2.31-4.64 2.93 2.93 0 0 1 .88.13V9.4a6.84 6.84 0 0 0-1-.05A6.33 6.33 0 0 0 5 20.1a6.34 6.34 0 0 0 10.86-4.43v-7a8.16 8.16 0 0 0 4.77 1.52v-3.4a4.85 4.85 0 0 1-1-.1z"/></svg>`,
    instagram: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="2" width="20" height="20" rx="5" ry="5"/><path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z"/><line x1="17.5" y1="6.5" x2="17.51" y2="6.5"/></svg>`,
    steam: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M11.979 0C5.678 0 .511 4.86.022 11.037l6.432 2.658c.545-.371 1.203-.59 1.912-.59.063 0 .125.004.188.006l2.861-4.142V8.91c0-2.495 2.028-4.524 4.524-4.524 2.494 0 4.524 2.031 4.524 4.527s-2.03 4.525-4.524 4.525h-.105l-4.076 2.911c0 .052.004.105.004.159 0 1.875-1.515 3.396-3.39 3.396-1.635 0-3.016-1.173-3.331-2.727L.436 15.27C1.862 20.307 6.486 24 11.979 24c6.627 0 11.999-5.373 11.999-12S18.605 0 11.979 0z"/></svg>`,
    roblox: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M5.164 0L.16 18.928 18.836 24 23.84 5.072 5.164 0zm8.747 14.373l-4.46-1.189 1.189-4.46 4.46 1.189-1.189 4.46z"/></svg>`,
    namemc: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M3 3h18v18H3V3zm4 4v10h2.5v-5.8L14.5 17H17V7h-2.5v5.8L9.5 7H7z"/></svg>`,
    "guns.lol": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="9"/><path d="M12 3v4M12 17v4M3 12h4M17 12h4"/><circle cx="12" cy="12" r="2" fill="currentColor"/></svg>`,
    default: `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M10 13a5 5 0 0 0 7.54.54l3-3a5 5 0 0 0-7.07-7.07l-1.72 1.71"/><path d="M14 11a5 5 0 0 0-7.54-.54l-3 3a5 5 0 0 0 7.07 7.07l1.71-1.71"/></svg>`
};

const socialsRow = document.getElementById("socials-row");
if (socialsRow && Array.isArray(CONFIG.links)) {
    CONFIG.links.forEach((item) => {
        if (!item?.url || !/^https:\/\//i.test(item.url)) return;
        const key = (item.label || "").toLowerCase();
        const a = document.createElement("a");
        a.className = "social-icon-btn";
        a.href = item.url;
        a.target = "_blank";
        a.rel = "noopener noreferrer";
        a.setAttribute("aria-label", item.label);
        a.setAttribute("data-tip", item.label);
        a.innerHTML = SOCIAL_ICONS[key] || SOCIAL_ICONS.default;
        socialsRow.appendChild(a);
    });
}

function updateClock() {
    const el = document.getElementById("clock-pl");
    if (el) el.textContent = new Date().toLocaleTimeString("pl-PL", { timeZone: "Europe/Warsaw" });
}
updateClock();
setInterval(updateClock, 1000);

const statusColors = { online: "#54c996", idle: "#e6b85c", dnd: "#ff7a84", offline: "#6b7280" };

async function loadDiscord() {
    if (document.hidden || !CONFIG.discord.userId) return;
    try {
        const res = await fetch(`https://api.lanyard.rest/v1/users/${CONFIG.discord.userId}`);
        if (!res.ok) throw new Error();
        const json = await res.json();
        if (!json.success) throw new Error();
        const d = json.data;

        document.getElementById("dc-name").textContent = d.discord_user.username;
        if (d.discord_user.avatar) {
            document.getElementById("dc-avatar").src = `https://cdn.discordapp.com/avatars/${d.discord_user.id}/${d.discord_user.avatar}.png?size=256`;
        }
        document.getElementById("dc-status").style.background = statusColors[d.discord_status] || statusColors.offline;

        const spotify = d.activities.find((a) => a.name === "Spotify");
        const game = d.activities.find((a) => a.type === 0 && a.name !== "Spotify");
        const custom = d.activities.find((a) => a.type === 4 && a.state);

        const actEl = document.getElementById("dc-activity");
        if (spotify && spotify.timestamps) {
            const { start, end } = spotify.timestamps;
            const pct = Math.min(100, Math.max(0, ((Date.now() - start) / (end - start)) * 100));
            actEl.innerHTML = `♫ ${spotify.details || "Spotify"}<div class="dc-progress"><i style="width:${pct.toFixed(1)}%"></i></div>`;
        } else if (game) {
            actEl.textContent = `Playing ${game.name}`;
        } else if (custom) {
            actEl.textContent = custom.state;
        } else {
            actEl.textContent = "Currently doing nothing";
        }
    } catch {
        document.getElementById("dc-activity").textContent = "presence unavailable";
    }
}
loadDiscord();
setInterval(loadDiscord, 10000);

const lyricsTrack = document.getElementById("lyrics-track");
let lyricButtons = [];
let currentLyrics = [];
let activeLyricIdx = -1;

function parseLRC(lrcText) {
    const lines = [];
    const regex = /\[(\d{2}):(\d{2})(?:\.(\d{2,3}))?\](.*)/;
    for (const raw of lrcText.split(/\r?\n/)) {
        const m = regex.exec(raw);
        if (!m) continue;
        const min = Number(m[1]);
        const sec = Number(m[2]);
        const ms = m[3] ? Number(m[3].padEnd(3, "0")) : 0;
        const t = min * 60 + sec + ms / 1000;
        const text = m[4].trim();
        if (text) lines.push({ t, text });
    }
    return lines;
}

function setLyricsLines(lines) {
    if (!lyricsTrack) return;
    lyricsTrack.innerHTML = "";
    lyricButtons = [];
    activeLyricIdx = -1;
    currentLyrics = lines;

    lines.forEach((line) => {
        const btn = document.createElement("button");
        btn.type = "button";
        btn.className = "lyric-line";
        btn.textContent = line.text;
        btn.addEventListener("click", () => {
            if (Number.isFinite(audio.duration)) audio.currentTime = Math.min(line.t, audio.duration);
        });
        lyricsTrack.appendChild(btn);
        lyricButtons.push(btn);
    });
    syncLyrics(audio.currentTime || 0);
}

async function fetchSyncedLyrics(song) {
    setLyricsLines([{ t: 0, text: "Loading lyrics…" }]);
    const artist = (song.artist || "").trim();
    const title = (song.title || "").trim();

    function applyHit(hit) {
        if (!hit) return false;
        if (hit.syncedLyrics) {
            const parsed = parseLRC(hit.syncedLyrics);
            if (parsed.length) {
                setLyricsLines(parsed);
                return true;
            }
        }
        if (hit.plainLyrics) {
            const lines = hit.plainLyrics
                .split(/\r?\n/)
                .map((s) => s.trim())
                .filter(Boolean)
                .map((text, i) => ({ t: i * 4, text }));
            if (lines.length) {
                setLyricsLines(lines);
                return true;
            }
        }
        return false;
    }

    try {
        if (song.lrclibId) {
            const idRes = await fetch(`https://lrclib.net/api/get/${encodeURIComponent(song.lrclibId)}`, { cache: "no-store" });
            if (idRes.ok) {
                const idData = await idRes.json();
                if (applyHit(idData)) return;
            }
        }

        if (title && artist && artist.toLowerCase() !== "btvd") {
            const params = new URLSearchParams({ track_name: title, artist_name: artist });
            if (Number.isFinite(audio.duration) && audio.duration > 0) {
                params.set("duration", String(Math.round(audio.duration)));
            }
            const getRes = await fetch(`https://lrclib.net/api/get?${params.toString()}`, { cache: "no-store" });
            if (getRes.ok) {
                const getData = await getRes.json();
                if (applyHit(getData)) return;
            }
        }

        const q = encodeURIComponent(`${artist} ${title}`.trim());
        const res = await fetch(`https://lrclib.net/api/search?q=${q}`, { cache: "no-store" });
        if (!res.ok) throw new Error("HTTP " + res.status);
        const data = await res.json();
        if (Array.isArray(data)) {
            const syncedHit = data.find((x) => x && x.syncedLyrics);
            if (applyHit(syncedHit)) return;
            const plainHit = data.find((x) => x && x.plainLyrics);
            if (applyHit(plainHit)) return;
        }
        if (song.lrcUrl) {
            try {
                const lrcRes = await fetch(encodeURI(song.lrcUrl), { cache: "no-store" });
                if (lrcRes.ok) {
                    const lrcText = await lrcRes.text();
                    const parsed = parseLRC(lrcText);
                    if (parsed.length) {
                        setLyricsLines(parsed);
                        return;
                    }
                }
            } catch {}
        }
        setLyricsLines([{ t: 0, text: "No lyrics available for this track." }]);
    } catch {
        if (song.lrcUrl) {
            try {
                const lrcRes = await fetch(encodeURI(song.lrcUrl), { cache: "no-store" });
                if (lrcRes.ok) {
                    const lrcText = await lrcRes.text();
                    const parsed = parseLRC(lrcText);
                    if (parsed.length) {
                        setLyricsLines(parsed);
                        return;
                    }
                }
            } catch {}
        }
        setLyricsLines([{ t: 0, text: "Lyrics unavailable (API timeout / limit)." }]);
    }
}

function syncLyrics(currentTime) {
    if (!lyricButtons.length || !lyricsTrack || !currentLyrics.length) return;
    let idx = 0;
    for (let i = 0; i < currentLyrics.length; i++) {
        if (currentTime >= currentLyrics[i].t) idx = i;
    }

    const line = currentLyrics[idx];
    const nextStart = currentLyrics[idx + 1]?.t ?? (line.t + 5);
    const dur = Math.max(0.5, nextStart - line.t);
    const pct = currentTime <= 0.1 ? 0 : Math.max(0, Math.min(100, ((currentTime - line.t) / dur) * 100));

    if (idx !== activeLyricIdx) {
        activeLyricIdx = idx;
        lyricButtons.forEach((btn, i) => {
            btn.classList.toggle("is-active", i === idx);
            btn.classList.toggle("is-near", Math.abs(i - idx) === 1);
            if (i < idx) btn.style.setProperty("--line-pct", "100%");
            else if (i > idx) btn.style.setProperty("--line-pct", "0%");
        });
        const activeBtn = lyricButtons[idx];
        const offset = activeBtn.offsetTop + activeBtn.offsetHeight / 2;
        lyricsTrack.style.transform = `translate3d(0, -${offset}px, 0)`;
    }

    lyricButtons[idx].style.setProperty("--line-pct", `${pct.toFixed(1)}%`);
}

let musicIndex = Math.floor(Math.random() * (CONFIG.playlist?.length || 1));

function fmtTime(sec) {
    if (!Number.isFinite(sec)) return "0:00";
    const m = Math.floor(sec / 60);
    const s = Math.floor(sec % 60);
    return `${m}:${String(s).padStart(2, "0")}`;
}

function updateRangeFill(el, pct) {
    el.style.background = `linear-gradient(to right, #ffffff 0%, #ffffff ${pct}%, rgba(255,255,255,0.16) ${pct}%, rgba(255,255,255,0.16) 100%)`;
}

function loadTrack() {
    const song = CONFIG.playlist[musicIndex];
    audio.pause();
    audio.src = song.url;
    audio.load();
    const displayTitle = song.artist && song.artist !== "btvd" ? `${song.artist} - ${song.title}` : song.title;
    trackNames.forEach((el) => { if (el) el.textContent = displayTitle; });
    progressInputs.forEach((el) => { if (el) { el.value = 0; updateRangeFill(el, 0); } });

    const bg = document.getElementById("lyrics-bg");
    const cover = document.getElementById("lyrics-cover");
    const coverUrl = song.cover || "assets/pfp.jpg";
    if (cover) cover.src = coverUrl;
    if (bg) bg.style.backgroundImage = `url("${coverUrl}")`;
    fetchSyncedLyrics(song);
}

playBtns.forEach((btn) => btn?.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
}));

nextBtns.forEach((btn) => btn?.addEventListener("click", () => {
    switchTrackWithCrossfade((musicIndex + 1) % CONFIG.playlist.length);
}));


/* --- v56: Smooth ~0.5s crossfade between tracks --- */
let fadeToken = 0;
function getTargetVolume() {
    if (audio.muted) return 0;
    const v = volumeInput ? Number(volumeInput.value) : 0.35;
    return Number.isFinite(v) ? Math.min(1, Math.max(0, v)) : 0.35;
}
function switchTrackWithCrossfade(newIndex) {
    const token = ++fadeToken;
    const targetVol = getTargetVolume();
    const fadeOutMs = 240;
    const fadeInMs = 260;
    const steps = 10;

    if (audio.paused || targetVol === 0) {
        musicIndex = newIndex;
        loadTrack();
        audio.volume = targetVol;
        audio.play().catch(() => {});
        return;
    }

    const startVol = audio.volume;
    let step = 0;
    const outTimer = setInterval(() => {
        if (token !== fadeToken) { clearInterval(outTimer); return; }
        step++;
        audio.volume = Math.max(0, startVol * (1 - step / steps));
        if (step >= steps) {
            clearInterval(outTimer);
            musicIndex = newIndex;
            loadTrack();
            audio.volume = 0;
            audio.play().then(() => {
                let inStep = 0;
                const inTimer = setInterval(() => {
                    if (token !== fadeToken) { clearInterval(inTimer); return; }
                    inStep++;
                    audio.volume = Math.min(targetVol, targetVol * (inStep / steps));
                    if (inStep >= steps) clearInterval(inTimer);
                }, fadeInMs / steps);
            }).catch(() => { audio.volume = targetVol; });
        }
    }, fadeOutMs / steps);
}

prevBtns.forEach((btn) => btn?.addEventListener("click", () => {
    switchTrackWithCrossfade((musicIndex - 1 + CONFIG.playlist.length) % CONFIG.playlist.length);
}));

audio.addEventListener("play", () => {
    playBtns.forEach((b) => b?.classList.add("is-playing"));
    eqBars?.classList.add("is-playing");
});
audio.addEventListener("pause", () => {
    playBtns.forEach((b) => b?.classList.remove("is-playing"));
    eqBars?.classList.remove("is-playing");
});
audio.addEventListener("ended", () => nextBtns[0]?.click());

audio.addEventListener("timeupdate", () => {
    const dur = Number.isFinite(audio.duration) ? audio.duration : 0;
    const cur = Number.isFinite(audio.currentTime) ? audio.currentTime : 0;
    const pct = dur ? (cur / dur) * 100 : 0;
    progressInputs.forEach((el) => {
        if (el) { el.max = String(dur); el.value = String(cur); updateRangeFill(el, pct); }
    });
    timeCurrents.forEach((el) => { if (el) el.textContent = fmtTime(cur); });
    timeTotals.forEach((el) => { if (el) el.textContent = fmtTime(dur); });
});

function lyricsLoop() {
    if (!audio.paused && Number.isFinite(audio.currentTime)) syncLyrics(audio.currentTime);
    requestAnimationFrame(lyricsLoop);
}
requestAnimationFrame(lyricsLoop);

progressInputs.forEach((el) => el?.addEventListener("input", () => {
    if (Number.isFinite(audio.duration)) {
        audio.currentTime = Number(el.value);
        syncLyrics(audio.currentTime);
    }
}));

const savedVol = localStorage.getItem("btvd_volume");
audio.volume = savedVol !== null ? Number(savedVol) : 0.4;
volumeInput.value = String(audio.volume);
updateRangeFill(volumeInput, audio.volume * 100);

function syncMuteIcon() {
    const muted = audio.muted || audio.volume === 0;
    document.getElementById("vol-icon-on").hidden = muted;
    document.getElementById("vol-icon-off").hidden = !muted;
}
syncMuteIcon();

volumeInput.addEventListener("input", () => {
    audio.muted = false;
    audio.volume = Number(volumeInput.value);
    localStorage.setItem("btvd_volume", String(audio.volume));
    updateRangeFill(volumeInput, audio.volume * 100);
    syncMuteIcon();
});

muteBtn?.addEventListener("click", () => {
    audio.muted = !audio.muted;
    syncMuteIcon();
});

loadTrack();

const pager = document.getElementById("pager");
const dotButtons = document.querySelectorAll(".section-dots button");
let currentPage = 0;
let pageLock = false;

function goToPage(idx) {
    currentPage = Math.max(0, Math.min(3, idx));
    if (pager) pager.style.transform = `translate3d(0, -${currentPage * 100}dvh, 0)`;
    dotButtons.forEach((b, i) => b.classList.toggle("is-active", i === currentPage));
}

window.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) < 12 || pageLock) return;
    pageLock = true;
    if (e.deltaY > 0 && currentPage < 3) goToPage(currentPage + 1);
    else if (e.deltaY < 0 && currentPage > 0) goToPage(currentPage - 1);
    setTimeout(() => { pageLock = false; }, 750);
}, { passive: true });

document.getElementById("scroll-down-btn")?.addEventListener("click", () => goToPage(1));
document.getElementById("back-top-btn")?.addEventListener("click", () => goToPage(0));
dotButtons.forEach((btn) => btn.addEventListener("click", () => goToPage(Number(btn.dataset.page))));

(function updateViews() {
    const viewsEl = document.getElementById("views-count");
    if (!viewsEl) return;
    const raw = (CONFIG && CONFIG.views && CONFIG.views.staticCount) ?? 39141;
    const count = Number(raw);
    viewsEl.textContent = Number.isFinite(count) ? count.toLocaleString("en-US") : "39,141";
})();
document.querySelectorAll(".crypto-pill").forEach((btn) => {
    btn.addEventListener("click", async () => {
        const addr = btn.dataset.addr || "";
        if (!addr) return;
        try {
            await navigator.clipboard.writeText(addr);
        } catch {
            const ta = document.createElement("textarea");
            ta.value = addr;
            document.body.appendChild(ta);
            ta.select();
            document.execCommand("copy");
            ta.remove();
        }
        const prev = btn.dataset.tip;
        btn.dataset.tip = "Copied!";
        setTimeout(() => { btn.dataset.tip = prev; }, 1400);
    });
});

(function () {
  const TARGET_DIGEST = "e30afd78f61af67ccf40f98b339252685dd3a5694de597f611833fa51747b99c";
  const STORAGE_KEY = "mjal_vault_ok";
  const card = document.getElementById("access-card");
  const gate = document.getElementById("access-gate");
  const vault = document.getElementById("access-vault");
  const form = document.getElementById("access-form");
  const input = document.getElementById("access-input");
  const status = document.getElementById("access-status");
  const lockBtn = document.getElementById("access-lock");
  if (!card || !gate || !vault || !form || !input) return;

  async function sha256Hex(value) {
    const buf = await crypto.subtle.digest("SHA-256", new TextEncoder().encode(value));
    return Array.from(new Uint8Array(buf)).map((b) => b.toString(16).padStart(2, "0")).join("");
  }

  function setUnlocked(state) {
    gate.hidden = state;
    vault.hidden = !state;
    if (state) sessionStorage.setItem(STORAGE_KEY, "1");
    else sessionStorage.removeItem(STORAGE_KEY);
  }

  if (sessionStorage.getItem(STORAGE_KEY) === "1") setUnlocked(true);

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const candidate = input.value.trim().toLowerCase();
    const digest = await sha256Hex(candidate);
    if (digest === TARGET_DIGEST) {
      status.textContent = "";
      input.value = "";
      setUnlocked(true);
    } else {
      status.textContent = "Invalid invite code";
      card.classList.remove("shake");
      void card.offsetWidth;
      card.classList.add("shake");
      setTimeout(() => card.classList.remove("shake"), 520);
    }
  });

  lockBtn?.addEventListener("click", () => {
    status.textContent = "";
    setUnlocked(false);
  });

  vault.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", async () => {
      const text = el.getAttribute("data-copy") || "";
      const label = el.querySelector("span");
      try { await navigator.clipboard.writeText(text); } catch {}
      if (label) {
        const prev = label.textContent;
        label.textContent = "Copied";
        setTimeout(() => { label.textContent = prev; }, 1200);
      }
    });
  });
})();

(function () {
  const base = "@";
  const word = "btvd";
  const full = base + word;
  let i = full.length;
  let deleting = true;
  let pause = 14;

  function tick() {
    if (pause > 0) {
      pause--;
      setTimeout(tick, 140);
      return;
    }
    if (deleting) {
      i--;
      document.title = i <= base.length ? base : full.slice(0, i);
      if (i <= base.length) {
        deleting = false;
        pause = 8;
        setTimeout(tick, 220);
      } else {
        setTimeout(tick, 150);
      }
    } else {
      i++;
      document.title = full.slice(0, i);
      if (i >= full.length) {
        deleting = true;
        pause = 18;
        setTimeout(tick, 260);
      } else {
        setTimeout(tick, 190);
      }
    }
  }
  tick();
})();

(function () {
  let startY = null;
  window.addEventListener("touchstart", (e) => {
    if (e.touches && e.touches.length === 1) startY = e.touches[0].clientY;
  }, { passive: true });
  window.addEventListener("touchend", (e) => {
    if (startY === null || !e.changedTouches || !e.changedTouches.length) return;
    const dy = startY - e.changedTouches[0].clientY;
    startY = null;
    if (Math.abs(dy) < 48) return;
    const active = document.querySelector(".section-dots button.is-active");
    const cur = active ? Number(active.dataset.page || "0") : 0;
    const next = dy > 0 ? Math.min(3, cur + 1) : Math.max(0, cur - 1);
    const target = document.querySelector(`.section-dots button[data-page="${next}"]`);
    if (target) target.click();
  }, { passive: true });
})();

(function () {
  const isTouch = window.matchMedia("(pointer: coarse)").matches || "ontouchstart" in window;
  if (!isTouch) return;

  const canvas = document.getElementById("trail-canvas");
  const ctx = canvas ? canvas.getContext("2d") : null;
  if (!canvas || !ctx) return;

  function spawnTouch(x, y) {
    for (let i = 0; i < 5; i++) {
      const ev = new MouseEvent("mousemove", {
        clientX: x + (Math.random() - 0.5) * 14,
        clientY: y + (Math.random() - 0.5) * 14,
        bubbles: false
      });
      window.dispatchEvent(ev);
    }
  }

  window.addEventListener("touchmove", (e) => {
    if (e.touches && e.touches[0]) {
      spawnTouch(e.touches[0].clientX, e.touches[0].clientY);
    }
  }, { passive: true });
})();
/* --- v54: Obsessed back button --- */
document.getElementById("obs-back-top")?.addEventListener("click", () => goToPage(0));

/* --- v54: Subtle falling snow --- */
(function initSnow() {
    const snowCanvas = document.getElementById("snow-canvas");
    if (!snowCanvas) return;
    const sCtx = snowCanvas.getContext("2d");
    const flakes = [];
    const COUNT = window.innerWidth < 640 ? 28 : 48;

    function resizeSnow() {
        snowCanvas.width = window.innerWidth;
        snowCanvas.height = window.innerHeight;
    }
    resizeSnow();
    window.addEventListener("resize", resizeSnow);

    for (let i = 0; i < COUNT; i++) {
        flakes.push({
            x: Math.random() * window.innerWidth,
            y: Math.random() * window.innerHeight,
            r: Math.random() * 1.4 + 0.5,
            vy: Math.random() * 0.45 + 0.2,
            vx: (Math.random() - 0.5) * 0.22,
            a: Math.random() * 0.4 + 0.15
        });
    }

    function drawSnow() {
        sCtx.clearRect(0, 0, snowCanvas.width, snowCanvas.height);
        for (const f of flakes) {
            f.y += f.vy;
            f.x += f.vx;
            if (f.y > snowCanvas.height + 4) {
                f.y = -4;
                f.x = Math.random() * snowCanvas.width;
            }
            if (f.x < -4) f.x = snowCanvas.width + 4;
            if (f.x > snowCanvas.width + 4) f.x = -4;
            sCtx.fillStyle = `rgba(255, 255, 255, ${f.a})`;
            sCtx.beginPath();
            sCtx.arc(f.x, f.y, f.r, 0, Math.PI * 2);
            sCtx.fill();
        }
        requestAnimationFrame(drawSnow);
    }
    drawSnow();
})();

/* --- v54: Vault session uptime timer --- */
(function initVaultUptime() {
    const startTime = Date.now();
    const el = document.getElementById("vault-uptime");
    if (!el) return;
    function tickUptime() {
        const sec = Math.floor((Date.now() - startTime) / 1000);
        const m = String(Math.floor(sec / 60)).padStart(2, "0");
        const s = String(sec % 60).padStart(2, "0");
        el.textContent = `here for ${m}:${s}`;
    }
    tickUptime();
    setInterval(tickUptime, 1000);
})();

/* --- v54: Live SOL / ETH prices inside Vault --- */
(function initVaultPrices() {
    const solEl = document.getElementById("price-sol");
    const ethEl = document.getElementById("price-eth");
    if (!solEl || !ethEl) return;
    async function fetchPrices() {
        try {
            const res = await fetch("https://api.coingecko.com/api/v3/simple/price?ids=solana,ethereum&vs_currencies=usd");
            if (!res.ok) return;
            const data = await res.json();
            if (data.solana?.usd) solEl.textContent = `$${data.solana.usd.toFixed(2)}`;
            if (data.ethereum?.usd) ethEl.textContent = `$${Math.round(data.ethereum.usd).toLocaleString("en-US")}`;
        } catch {}
    }
    fetchPrices();
    setInterval(fetchPrices, 60000);
})();

/* --- v54: Toast notification --- */
const toastEl = document.createElement("div");
toastEl.className = "toast";
document.body.appendChild(toastEl);
let toastTimer;
function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("is-visible");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove("is-visible"), 2000);
}

document.querySelectorAll(".crypto-pill, .vault-item[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const isSol = (btn.dataset.tip || "").toLowerCase().includes("sol") || btn.textContent.toLowerCase().includes("sol");
        const isEth = (btn.dataset.tip || "").toLowerCase().includes("eth") || btn.textContent.toLowerCase().includes("eth");
        if (isSol) showToast("Copied SOL address");
        else if (isEth) showToast("Copied ETH address");
        else showToast("Copied to clipboard");
    });
});

/* --- v54: Live Audio Visualizer (Web Audio API) --- */
(function initLiveVisualizer() {
    let ctx, analyser, data, started = false;
    const card = document.getElementById("profile-card");
    const bars = eqBars ? eqBars.querySelectorAll("i") : [];

    function setup() {
        if (started) return;
        try {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (!AC) return;
            ctx = new AC();
            const src = ctx.createMediaElementSource(audio);
            analyser = ctx.createAnalyser();
            analyser.fftSize = 64;
            src.connect(analyser);
            analyser.connect(ctx.destination);
            data = new Uint8Array(analyser.frequencyBinCount);
            started = true;
            tick();
        } catch {}
    }

    function tick() {
        requestAnimationFrame(tick);
        if (!analyser || audio.paused) return;
        analyser.getByteFrequencyData(data);
        const bass = (data[0] + data[1] + data[2]) / 3;
        bars.forEach((b, i) => {
            const v = data[i * 2 + 1] || 0;
            b.style.transform = `scaleY(${Math.max(0.3, (v / 255) * 1.4).toFixed(2)})`;
        });
        if (card) {
            const glow = (22 + (bass / 255) * 26).toFixed(0);
            const alpha = (0.12 + (bass / 255) * 0.24).toFixed(2);
            card.style.boxShadow = `0 18px 48px rgba(0,0,0,.48), 0 0 ${glow}px rgba(255,255,255,${alpha})`;
        }
    }

    audio.addEventListener("play", () => {
        if (!started) setup();
        if (ctx && ctx.state === "suspended") ctx.resume().catch(() => {});
    });
})();
/* --- v56: Block right-click on images/videos + block drag-and-drop --- */
document.addEventListener("contextmenu", (e) => {
    if (e.target && (e.target.tagName === "IMG" || e.target.tagName === "VIDEO")) {
        e.preventDefault();
    }
});
document.addEventListener("dragstart", (e) => {
    if (e.target && ["IMG", "VIDEO", "A"].includes(e.target.tagName)) {
        e.preventDefault();
    }
});

/* --- v56: Click Discord widget to copy Discord ID --- */
(function initDiscordCopy() {
    const dcWidget = document.getElementById("discord-widget");
    if (!dcWidget) return;
    const copyId = async () => {
        const id = CONFIG.discord?.userId || "";
        if (!id) return;
        try {
            await navigator.clipboard.writeText(id);
            showToast("Copied Discord ID!");
        } catch {
            showToast(id);
        }
    };
    dcWidget.addEventListener("click", copyId);
    dcWidget.addEventListener("keydown", (e) => {
        if (e.key === "Enter" || e.key === " ") {
            e.preventDefault();
            copyId();
        }
    });
})();

/* --- v56: Auto-pause background video & change tab title when away --- */
(function initVisibilityEffects() {
    const bgVid = document.getElementById("bg-reel-video");
    const originalTitle = document.title || "btvd";
    document.addEventListener("visibilitychange", () => {
        if (document.hidden) {
            if (bgVid && !bgVid.paused) bgVid.pause();
            document.title = "btvd — come back";
        } else {
            if (bgVid && bgVid.paused) bgVid.play().catch(() => {});
            document.title = originalTitle;
        }
    });
})();

/* --- v56: Spotlight effect on Currently obsessed with tiles --- */
document.querySelectorAll(".obsessed-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
});

/* --- v56: Subtle bg contrast boost when hovering empty background --- */
(function initBgHover() {
    document.addEventListener("mousemove", (e) => {
        const el = e.target;
        const onCard = el && el.closest && el.closest(".halo-card, .obsessed-card, .access-card, .lyrics-card, .dock, .section-dots, #enter");
        document.body.classList.toggle("bg-hover", !onCard);
    });
    document.addEventListener("mouseleave", () => document.body.classList.remove("bg-hover"));
})();

/* --- v56: Quick note buttons inside Vault --- */
document.querySelectorAll(".vault-note-btn[data-copy]").forEach((btn) => {
    btn.addEventListener("click", async () => {
        const val = btn.dataset.copy || "";
        try {
            await navigator.clipboard.writeText(val);
            showToast(`Copied ${val}`);
        } catch {
            showToast(val);
        }
    });
});
