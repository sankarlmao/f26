// ==========================================================================
// STREAMZONE - CORE WEB APP STATE & INTERACTION
// ==========================================================================

// Complete Mock Database representing live matches, upcoming schedules and sources.
// This database structure provides high fidelity information for UI/UX rendering.
const MATCHES_DATA = [
    // Live Football Matches
    {
        id: "fb-1",
        sport: "football",
        league: "Premier League",
        status: "live",
        statusText: "Live - 73'",
        team1: { name: "Arsenal", logo: "🔴", score: 2 },
        team2: { name: "Chelsea", logo: "🔵", score: 1 },
        sources: [
            { name: "EpicSports HD", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" },
            { name: "Score808 Feed", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" },
            { name: "KooraLive Stream", type: "embed", url: "https://www.youtube.com/embed/9XAS9901844?autoplay=1" }
        ],
        popular: true
    },
    {
        id: "fb-2",
        sport: "football",
        league: "La Liga",
        status: "live",
        statusText: "Live - 34'",
        team1: { name: "Real Madrid", logo: "⚪", score: 0 },
        team2: { name: "Barcelona", logo: "🔵🔴", score: 0 },
        sources: [
            { name: "EpicSports Direct", type: "embed", url: "https://www.youtube.com/embed/9XAS9901844?autoplay=1" },
            { name: "YallaShoot Stream", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ],
        popular: true
    },
    {
        id: "fb-3",
        sport: "football",
        league: "Serie A",
        status: "live",
        statusText: "Live - HT",
        team1: { name: "Juventus", logo: "⚫⚪", score: 1 },
        team2: { name: "AC Milan", logo: "🔴⚫", score: 1 },
        sources: [
            { name: "Footem Live", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" },
            { name: "TotalSportek HD", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ]
    },
    
    // Live Cricket Matches
    {
        id: "cr-1",
        sport: "cricket",
        league: "T20 World Cup",
        status: "live",
        statusText: "Live - 14.2 Overs",
        team1: { name: "India", logo: "🇮🇳", score: "142/3" },
        team2: { name: "Australia", logo: "🇦🇺", score: "138/8" },
        sources: [
            { name: "CricfyTV HD", type: "embed", url: "https://www.youtube.com/embed/9XAS9901844?autoplay=1" },
            { name: "EpicSports Cricket", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ],
        popular: true
    },
    {
        id: "cr-2",
        sport: "cricket",
        league: "IPL 2026",
        status: "live",
        statusText: "Live - 4.1 Overs",
        team1: { name: "Mumbai Indians", logo: "🔵⚡", score: "38/1" },
        team2: { name: "Royal Challengers", logo: "🔴🦁", score: "0/0" },
        sources: [
            { name: "CricfyTV 2", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" },
            { name: "Sportzty Live", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ]
    },

    // Live Basketball
    {
        id: "bk-1",
        sport: "basketball",
        league: "NBA Playoffs",
        status: "live",
        statusText: "Live - Q3",
        team1: { name: "LA Lakers", logo: "🟡🟣", score: 84 },
        team2: { name: "Boston Celtics", logo: "🟢⚪", score: 88 },
        sources: [
            { name: "Score808 NBA", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" },
            { name: "SportsTrack Basketball", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" }
        ],
        popular: true
    },

    // Live Tennis
    {
        id: "tn-1",
        sport: "tennis",
        league: "Wimbledon",
        status: "live",
        statusText: "Live - Set 4",
        team1: { name: "C. Alcaraz", logo: "🇪🇸", score: "6 | 4 | 6" },
        team2: { name: "J. Sinner", logo: "🇮🇹", score: "4 | 6 | 3" },
        sources: [
            { name: "EpicSports Tennis", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" },
            { name: "YacineTV Multi", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ]
    },

    // Live Formula 1
    {
        id: "f1-1",
        sport: "f1",
        league: "Monaco GP",
        status: "live",
        statusText: "Live - Lap 48/78",
        team1: { name: "L. Hamilton (Mercedes)", logo: "🏎️", score: "P1" },
        team2: { name: "M. Verstappen (Red Bull)", logo: "🏎️", score: "P2" },
        sources: [
            { name: "EpicSports F1 Feed", type: "embed", url: "https://www.youtube.com/embed/9XAS9901844?autoplay=1" },
            { name: "TotalSportek F1", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ]
    },

    // Upcoming Matches (Scheduled for Today later, or tomorrow)
    {
        id: "fb-up-1",
        sport: "football",
        league: "Champions League",
        status: "upcoming",
        statusText: "Starting at 23:30",
        team1: { name: "Man City", logo: "🩵", score: "-" },
        team2: { name: "PSG", logo: "🔴🔵", score: "-" },
        sources: [
            { name: "EpicSports Main", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" },
            { name: "KooraLive", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" }
        ]
    },
    {
        id: "fb-up-2",
        sport: "football",
        league: "Champions League",
        status: "upcoming",
        statusText: "Starting at 23:30",
        team1: { name: "Bayern Munich", logo: "🔴⚪", score: "-" },
        team2: { name: "Real Madrid", logo: "⚪", score: "-" },
        sources: [
            { name: "EpicSports Premium", type: "embed", url: "https://www.youtube.com/embed/9XAS9901844?autoplay=1" }
        ]
    },
    {
        id: "mma-1",
        sport: "mma",
        league: "UFC 302",
        status: "upcoming",
        statusText: "Starting at 04:00",
        team1: { name: "Makhachev", logo: "🇷🇺", score: "-" },
        team2: { name: "Poirier", logo: "🇺🇸", score: "-" },
        sources: [
            { name: "EpicSports FightPass", type: "embed", url: "https://player.vimeo.com/video/503309618?autoplay=1" },
            { name: "YacineTV UFC", type: "embed", url: "https://www.youtube.com/embed/dQw4w9WgXcQ?autoplay=1" }
        ]
    },

    // Yesterday Matches (Completed)
    {
        id: "fb-yest-1",
        sport: "football",
        league: "Premier League",
        status: "yesterday",
        statusText: "FT",
        team1: { name: "Liverpool", logo: "🔴", score: 3 },
        team2: { name: "Man United", logo: "👹", score: 1 },
        sources: []
    },
    {
        id: "bk-yest-1",
        sport: "basketball",
        league: "NBA Regular",
        status: "yesterday",
        statusText: "FT",
        team1: { name: "Golden State", logo: "🌉", score: 110 },
        team2: { name: "Miami Heat", logo: "🔥", score: 104 },
        sources: []
    }
];

// List of random users & chats for live chat simulation
const CHAT_USERS = ["RonaldoFan", "MessiGOAT", "CricketLover99", "LeBron6", "SpeedyG", "TacticalManager", "StreamViewer", "SportsGeek", "LfcFan", "SuperStriker"];
const CHAT_PHRASES = [
    "WHAT A GOAL!!! 🔥🔥🔥",
    "Is that offside?",
    "Great stream, zero buffer!",
    "Let's go India! 🇮🇳🏏",
    "Lakers need to trade their bench ASAP.",
    "EpicSports stream is the best quality",
    "Where is the English commentary?",
    "Sinner is playing out of his mind",
    "Hamilton driving like a legend today!",
    "Who is going to win this match?"
];

// App State
let currentSportFilter = "all";
let currentTimeFilter = "today";
let currentView = "grid";
let currentSearchQuery = "";
let selectedMatch = null;
let chatTimer = null;

// DOM Selectors
const elements = {
    loader: document.getElementById("page-loader"),
    mainHeader: document.getElementById("main-header"),
    mobileMenuBtn: document.getElementById("mobile-menu-btn"),
    mobileNavOverlay: document.getElementById("mobile-nav-overlay"),
    navLinks: document.querySelectorAll(".nav-link"),
    searchInput: document.getElementById("search-input"),
    searchBtn: document.getElementById("search-btn"),
    sportFilters: document.querySelectorAll(".sport-card"),
    timeBtns: document.querySelectorAll(".time-btn"),
    matchesGrid: document.getElementById("matches-grid"),
    noMatches: document.getElementById("no-matches"),
    viewGrid: document.getElementById("view-grid"),
    viewList: document.getElementById("view-list"),
    playerModal: document.getElementById("player-modal"),
    playerCloseBtn: document.getElementById("player-close-btn"),
    playerModalCloseOverlay: document.getElementById("player-modal-close-overlay"),
    playerIframe: document.getElementById("player-iframe"),
    playerPlaceholder: document.getElementById("player-placeholder"),
    playerMatchInfo: document.getElementById("player-match-info"),
    sourceTabs: document.getElementById("source-tabs"),
    chatMessages: document.getElementById("chat-messages"),
    chatInput: document.getElementById("chat-input"),
    chatSend: document.getElementById("chat-send"),
    chatCount: document.getElementById("chat-count"),
    backToTop: document.getElementById("back-to-top"),
    tickerContent: document.getElementById("ticker-content"),
    statLive: document.getElementById("stat-live"),
    statToday: document.getElementById("stat-today")
};

// ==========================================================================
// INITIALIZATION & EVENT LISTENERS
// ==========================================================================

document.addEventListener("DOMContentLoaded", () => {
    // Hide Loader
    setTimeout(() => {
        elements.loader.classList.add("hidden");
    }, 1200);

    // Initial renders
    updateStatsAndCounts();
    renderLiveTicker();
    renderMatches();
    setupWeeklySchedule();

    // Scroll Effect on Header
    window.addEventListener("scroll", () => {
        if (window.scrollY > 50) {
            elements.mainHeader.classList.add("scrolled");
            elements.backToTop.classList.add("active");
        } else {
            elements.mainHeader.classList.remove("scrolled");
            elements.backToTop.classList.remove("active");
        }
    });

    // Mobile Navigation Toggle
    elements.mobileMenuBtn.addEventListener("click", () => {
        elements.mobileMenuBtn.classList.toggle("active");
        elements.mobileNavOverlay.classList.toggle("active");
    });

    // Mobile Navigation Links Click Close
    document.querySelectorAll(".mobile-nav-content .nav-link").forEach(link => {
        link.addEventListener("click", (e) => {
            elements.mobileMenuBtn.classList.remove("active");
            elements.mobileNavOverlay.classList.remove("active");
            
            // Set active
            document.querySelectorAll(".nav-link").forEach(n => n.classList.remove("active"));
            const targetSection = link.getAttribute("data-section");
            document.querySelector(`.main-nav [data-section="${targetSection}"]`)?.classList.add("active");
        });
    });

    // Navigation Active Switch
    elements.navLinks.forEach(link => {
        link.addEventListener("click", () => {
            elements.navLinks.forEach(l => l.classList.remove("active"));
            link.classList.add("active");
        });
    });

    // Sport Category Filter
    elements.sportFilters.forEach(card => {
        card.addEventListener("click", () => {
            elements.sportFilters.forEach(c => c.classList.remove("active"));
            card.classList.add("active");
            currentSportFilter = card.getAttribute("data-sport");
            renderMatches();
        });
    });

    // Time Frame Filters
    elements.timeBtns.forEach(btn => {
        btn.addEventListener("click", () => {
            elements.timeBtns.forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            currentTimeFilter = btn.getAttribute("data-time");
            renderMatches();
        });
    });

    // Grid vs List Layout Toggle
    elements.viewGrid.addEventListener("click", () => {
        elements.viewGrid.classList.add("active");
        elements.viewList.classList.remove("active");
        currentView = "grid";
        elements.matchesGrid.classList.remove("list-view");
        renderMatches();
    });

    elements.viewList.addEventListener("click", () => {
        elements.viewList.classList.add("active");
        elements.viewGrid.classList.remove("active");
        currentView = "list";
        elements.matchesGrid.classList.add("list-view");
        renderMatches();
    });

    // Search matches
    elements.searchInput.addEventListener("input", (e) => {
        currentSearchQuery = e.target.value.toLowerCase().trim();
        renderMatches();
    });

    // Back to top click
    elements.backToTop.addEventListener("click", () => {
        window.scrollTo({ top: 0, behavior: "smooth" });
    });

    // Player Modal Close Actions
    elements.playerCloseBtn.addEventListener("click", closePlayerModal);
    elements.playerModalCloseOverlay.addEventListener("click", closePlayerModal);

    // Chat Actions
    elements.chatSend.addEventListener("click", handleSendMessage);
    elements.chatInput.addEventListener("keypress", (e) => {
        if (e.key === "Enter") handleSendMessage();
    });

    // Periodically update scores to simulate live experience
    setInterval(simulateLiveUpdates, 5000);
});

// ==========================================================================
// CORE DATA RENDERING & LOGIC
// ==========================================================================

// Calculate counts for sports and statistics counters dynamically
function updateStatsAndCounts() {
    const liveCount = MATCHES_DATA.filter(m => m.status === "live").length;
    const todayCount = MATCHES_DATA.filter(m => m.status === "live" || m.status === "upcoming").length;
    
    if (elements.statLive) elements.statLive.textContent = liveCount;
    if (elements.statToday) elements.statToday.textContent = todayCount;

    // Set filter counts
    elements.sportFilters.forEach(card => {
        const sport = card.getAttribute("data-sport");
        let count = 0;
        
        const matchesForTime = MATCHES_DATA.filter(m => {
            if (currentTimeFilter === "today") {
                return m.status === "live" || m.status === "upcoming";
            } else if (currentTimeFilter === "upcoming") {
                return m.status === "upcoming";
            } else {
                return m.status === "yesterday";
            }
        });

        if (sport === "all") {
            count = matchesForTime.length;
        } else {
            count = matchesForTime.filter(m => m.sport === sport).length;
        }
        
        const countSpan = card.querySelector(".sport-count");
        if (countSpan) countSpan.textContent = count;
    });
}

// Generate the scrolling Live Score ticker at the top of page
function renderLiveTicker() {
    elements.tickerContent.innerHTML = "";
    const liveMatches = MATCHES_DATA.filter(m => m.status === "live");

    if (liveMatches.length === 0) {
        elements.tickerContent.innerHTML = `<div class="ticker-match">No matches currently live. Check schedule below.</div>`;
        return;
    }

    // Duplicate content twice to guarantee a smooth infinite scrolling loop
    const matchesList = [...liveMatches, ...liveMatches];
    matchesList.forEach(match => {
        const tickerItem = document.createElement("div");
        tickerItem.className = "ticker-match";
        tickerItem.innerHTML = `
            <span class="teams">${match.team1.logo} ${match.team1.name} vs ${match.team2.name} ${match.team2.logo}</span>
            <span class="score">${match.team1.score} - ${match.team2.score}</span>
            <span class="time">${match.statusText}</span>
        `;
        elements.tickerContent.appendChild(tickerItem);
    });
}

// Main rendering engine for Match Cards (Grid/List UI)
function renderMatches() {
    elements.matchesGrid.innerHTML = "";
    
    // Filter matches based on category, timeframe and search query
    const filtered = MATCHES_DATA.filter(match => {
        const matchesSport = currentSportFilter === "all" || match.sport === currentSportFilter;
        
        let matchesTime = false;
        if (currentTimeFilter === "today") {
            matchesTime = match.status === "live" || match.status === "upcoming";
        } else if (currentTimeFilter === "upcoming") {
            matchesTime = match.status === "upcoming";
        } else if (currentTimeFilter === "yesterday") {
            matchesTime = match.status === "yesterday";
        }

        const matchesSearch = match.team1.name.toLowerCase().includes(currentSearchQuery) || 
                              match.team2.name.toLowerCase().includes(currentSearchQuery) ||
                              match.league.toLowerCase().includes(currentSearchQuery);
        return matchesSport && matchesTime && matchesSearch;
    });

    updateStatsAndCounts();

    if (filtered.length === 0) {
        elements.noMatches.classList.remove("hidden");
        return;
    }

    elements.noMatches.classList.add("hidden");

    filtered.forEach(match => {
        const matchCard = document.createElement("div");
        matchCard.className = `match-card ${match.status}`;
        
        // Dynamic Meta status row
        let statusHtml = "";
        if (match.status === "live") {
            statusHtml = `<span class="match-status live"><span class="live-dot pulse"></span>${match.statusText}</span>`;
        } else if (match.status === "upcoming") {
            statusHtml = `<span class="match-status upcoming"><i class="far fa-clock"></i> ${match.statusText}</span>`;
        } else {
            statusHtml = `<span class="match-status completed">FT</span>`;
        }

        // Action button based on availability of live streams
        let actionBtnHtml = "";
        if (match.status === "live") {
            actionBtnHtml = `<button class="watch-btn" onclick="openPlayer('${match.id}')"><i class="fas fa-play-circle"></i> Watch Live</button>`;
        } else if (match.status === "upcoming") {
            actionBtnHtml = `<button class="watch-btn btn-ghost" disabled><i class="far fa-bell"></i> Notify Me</button>`;
        } else {
            actionBtnHtml = `<button class="watch-btn btn-ghost" disabled>Completed</button>`;
        }

        matchCard.innerHTML = `
            <div class="match-meta">
                <span class="league-badge">${match.league}</span>
                ${statusHtml}
            </div>
            <div class="match-teams">
                <div class="team-row">
                    <div class="team-info">
                        <span class="team-logo">${match.team1.logo}</span>
                        <span class="team-name">${match.team1.name}</span>
                    </div>
                    <span class="team-score">${match.team1.score}</span>
                </div>
                <div class="team-row">
                    <div class="team-info">
                        <span class="team-logo">${match.team2.logo}</span>
                        <span class="team-name">${match.team2.name}</span>
                    </div>
                    <span class="team-score">${match.team2.score}</span>
                </div>
            </div>
            <div class="match-footer">
                <div class="match-source-preview">
                    <i class="fas fa-satellite"></i>
                    <span>${match.sources.length} sources available</span>
                </div>
                ${actionBtnHtml}
            </div>
        `;
        elements.matchesGrid.appendChild(matchCard);
    });
}

// Simulated real-time match events (Score changes & timer updates)
function simulateLiveUpdates() {
    MATCHES_DATA.forEach(match => {
        if (match.status === "live") {
            // Update time indicator
            if (match.statusText.includes("Live - ")) {
                const minMatch = match.statusText.match(/\d+/);
                if (minMatch) {
                    let min = parseInt(minMatch[0]) + 1;
                    if (min > 90) min = 90;
                    match.statusText = `Live - ${min}'`;
                }
            }

            // Small chance of score change
            if (Math.random() < 0.08) {
                if (match.sport === "football") {
                    if (Math.random() > 0.5) match.team1.score++;
                    else match.team2.score++;
                } else if (match.sport === "basketball") {
                    match.team1.score += Math.floor(Math.random() * 3) + 1;
                    match.team2.score += Math.floor(Math.random() * 3) + 1;
                }
            }
        }
    });

    renderLiveTicker();
    renderMatches();
    
    // Update active player details if open
    if (selectedMatch && selectedMatch.status === "live") {
        const currentMatchState = MATCHES_DATA.find(m => m.id === selectedMatch.id);
        if (currentMatchState) {
            elements.playerMatchInfo.innerHTML = `
                <span class="player-match-teams">${currentMatchState.team1.name} ${currentMatchState.team1.score} - ${currentMatchState.team2.score} ${currentMatchState.team2.name}</span>
                <span class="player-match-league">${currentMatchState.league} | ${currentMatchState.statusText}</span>
            `;
        }
    }
}

// ==========================================================================
// WEEKLY SCHEDULE BUILDER
// ==========================================================================

function setupWeeklySchedule() {
    const daysContainer = document.getElementById("schedule-days");
    const listContainer = document.getElementById("schedule-list");
    if (!daysContainer || !listContainer) return;

    const days = ["Mon", "Tue", "Wed", "Thu", "Fri", "Sat", "Sun"];
    daysContainer.innerHTML = "";
    
    days.forEach((day, index) => {
        const btn = document.createElement("button");
        btn.className = `schedule-day-btn ${index === 3 ? 'active' : ''}`;
        btn.textContent = day;
        btn.addEventListener("click", () => {
            document.querySelectorAll(".schedule-day-btn").forEach(b => b.classList.remove("active"));
            btn.classList.add("active");
            renderScheduleList(day);
        });
        daysContainer.appendChild(btn);
    });

    renderScheduleList("Thu");
}

function renderScheduleList(day) {
    const listContainer = document.getElementById("schedule-list");
    listContainer.innerHTML = "";

    // Generate simulated schedule items based on the day
    const scheduleItems = [
        { time: "18:00", league: "F1 GP Practice", team1: "Ferrari", team2: "McLaren", sport: "f1" },
        { time: "20:30", league: "IPL 2026", team1: "Chennai Super Kings", team2: "Delhi Capitals", sport: "cricket" },
        { time: "22:45", league: "Serie A Matchday", team1: "Napoli", team2: "Inter Milan", sport: "football" },
        { time: "02:15", league: "NBA Finals", team1: "Miami Heat", team2: "Golden State", sport: "basketball" }
    ];

    scheduleItems.forEach(item => {
        const row = document.createElement("div");
        row.className = "schedule-item";
        row.innerHTML = `
            <div class="schedule-time-league">
                <span class="schedule-time">${item.time}</span>
                <span class="schedule-league">${item.league}</span>
            </div>
            <div class="schedule-teams">
                ${item.team1} vs ${item.team2}
            </div>
            <div class="schedule-action">
                <button class="watch-btn btn-ghost" disabled><i class="far fa-bell"></i> Remind</button>
            </div>
        `;
        listContainer.appendChild(row);
    });
}

// ==========================================================================
// STREAMS & LIVE CHAT SIMULATION
// ==========================================================================

window.openPlayer = function(matchId) {
    const match = MATCHES_DATA.find(m => m.id === matchId);
    if (!match || match.sources.length === 0) return;

    selectedMatch = match;
    elements.playerModal.classList.add("active");
    document.body.style.overflow = "hidden"; // Prevent body scroll

    // Render Match Info inside player
    elements.playerMatchInfo.innerHTML = `
        <span class="player-match-teams">${match.team1.name} ${match.team1.score} - ${match.team2.score} ${match.team2.name}</span>
        <span class="player-match-league">${match.league} | ${match.statusText}</span>
    `;

    // Render source selector tabs
    elements.sourceTabs.innerHTML = "";
    match.sources.forEach((source, index) => {
        const sourceBtn = document.createElement("button");
        sourceBtn.className = `source-tab-btn ${index === 0 ? 'active' : ''}`;
        sourceBtn.textContent = source.name;
        sourceBtn.addEventListener("click", () => {
            document.querySelectorAll(".source-tab-btn").forEach(b => b.classList.remove("active"));
            sourceBtn.classList.add("active");
            loadStreamSource(source);
        });
        elements.sourceTabs.appendChild(sourceBtn);
    });

    // Load first stream by default
    loadStreamSource(match.sources[0]);

    // Initialize Chat Simulation
    elements.chatMessages.innerHTML = "";
    elements.chatCount.textContent = Math.floor(Math.random() * 8000) + 1200;
    startChatSimulation();
};

function loadStreamSource(source) {
    elements.playerPlaceholder.classList.add("hidden");
    elements.playerIframe.classList.remove("hidden");
    elements.playerIframe.src = source.url;
}

function closePlayerModal() {
    elements.playerModal.classList.remove("active");
    document.body.style.overflow = ""; // Restore scroll
    elements.playerIframe.src = "";
    selectedMatch = null;
    clearInterval(chatTimer);
}

// Live Chat module - periodically inject messages simulating crowd
function startChatSimulation() {
    clearInterval(chatTimer);
    
    // Load some starting messages
    for (let i = 0; i < 4; i++) {
        appendChatMessage(
            CHAT_USERS[Math.floor(Math.random() * CHAT_USERS.length)],
            CHAT_PHRASES[Math.floor(Math.random() * CHAT_PHRASES.length)],
            false
        );
    }

    // Start timer for periodic additions
    chatTimer = setInterval(() => {
        appendChatMessage(
            CHAT_USERS[Math.floor(Math.random() * CHAT_USERS.length)],
            CHAT_PHRASES[Math.floor(Math.random() * CHAT_PHRASES.length)],
            true
        );
        
        // Randomly fluctuate online viewer count
        const currentCount = parseInt(elements.chatCount.textContent);
        const fluctuation = Math.floor(Math.random() * 20) - 10;
        elements.chatCount.textContent = currentCount + fluctuation;
    }, 3000);
}

function appendChatMessage(username, message, scroll = true) {
    const msgElement = document.createElement("div");
    msgElement.className = "chat-msg";
    
    // Choose random color for username for a premium visual flow
    const hash = username.split('').reduce((acc, char) => acc + char.charCodeAt(0), 0);
    const hue = hash % 360;
    
    msgElement.innerHTML = `
        <span class="chat-msg-user" style="color: hsl(${hue}, 85%, 70%)">${username}</span>
        <span class="chat-msg-text">${message}</span>
    `;
    
    elements.chatMessages.appendChild(msgElement);
    
    if (scroll) {
        elements.chatMessages.scrollTop = elements.chatMessages.scrollHeight;
    }
}

function handleSendMessage() {
    const text = elements.chatInput.value.trim();
    if (!text) return;

    appendChatMessage("You", text, true);
    elements.chatInput.value = "";
}
