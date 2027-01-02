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
    github: `<svg viewBox="0 0 24 24" fill="currentColor"><path d="M12 2C6.477 2 2 6.484 2 12.017c0 4.425 2.865 8.18 6.839 9.504.5.092.682-.217.682-.483 0-.237-.008-.868-.013-1.703-2.782.605-3.369-1.343-3.369-1.343-.454-1.158-1.11-1.466-1.11-1.466-.908-.62.069-.608.069-.608 1.003.07 1.53 1.032 1.53 1.032.892 1.53 2.341 1.088 2.91.832.092-.647.35-1.088.636-1.338-2.22-.253-4.555-1.113-4.555-4.951 0-1.093.39-1.988 1.029-2.688-.103-.253-.446-1.272.098-2.65 0 0 .84-.27 2.75 1.026A9.564 9.564 0 0 1 12 6.844a9.59 9.59 0 0 1 2.504.337c1.909-1.296 2.747-1.027 2.747-1.027.546 1.379.202 2.398.1 2.651.64.7 1.028 1.595 1.028 2.688 0 3.848-2.339 4.695-4.566 4.943.359.309.678.92.678 1.855 0 1.338-.012 2.419-.012 2.747 0 .268.18.58.688.482A10.02 10.02 0 0 0 22 12.017C22 6.484 17.522 2 12 2z"/></svg>`,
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
            actEl.textContent = d.discord_status === "offline" ? "currently offline" : "Currently doing nothing";
        }
    } catch {
        document.getElementById("dc-activity").textContent = "currently offline";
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

    if (song.lrcUrl) {
        const candidates = [song.lrcUrl];
        if (song.lrcUrl.startsWith("/")) candidates.push(song.lrcUrl.slice(1));
        for (const url of candidates) {
            try {
                const lrcRes = await fetch(encodeURI(url), { cache: "no-store" });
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
    }

    if (song.lrcText) {
        const parsedInline = parseLRC(song.lrcText);
        if (parsedInline.length) {
            setLyricsLines(parsedInline);
            return;
        }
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
        setLyricsLines([{ t: 0, text: "No lyrics available for this track." }]);
    } catch {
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
    const accent = song.accent || "rgba(255, 255, 255, 0.16)";
    if (bg) {
        bg.style.backgroundImage = `radial-gradient(circle at 25% 20%, ${accent}, transparent 60%), radial-gradient(circle at 75% 80%, ${accent}, transparent 62%), url("${coverUrl}")`;
    }
    const lyricsCard = document.querySelector(".lyrics-card");
    if (lyricsCard) lyricsCard.style.setProperty("--track-accent", accent);
    fetchSyncedLyrics(song);
}

playBtns.forEach((btn) => btn?.addEventListener("click", () => {
    if (audio.paused) audio.play().catch(() => {});
    else audio.pause();
}));

nextBtns.forEach((btn) => btn?.addEventListener("click", () => {
    switchTrackWithCrossfade((musicIndex + 1) % CONFIG.playlist.length);
}));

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
    document.getElementById("lyrics-cover")?.classList.add("is-spinning");
});
audio.addEventListener("pause", () => {
    playBtns.forEach((b) => b?.classList.remove("is-playing"));
    eqBars?.classList.remove("is-playing");
    document.getElementById("lyrics-cover")?.classList.remove("is-spinning");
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
    const edgeBar = document.querySelector("#lyrics-edge-progress > i");
    if (edgeBar) edgeBar.style.width = `${pct.toFixed(1)}%`;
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
    currentPage = Math.max(0, Math.min(4, idx));
    if (pager) pager.style.transform = `translate3d(0, -${currentPage * 100}dvh, 0)`;
    dotButtons.forEach((b, i) => b.classList.toggle("is-active", i === currentPage));
    document.body.classList.toggle("audio-page-active", currentPage === 1);
}

window.addEventListener("wheel", (e) => {
    if (Math.abs(e.deltaY) < 12 || pageLock) return;
    pageLock = true;
    if (e.deltaY > 0 && currentPage < 4) goToPage(currentPage + 1);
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
(function () {
  const card = document.getElementById("access-card");
  const gate = document.getElementById("access-gate");
  const vault = document.getElementById("access-vault");
  const form = document.getElementById("access-form");
  const input = document.getElementById("access-input");
  const status = document.getElementById("access-status");
  const lockBtn = document.getElementById("access-lock");
  if (!card || !gate || !vault || !form || !input) return;

  function applyVaultData(data) {
    const solBtn = document.getElementById("vault-sol-btn");
    const ethBtn = document.getElementById("vault-eth-btn");
    const solscanLink = document.getElementById("vault-solscan-link");
    const dcBtn = document.getElementById("vault-discord-btn");

    if (solBtn && data.sol) solBtn.setAttribute("data-copy", data.sol);
    if (ethBtn && data.eth) ethBtn.setAttribute("data-copy", data.eth);
    if (solscanLink && data.sol) solscanLink.setAttribute("href", `https://solscan.io/account/${data.sol}`);
    if (dcBtn && data.discordId) dcBtn.setAttribute("data-copy", data.discordId);
  }

  function clearVaultData() {
    const solBtn = document.getElementById("vault-sol-btn");
    const ethBtn = document.getElementById("vault-eth-btn");
    const solscanLink = document.getElementById("vault-solscan-link");
    const dcBtn = document.getElementById("vault-discord-btn");

    if (solBtn) solBtn.setAttribute("data-copy", "");
    if (ethBtn) ethBtn.setAttribute("data-copy", "");
    if (solscanLink) solscanLink.setAttribute("href", "https://solscan.io/");
    if (dcBtn) dcBtn.setAttribute("data-copy", "");
  }

  function setUnlocked(state) {
    gate.hidden = state;
    vault.hidden = !state;
    if (!state) clearVaultData();
  }

  form.addEventListener("submit", async (e) => {
    e.preventDefault();
    const candidate = input.value.trim();
    if (!candidate) return;

    try {
      const res = await fetch("/api/vault", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ code: candidate })
      });

      if (res.ok) {
        const data = await res.json();
        applyVaultData(data);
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
    } catch {
      status.textContent = "Connection error";
    }
  });

  lockBtn?.addEventListener("click", () => {
    status.textContent = "";
    setUnlocked(false);
  });

  vault.querySelectorAll("[data-copy]").forEach((el) => {
    el.addEventListener("click", async () => {
      const text = el.getAttribute("data-copy") || "";
      if (!text) return;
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
    const next = dy > 0 ? Math.min(4, cur + 1) : Math.max(0, cur - 1);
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
document.getElementById("obs-back-top")?.addEventListener("click", () => goToPage(0));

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

document.querySelectorAll(".vault-item[data-copy]").forEach((btn) => {
    btn.addEventListener("click", () => {
        const isSol = (btn.dataset.tip || "").toLowerCase().includes("sol") || btn.textContent.toLowerCase().includes("sol");
        const isEth = (btn.dataset.tip || "").toLowerCase().includes("eth") || btn.textContent.toLowerCase().includes("eth");
        if (isSol) showToast("Copied SOL address");
        else if (isEth) showToast("Copied ETH address");
        else showToast("Copied to clipboard");
    });
});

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

document.querySelectorAll(".obsessed-card").forEach((card) => {
    card.addEventListener("mousemove", (e) => {
        const rect = card.getBoundingClientRect();
        card.style.setProperty("--mx", `${e.clientX - rect.left}px`);
        card.style.setProperty("--my", `${e.clientY - rect.top}px`);
    });
});

(function initBgHover() {
    document.addEventListener("mousemove", (e) => {
        const el = e.target;
        const onCard = el && el.closest && el.closest(".halo-card, .obsessed-card, .access-card, .lyrics-card, .dock, .section-dots, #enter");
        document.body.classList.toggle("bg-hover", !onCard);
    });
    document.addEventListener("mouseleave", () => document.body.classList.remove("bg-hover"));
})();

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
(function initNameTypewriter() {
    const el = document.getElementById("name-typewriter");
    if (!el) return;
    const target = (CONFIG.profile && CONFIG.profile.name) || "btvd";
    let idx = target.length;
    let del = true;

    function step() {
        if (!del) {
            idx++;
            el.textContent = target.slice(0, idx);
            if (idx >= target.length) {
                del = true;
                setTimeout(step, 2600);
                return;
            }
            setTimeout(step, 130);
        } else {
            idx--;
            el.textContent = target.slice(0, idx);
            if (idx <= 0) {
                del = false;
                setTimeout(step, 420);
                return;
            }
            setTimeout(step, 70);
        }
    }
    setTimeout(step, 1800);
})();

(function initLinksHub() {
    const grid = document.getElementById("hub-links-grid");
    if (!grid) return;

    const EXTRA_ICONS = {
        "my site": `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><circle cx="12" cy="12" r="10"/><path d="M12 2a14.5 14.5 0 0 0 0 20 14.5 14.5 0 0 0 0-20"/><path d="M2 12h20"/></svg>`,
        sol: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M4.8 16.4l2.1-2.1a.7.7 0 0 1 .5-.2h12.9a.35.35 0 0 1 .25.6l-2.1 2.1a.7.7 0 0 1-.5.2H5.05a.35.35 0 0 1-.25-.6zm0-9.6l2.1-2.1a.7.7 0 0 1 .5-.2h12.9a.35.35 0 0 1 .25.6l-2.1 2.1a.7.7 0 0 1-.5.2H5.05a.35.35 0 0 1-.25-.6zm14.4 3.6l-2.1-2.1a.7.7 0 0 0-.5-.2H3.7a.35.35 0 0 0-.25.6l2.1 2.1a.7.7 0 0 0 .5.2h12.9a.35.35 0 0 0 .25-.6z"/></svg>`,
        eth: `<svg viewBox="0 0 24 24" fill="currentColor" aria-hidden="true"><path d="M12 1.75L5.2 12.2 12 16.2l6.8-4L12 1.75zm0 16.05l-6.8-4L12 22.25l6.8-8.45-6.8 4z"/></svg>`
    };

    function bindSpotlight(el) {
        el.addEventListener("mousemove", (e) => {
            const r = el.getBoundingClientRect();
            el.style.setProperty("--mx", `${e.clientX - r.left}px`);
            el.style.setProperty("--my", `${e.clientY - r.top}px`);
        });
    }

    if (Array.isArray(CONFIG.links)) {
        CONFIG.links.forEach((item) => {
            if (!item?.url || !/^https:\/\//i.test(item.url)) return;
            const key = (item.label || "").toLowerCase();
            const a = document.createElement("a");
            a.className = "hub-link-pill";
            a.href = item.url;
            a.target = "_blank";
            a.rel = "noopener noreferrer";
            a.innerHTML = `
                <span class="hub-link-icon">${EXTRA_ICONS[key] || SOCIAL_ICONS[key] || SOCIAL_ICONS.default}</span>
                <span class="hub-link-meta">
                    <strong>${item.label}</strong>
                </span>
                <span class="hub-link-arrow" aria-hidden="true">↗</span>
            `;
            bindSpotlight(a);
            grid.appendChild(a);
        });
    }

    if (Array.isArray(CONFIG.crypto)) {
        CONFIG.crypto.forEach((c) => {
            if (!c?.label || !c?.addr) return;
            const key = c.label.toLowerCase();
            const btn = document.createElement("button");
            btn.type = "button";
            btn.className = "hub-link-pill hub-crypto-btn";
            btn.innerHTML = `
                <span class="hub-link-icon">${EXTRA_ICONS[key] || SOCIAL_ICONS.default}</span>
                <span class="hub-link-meta">
                    <strong>${c.label}</strong>
                </span>
                <span class="hub-link-arrow" aria-hidden="true">⧉</span>
            `;
            btn.addEventListener("click", async () => {
                try {
                    await navigator.clipboard.writeText(c.addr);
                } catch {}
                showToast(`Copied ${c.label} address!`);
            });
            bindSpotlight(btn);
            grid.appendChild(btn);
        });
    }
})();

(function initCustomCursor() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const wrap = document.getElementById("custom-cursor");
    if (!wrap) return;
    const dot = wrap.querySelector(".cursor-dot");
    if (!dot) return;

    document.addEventListener("pointermove", (e) => {
        wrap.classList.add("is-visible");
        dot.style.left = `${e.clientX}px`;
        dot.style.top = `${e.clientY}px`;
        const interactive = e.target && e.target.closest && e.target.closest("a, button, input, [role='button'], .hub-link-pill, .vault-item");
        wrap.classList.toggle("is-hover", Boolean(interactive));
    });
    document.addEventListener("mouseleave", () => wrap.classList.remove("is-visible"));
})();

(function initSoftSFX() {
    let sfxCtx = null;
    function getCtx() {
        if (!sfxCtx) {
            const AC = window.AudioContext || window.webkitAudioContext;
            if (AC) sfxCtx = new AC();
        }
        if (sfxCtx && sfxCtx.state === "suspended") sfxCtx.resume().catch(() => {});
        return sfxCtx;
    }
    function playTick(freq = 520, dur = 0.032, vol = 0.035) {
        if (audio && (audio.muted || audio.volume === 0)) return;
        const c = getCtx();
        if (!c) return;
        try {
            const osc = c.createOscillator();
            const gain = c.createGain();
            osc.type = "sine";
            osc.frequency.setValueAtTime(freq, c.currentTime);
            osc.frequency.exponentialRampToValueAtTime(freq * 0.65, c.currentTime + dur);
            gain.gain.setValueAtTime(vol, c.currentTime);
            gain.gain.exponentialRampToValueAtTime(0.0001, c.currentTime + dur);
            osc.connect(gain);
            gain.connect(c.destination);
            osc.start();
            osc.stop(c.currentTime + dur);
        } catch {}
    }

    document.addEventListener("click", (e) => {
        if (e.target && e.target.closest && e.target.closest("button, a, [role='button']")) {
            playTick(540, 0.03, 0.03);
        }
    });
    const accessInput = document.getElementById("access-input");
    accessInput?.addEventListener("keydown", (e) => {
        if (e.key.length === 1 || e.key === "Backspace") {
            playTick(e.key === "Backspace" ? 320 : 620, 0.024, 0.022);
        }
    });
})();

(function initMultiPageTiltAndSpotlight() {
    if (!window.matchMedia("(pointer: fine)").matches) return;
    const hubWrap = document.querySelector(".hub-wrap");
    const hubCard = document.querySelector(".hub-card");
    const accessCard = document.getElementById("access-card");

    document.addEventListener("pointermove", (e) => {
        const dx = (e.clientX - window.innerWidth / 2) / (window.innerWidth / 2);
        const dy = (e.clientY - window.innerHeight / 2) / (window.innerHeight / 2);

        const eyeWrap = document.querySelector(".eye-terminal-wrap");
        if (hubWrap && currentPage === 2) {
            hubWrap.style.transform = `perspective(950px) rotateY(${dx * 8.5}deg) rotateX(${-dy * 8.5}deg)`;
        }
        if (eyeWrap && currentPage === 3) {
            eyeWrap.style.transform = `perspective(1100px) rotateY(${dx * 5.2}deg) rotateX(${-dy * 5.2}deg)`;
        }
        if (accessCard && currentPage === 4 && !accessCard.classList.contains("shake")) {
            accessCard.style.transform = `perspective(950px) rotateY(${dx * 9.5}deg) rotateX(${-dy * 9.5}deg)`;
        }
        if (hubCard) {
            const r = hubCard.getBoundingClientRect();
            hubCard.style.setProperty("--hmx", `${e.clientX - r.left}px`);
            hubCard.style.setProperty("--hmy", `${e.clientY - r.top}px`);
        }
    });
})();

(function initAnalogClock() {
    const hHand = document.getElementById("clock-hand-hour");
    const mHand = document.getElementById("clock-hand-minute");
    const sHand = document.getElementById("clock-hand-second");
    const label = document.getElementById("pl-analog-label");
    if (!hHand || !mHand || !sHand) return;

    function updateHands() {
        const now = new Date();
        const parts = new Intl.DateTimeFormat("pl-PL", {
            timeZone: "Europe/Warsaw",
            hour: "2-digit",
            minute: "2-digit",
            second: "2-digit",
            hour12: false,
            timeZoneName: "short"
        }).formatToParts(now);

        const get = (t) => Number(parts.find((p) => p.type === t)?.value || 0);
        const h = get("hour") % 12;
        const m = get("minute");
        const s = get("second");
        const ms = now.getMilliseconds();

        const sDeg = (s + ms / 1000) * 6;
        const mDeg = (m + s / 60) * 6;
        const hDeg = (h + m / 60) * 30;

        sHand.style.transform = `rotate(${sDeg}deg)`;
        mHand.style.transform = `rotate(${mDeg}deg)`;
        hHand.style.transform = `rotate(${hDeg}deg)`;

        const hmsEl = document.getElementById("pl-digital-hms");
        const msEl = document.getElementById("pl-digital-ms");
        if (hmsEl) {
            const hh = String(get("hour")).padStart(2, "0");
            const mm = String(m).padStart(2, "0");
            const ss = String(s).padStart(2, "0");
            hmsEl.textContent = `${hh}:${mm}:${ss}`;
        }
        if (msEl) {
            msEl.textContent = `.${String(ms).padStart(3, "0")}`;
        }
        const dateEl = document.getElementById("pl-digital-date");
        if (dateEl) {
            const dateStr = new Intl.DateTimeFormat("pl-PL", {
                timeZone: "Europe/Warsaw",
                weekday: "short",
                day: "2-digit",
                month: "2-digit",
                year: "numeric"
            }).format(now);
            dateEl.textContent = dateStr;
        }
        if (label) {
            const tz = parts.find((p) => p.type === "timeZoneName")?.value || "CET";
            label.textContent = `Warsaw · ${tz}`;
        }
        requestAnimationFrame(updateHands);
    }
    requestAnimationFrame(updateHands);
})();

(function initDemonEye() {
    const canvas = document.getElementById("demon-eye-canvas");
    const box = canvas?.parentElement;
    if (!canvas || !box) return;
    const ctx = canvas.getContext("2d", { alpha: false });
    if (!ctx) return;

    const fpsEl = document.getElementById("eye-fps");
    const badgeEl = document.getElementById("eye-mode-badge");
    const btnMode = document.getElementById("eye-btn-mode");
    const btnBlink = document.getElementById("eye-btn-blink");
    const btnReset = document.getElementById("eye-btn-reset");

    const RAMP = " .'`^\",:;Il!i><~+_-?][}{1)(|\\/tfjrxnuvczXYUJCLQ0OZmwqpdbkhao*#MW&8%B@$";

    const glowCanvas = document.createElement("canvas");
    const glowCtx = glowCanvas.getContext("2d");

    let cw = 840;
    let ch = 472;
    let cols = 156;
    let rows = 78;
    let cellW = 5.4;
    let cellH = 6.0;

    function hash2(x, y) {
        const s = Math.sin(x * 127.1 + y * 311.7) * 43758.5453123;
        return s - Math.floor(s);
    }
    function valueNoise(x, y) {
        const ix = Math.floor(x);
        const iy = Math.floor(y);
        const fx = x - ix;
        const fy = y - iy;
        const ux = fx * fx * (3 - 2 * fx);
        const uy = fy * fy * (3 - 2 * fy);
        const a = hash2(ix, iy);
        const b = hash2(ix + 1, iy);
        const c = hash2(ix, iy + 1);
        const d = hash2(ix + 1, iy + 1);
        return a + (b - a) * ux + (c - a) * uy + (a - b - c + d) * ux * uy;
    }
    function fbm(x, y) {
        return (
            0.55 * valueNoise(x, y) +
            0.28 * valueNoise(x * 2.13, y * 2.13) +
            0.17 * valueNoise(x * 4.37, y * 4.37)
        );
    }

    let targetX = 0;
    let targetY = 0;
    let gazeX = 0;
    let gazeY = 0;

    let slitMode = false;
    let slitBlend = 0;

    let blinkOpen = 1;
    let blinkState = "idle";
    let nextBlinkAt = performance.now() + 3600;

    let lastTime = performance.now();
    let fpsFrames = 0;
    let fpsAccum = 0;

    const embers = Array.from({ length: 64 }, () => ({
        x: (Math.random() - 0.5) * 2.0,
        y: (Math.random() - 0.5) * 1.15,
        vx: (Math.random() - 0.5) * 0.03,
        vy: -0.012 - Math.random() * 0.025,
        a: 0.2 + Math.random() * 0.7,
        s: Math.random() > 0.72 ? 2 : 1.2
    }));

    function resize() {
        const rect = box.getBoundingClientRect();
        const dpr = Math.min(window.devicePixelRatio || 1, 2);
        cw = Math.max(320, Math.floor(rect.width));
        ch = Math.max(200, Math.floor(rect.height));
        canvas.width = Math.floor(cw * dpr);
        canvas.height = Math.floor(ch * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        glowCanvas.width = Math.max(160, Math.floor(cw * 0.28));
        glowCanvas.height = Math.max(90, Math.floor(ch * 0.28));

        cols = Math.max(108, Math.min(168, Math.floor(cw / 5.1)));
        rows = Math.max(54, Math.min(82, Math.floor(ch / 5.9)));
        cellW = cw / cols;
        cellH = ch / rows;

        ctx.font = `700 ${Math.max(6, Math.ceil(cellH * 1.12))}px ui-monospace, SFMono-Regular, Menlo, Consolas, monospace`;
        ctx.textAlign = "center";
        ctx.textBaseline = "middle";
    }

    function setSlitMode(next) {
        slitMode = Boolean(next);
        if (badgeEl) badgeEl.textContent = slitMode ? "SLIT" : "DILATED";
    }

    function triggerBlink() {
        if (blinkState === "idle") blinkState = "closing";
    }

    function resetGaze() {
        targetX = 0;
        targetY = 0;
        setSlitMode(false);
    }

    document.addEventListener("pointermove", (e) => {
        const r = box.getBoundingClientRect();
        if (r.width > 0 && r.height > 0 && currentPage === 3) {
            const nx = (e.clientX - (r.left + r.width / 2)) / (r.width * 0.62);
            const ny = (e.clientY - (r.top + r.height / 2)) / (r.height * 0.65);
            targetX = Math.max(-1, Math.min(1, nx));
            targetY = Math.max(-1, Math.min(1, ny));
        } else {
            targetX = ((e.clientX / Math.max(1, window.innerWidth)) - 0.5) * 2;
            targetY = ((e.clientY / Math.max(1, window.innerHeight)) - 0.5) * 2;
        }
    });

    canvas.addEventListener("click", () => setSlitMode(!slitMode));
    btnMode?.addEventListener("click", (e) => { e.stopPropagation(); setSlitMode(!slitMode); });
    btnBlink?.addEventListener("click", (e) => { e.stopPropagation(); triggerBlink(); });
    btnReset?.addEventListener("click", (e) => { e.stopPropagation(); resetGaze(); });

    document.addEventListener("keydown", (e) => {
        if (currentPage !== 3) return;
        const k = (e.key || "").toLowerCase();
        if (k === "m") setSlitMode(!slitMode);
        else if (k === "b") triggerBlink();
        else if (k === "r") resetGaze();
    });

    window.addEventListener("resize", resize);
    resize();

    function shadeRGB(lum, warmth) {
        const l = Math.max(0, Math.min(1, lum));
        const w = Math.max(0, Math.min(1, warmth));
        let r, g, b;
        if (l < 0.25) {
            const t = l / 0.25;
            r = 22 + 120 * t;
            g = 2 + 8 * t;
            b = 2 + 6 * t;
        } else if (l < 0.6) {
            const t = (l - 0.25) / 0.35;
            r = 142 + 110 * t;
            g = 10 + 48 * t;
            b = 8 + 16 * t;
        } else {
            const t = (l - 0.6) / 0.4;
            r = 252 + 3 * t;
            g = 58 + 160 * t;
            b = 24 + 122 * t;
        }
        if (w > 0) {
            const sr = Math.min(255, 65 + 190 * Math.pow(l, 0.72));
            const sg = Math.min(255, 14 + 192 * Math.pow(l, 1.05));
            const sb = Math.min(255, 12 + 148 * Math.pow(l, 1.25));
            r = r * (1 - w) + sr * w;
            g = g * (1 - w) + sg * w;
            b = b * (1 - w) + sb * w;
        }
        return `rgb(${Math.round(r)},${Math.round(g)},${Math.round(b)})`;
    }

    const BAYER = [
        [0, 8, 2, 10],
        [12, 4, 14, 6],
        [3, 11, 1, 9],
        [15, 7, 13, 5]
    ];

    function render(now) {
        const dt = Math.min(0.05, Math.max(0.001, (now - lastTime) / 1000));
        lastTime = now;

        if (currentPage !== 3) {
            requestAnimationFrame(render);
            return;
        }

        fpsFrames++;
        fpsAccum += dt;
        if (fpsAccum >= 0.45) {
            if (fpsEl) fpsEl.textContent = `${Math.round(fpsFrames / fpsAccum)} FPS`;
            fpsFrames = 0;
            fpsAccum = 0;
        }

        gazeX += (targetX - gazeX) * Math.min(1, dt * 9.0);
        gazeY += (targetY - gazeY) * Math.min(1, dt * 9.0);
        slitBlend += ((slitMode ? 1 : 0) - slitBlend) * Math.min(1, dt * 7.5);

        if (blinkState === "idle" && now > nextBlinkAt) blinkState = "closing";
        if (blinkState === "closing") {
            blinkOpen -= dt * 12.5;
            if (blinkOpen <= 0) {
                blinkOpen = 0;
                blinkState = "opening";
            }
        } else if (blinkState === "opening") {
            blinkOpen += dt * 7.8;
            if (blinkOpen >= 1) {
                blinkOpen = 1;
                blinkState = "idle";
                nextBlinkAt = now + 2600 + Math.random() * 4400;
            }
        }

        const tSec = now * 0.001;
        const pulse = 0.5 + 0.5 * Math.sin(tSec * 2.2);

        ctx.fillStyle = "#030101";
        ctx.fillRect(0, 0, cw, ch);

        const bgGrad = ctx.createRadialGradient(
            cw * (0.5 + gazeX * 0.05),
            ch * (0.5 + gazeY * 0.04),
            cw * 0.02,
            cw * 0.5,
            ch * 0.5,
            cw * 0.56
        );
        bgGrad.addColorStop(0, `rgba(255, ${34 + Math.round(slitBlend * 22)}, 12, ${0.18 + slitBlend * 0.1})`);
        bgGrad.addColorStop(0.45, "rgba(130, 12, 6, 0.08)");
        bgGrad.addColorStop(1, "rgba(0, 0, 0, 0)");
        ctx.fillStyle = bgGrad;
        ctx.fillRect(0, 0, cw, ch);

        const eyeHalfW = 0.90;
        const openH = 0.43 * (0.03 + 0.97 * blinkOpen);
        const ix = gazeX * 0.32;
        const iy = gazeY * 0.13;
        const irisR = 0.365 + slitBlend * 0.03;

        for (let r = 0; r < rows; r++) {
            const ny = ((r + 0.5) / rows - 0.5) * 1.92;
            const py = (r + 0.5) * cellH;
            const bayerRow = BAYER[r & 3];

            for (let c = 0; c < cols; c++) {
                const nx = ((c + 0.5) / cols - 0.5) * 2.26;
                const px = (c + 0.5) * cellW;
                const dither = (bayerRow[c & 3] / 16 - 0.5) * 0.055;

                const ax = nx / eyeHalfW;
                const env = Math.max(0, 1 - ax * ax);
                const curve = Math.pow(env, 0.66);
                const tiltOffset = -ax * 0.065;
                const lidFollow = gazeY * 0.06;

                const upperY = -openH * curve * (1.08 - 0.10 * ax) + tiltOffset + lidFollow;
                const lowerY = openH * curve * (0.88 + 0.08 * ax) + tiltOffset * 0.55 + lidFollow;

                let lum = 0;
                let warmth = 0;

                if (Math.abs(ax) < 1.0 && ny > upperY && ny < lowerY && blinkOpen > 0.04) {
                    const dx = nx - ix;
                    const dy = (ny - iy) * 1.04;
                    const dist = Math.hypot(dx, dy);
                    const ang = Math.atan2(dy, dx);

                    const dUp = Math.max(0, ny - upperY);
                    const dLow = Math.max(0, lowerY - ny);
                    const topAO = Math.min(1, dUp * 5.2 + 0.14);
                    const botAO = Math.min(1, dLow * 7.5 + 0.28);
                    const lidAO = topAO * botAO;

                    const innerCorner = Math.exp(-Math.pow((ax + 0.90) / 0.16, 2) - Math.pow((ny - tiltOffset) / 0.14, 2));

                    if (dist < irisR) {
                        const normR = dist / irisR;

                        const roundP = dist / (0.138 + pulse * 0.012);
                        const slitP = Math.hypot(dx / (0.042 + pulse * 0.008), dy / (0.285 - 0.02 * pulse));
                        const pupilMetric = roundP * (1 - slitBlend) + slitP * slitBlend;

                        if (pupilMetric < 0.90) {
                            lum = 0.0;
                        } else if (normR > 0.90) {
                            const ringNoise = fbm(ang * 4.5, tSec * 0.2);
                            lum = (0.18 + 0.22 * ringNoise) * lidAO * (1 - slitBlend * 0.4);
                        } else {
                            const f1 = Math.sin(ang * 24 + fbm(ang * 3, normR * 5) * 2.2);
                            const f2 = Math.cos(ang * 42 - normR * 8 + tSec * 0.25);
                            const fibers = Math.max(0, 0.55 + 0.30 * f1 + 0.18 * f2);

                            const ringProfile = Math.sin(Math.pow(normR, 0.85) * Math.PI);
                            const innerCollar = Math.exp(-Math.pow((normR - 0.42) / 0.08, 2)) * 0.35;
                            const dilatedLum = (0.28 + 0.64 * ringProfile * fibers + innerCollar) * lidAO;

                            const slitHeat = Math.exp(-Math.pow(normR, 1.8) * 1.45);
                            const slitEdgeGlow = Math.exp(-Math.pow(Math.abs(slitP - 1.05) / 0.28, 2)) * 0.65;
                            const slitLum = Math.min(1, (0.62 + 0.45 * slitHeat + slitEdgeGlow + 0.12 * fibers) * (0.45 + 0.55 * lidAO));

                            lum = dilatedLum * (1 - slitBlend) + slitLum * slitBlend;
                            warmth = slitBlend * 0.12;
                        }

                        const s1 = Math.hypot(dx + 0.115, dy + 0.115);
                        const s2 = Math.hypot(dx - 0.135, dy - 0.105);
                        if (s1 < 0.068 && pupilMetric > 0.72) {
                            const gl = 1 - s1 / 0.068;
                            lum = Math.max(lum, 0.92 + 0.08 * gl);
                            warmth = Math.max(warmth, 0.85 * gl);
                        } else if (s2 < 0.036 && pupilMetric > 0.72) {
                            const gl = 1 - s2 / 0.036;
                            lum = Math.max(lum, 0.78 + 0.18 * gl);
                            warmth = Math.max(warmth, 0.72 * gl);
                        }
                    } else {
                        const scleraDist = Math.max(0, dist - irisR);
                        const cornerFade = Math.max(0.28, 1 - Math.pow(Math.abs(ax), 1.85) * 0.72);

                        const warp = fbm(nx * 3.8 + tSec * 0.04, ny * 6.5) * 1.4;
                        const veinWave = Math.abs(Math.sin(ny * 20 + warp * 4.5 + Math.sin(nx * 9) * 0.8));
                        const veinMask = Math.pow(Math.max(0, 1 - veinWave), 7) * (0.45 + 0.55 * Math.min(1, scleraDist * 4));

                        const baseBright = (0.86 - Math.pow(scleraDist, 0.9) * 0.42) * cornerFade * lidAO;
                        lum = Math.max(0.08, baseBright - veinMask * 0.44);
                        warmth = Math.max(0, (0.88 - veinMask * 0.82 - (1 - lidAO) * 0.5) * (1 - slitBlend * 0.35));

                        const corona = Math.exp(-scleraDist * (8.5 - slitBlend * 3.5));
                        warmth *= 1 - corona * (0.7 + slitBlend * 0.25);
                        lum = Math.max(lum, corona * (0.58 + slitBlend * 0.34) * lidAO);
                    }

                    if (innerCorner > 0.18) {
                        lum = Math.max(lum, innerCorner * 0.78);
                        warmth = Math.max(warmth, innerCorner * 0.38);
                    }
                } else if (Math.abs(ax) < 1.12) {
                    const edgeEnv = Math.pow(Math.max(0, 1 - Math.pow(ax / 1.12, 2)), 0.8);
                    const grain = 0.65 + 0.35 * fbm(c * 0.28 + tSec * 0.08, r * 0.32);

                    if (ny <= upperY) {
                        const d = upperY - ny;
                        if (d < 0.025) {
                            lum = 0.06 * edgeEnv;
                        } else if (d < 0.095) {
                            lum = (1 - Math.abs(d - 0.055) / 0.04) * 0.72 * edgeEnv * grain;
                            warmth = 0.08;
                        } else if (d < 0.25) {
                            const crease = Math.exp(-Math.pow((d - 0.165) / 0.048, 2));
                            lum = crease * 0.50 * edgeEnv * grain;
                            warmth = 0.05;
                        }
                    } else if (ny >= lowerY) {
                        const d = ny - lowerY;
                        if (d < 0.048) {
                            lum = (1 - d / 0.048) * 0.76 * edgeEnv * grain;
                            warmth = 0.16;
                        } else if (d < 0.20) {
                            lum = Math.exp(-(d - 0.048) * 14) * 0.36 * edgeEnv * grain;
                        }
                    }
                }

                const dLum = lum + dither;
                if (dLum > 0.075) {
                    const ci = Math.max(0, Math.min(RAMP.length - 1, Math.floor(Math.min(0.999, dLum) * RAMP.length)));
                    ctx.fillStyle = shadeRGB(dLum, warmth);
                    ctx.fillText(RAMP[ci], px, py);
                }
            }
        }

        for (const p of embers) {
            p.x += p.vx * dt;
            p.y += p.vy * dt;
            if (p.y < -0.65) {
                p.y = 0.65;
                p.x = (Math.random() - 0.5) * 2.0;
            }
            const ex = (p.x * 0.5 + 0.5) * cw;
            const ey = (p.y * 0.5 + 0.5) * ch;
            ctx.fillStyle = `rgba(255, ${68 + Math.round(slitBlend * 24)}, 38, ${p.a * (0.4 + 0.6 * pulse)})`;
            ctx.fillRect(ex, ey, p.s, p.s);
        }

        glowCtx.clearRect(0, 0, glowCanvas.width, glowCanvas.height);
        glowCtx.drawImage(canvas, 0, 0, glowCanvas.width, glowCanvas.height);
        ctx.save();
        ctx.globalCompositeOperation = "screen";
        ctx.globalAlpha = 0.34 + slitBlend * 0.12;
        ctx.drawImage(glowCanvas, 0, 0, cw, ch);
        ctx.restore();

        requestAnimationFrame(render);
    }

    requestAnimationFrame(render);
})();
