// Global state
const state = {
    view: 'login', // 'login', 'chat', 'downloads'
    accountId: null,
    gameState: null,
    connected: false,
    muted: false,
    micEnabled: false,
    pollInterval: null
};

// SVG Icons
const icons = {
    users: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M16 21v-2a4 4 0 0 0-4-4H6a4 4 0 0 0-4 4v2"/>ircle cx="9" cy="7" r="4"/><path d="M22 21v-2a4 4 0 0 0-3-3.87"/><path d="M16 3.13a4 4 0 0 1 0 7.75"/></svg>',
    download: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M21 15v4a2 2 0 0 1-2 2H5a2 2 0 0 1-2-2v-4"/><polyline points="7 10 12 15 17 10"/><line x1="12" y1="15" x2="12" y2="3"/></svg>',
    monitor: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="2" y="3" width="20" height="14" rx="2" ry="2"/><line x1="8" y1="21" x2="16" y2="21"/><line x1="12" y1="17" x2="12" y2="21"/></svg>',
    wifi: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M5 12.55a11 11 0 0 1 14.08 0"/><path d="M1.42 9a16 16 0 0 1 21.16 0"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    wifiOff: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M16.72 11.06A10.94 10.94 0 0 1 19 12.55"/><path d="M5 12.55a10.94 10.94 0 0 1 5.17-2.39"/><path d="M10.71 5.05A16 16 0 0 1 22.58 9"/><path d="M1.42 9a15.91 15.91 0 0 1 4.7-2.88"/><path d="M8.53 16.11a6 6 0 0 1 6.95 0"/><line x1="12" y1="20" x2="12.01" y2="20"/></svg>',
    volume2: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><path d="M19.07 4.93a10 10 0 0 1 0 14.14M15.54 8.46a5 5 0 0 1 0 7.07"/></svg>',
    volumeX: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polygon points="11 5 6 9 2 9 2 15 6 15 11 19 11 5"/><line x1="23" y1="9" x2="17" y2="15"/><line x1="17" y1="9" x2="23" y2="15"/></svg>',
    mic: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M12 1a3 3 0 0 0-3 3v8a3 3 0 0 0 6 0V4a3 3 0 0 0-3-3z"/><path d="M19 10v2a7 7 0 0 1-14 0v-2"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    micOff: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="1" y1="1" x2="23" y2="23"/><path d="M9 9v3a3 3 0 0 0 5.12 2.12M15 9.34V4a3 3 0 0 0-5.94-.6"/><path d="M17 16.95A7 7 0 0 1 5 12v-2m14 0v2a7 7 0 0 1-.11 1.23"/><line x1="12" y1="19" x2="12" y2="23"/><line x1="8" y1="23" x2="16" y2="23"/></svg>',
    settings: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">ircle cx="12" cy="12" r="3"/><path d="M12 1v6m0 6v6m5.657-13.657l-4.243 4.243m-2.828 2.828l-4.243 4.243m16.971 1.414l-4.243-4.243m-2.828-2.828l-4.243-4.243"/></svg>',
    logOut: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 21H5a2 2 0 0 1-2-2V5a2 2 0 0 1 2-2h4"/><polyline points="16 17 21 12 16 7"/><line x1="21" y1="12" x2="9" y2="12"/></svg>',
    arrowLeft: '<svg xmlns="http://www.w3.org/2000/svg" width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="19" y1="12" x2="5" y2="12"/><polyline points="12 19 5 12 12 5"/></svg>',
    check: '<svg xmlns="http://www.w3.org/2000/svg" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>'
};

// Initialize app
function init() {
    render();
}

// Main render function
function render() {
    const app = document.getElementById('app');
    
    if (state.view === 'login') {
        app.innerHTML = renderLoginScreen();
        attachLoginListeners();
    } else if (state.view === 'chat') {
        app.innerHTML = renderChatInterface();
        attachChatListeners();
        if (!state.pollInterval) {
            connectToGame();
        }
    } else if (state.view === 'downloads') {
        app.innerHTML = renderDownloadPage();
        attachDownloadListeners();
    }
}

// Login Screen
function renderLoginScreen() {
    return `
        <div class="login-screen">
            <div class="login-bg-grid"></div>
            <div class="login-bg-gradient-1"></div>
            <div class="login-bg-gradient-2"></div>
            
            <div class="login-container">
                <div class="login-card">
                    <div class="login-header">
                        <h1 class="login-title">EHL Proximity Chat</h1>
                        <p class="login-subtitle">Connect your Among Us account</p>
                    </div>
                    
                    <div class="form-group">
                        <label class="form-label">Friend Code</label>
                        <div class="input-wrapper">
                            <div class="input-icon">${icons.users}</div>
                            <input 
                                type="text" 
                                id="friendCodeInput"
                                class="form-input" 
                                placeholder="username#1234"
                            />
                        </div>
                    </div>
                    
                    <button class="btn btn-primary" id="connectBtn">
                        Connect
                    </button>
                    
                    <div class="divider">
                        <div class="divider-text"><span>OR</span></div>
                    </div>
                    
                    <input type="file" id="fileInput" accept="image/*" class="hidden" />
                    <button class="btn btn-secondary" id="uploadBtn">
                        <div class="input-icon">${icons.monitor}</div>
                        Upload Screenshot
                    </button>
                    <p class="hint-text">Screenshot your friend code from My Account page</p>
                    
                    <div id="errorMessage" class="error-message hidden"></div>
                    
                    <div class="footer-divider">
                        <button class="btn btn-secondary" id="downloadsBtn">
                            <div class="input-icon">${icons.download}</div>
                            Download Desktop/Mobile Apps
                        </button>
                    </div>
                    
                    <p class="footer-text">Endless Host Link by Den6211</p>
                </div>
            </div>
        </div>
    `;
}

function attachLoginListeners() {
    document.getElementById('connectBtn').addEventListener('click', handleManualLogin);
    document.getElementById('friendCodeInput').addEventListener('keydown', (e) => {
        if (e.key === 'Enter') handleManualLogin();
    });
    document.getElementById('uploadBtn').addEventListener('click', () => {
        document.getElementById('fileInput').click();
    });
    document.getElementById('fileInput').addEventListener('change', handleScreenshotUpload);
    document.getElementById('downloadsBtn').addEventListener('click', () => {
        state.view = 'downloads';
        render();
    });
}

function handleManualLogin() {
    const friendCode = document.getElementById('friendCodeInput').value.trim();
    const errorEl = document.getElementById('errorMessage');
    
    if (!friendCode) {
        showError('Please enter your friend code');
        return;
    }
    
    if (!friendCode.includes('#')) {
        showError('Invalid friend code format. Use username#1234');
        return;
    }
    
    state.accountId = friendCode;
    state.view = 'chat';
    render();
}

function handleScreenshotUpload(e) {
    const file = e.target.files?.[0];
    if (!file) return;
    
    showError('Screenshot upload feature coming soon! Please enter friend code manually.');
}

function showError(message) {
    const errorEl = document.getElementById('errorMessage');
    errorEl.textContent = message;
    errorEl.classList.remove('hidden');
}

// Chat Interface
function renderChatInterface() {
    return `
        <div class="chat-interface">
            <div class="chat-container">
                <div class="chat-header">
                    <div class="chat-header-left">
                        <h1 class="chat-title">EHL Proximity Chat</h1>
                        <div class="connection-status">
                            ${state.connected ? 
                                `${icons.wifi}<span class="status-text status-connected">Connected</span>` :
                                `${icons.wifiOff}<span class="status-text status-disconnected">Disconnected</span>`
                            }
                        </div>
                    </div>
                    
                    <div class="chat-controls">
                        <button class="control-btn ${state.muted ? 'control-btn-muted' : 'control-btn-default'}" id="muteBtn">
                            ${state.muted ? icons.volumeX : icons.volume2}
                        </button>
                        <button class="control-btn ${state.micEnabled ? 'control-btn-active' : 'control-btn-default'}" id="micBtn">
                            ${state.micEnabled ? icons.mic : icons.micOff}
                        </button>
                        <button class="control-btn control-btn-default" id="settingsBtn">
                            ${icons.settings}
                        </button>
                        <button class="control-btn control-btn-default" id="logoutBtn">
                            ${icons.logOut}
                        </button>
                    </div>
                </div>
                
                <div class="game-state-card">
                    ${state.gameState ? renderGameState() : renderWaitingState()}
                </div>
            </div>
        </div>
    `;
}

function renderGameState() {
    const gs = state.gameState;
    return `
        <div class="game-stats-grid">
            <div class="stat-card">
                <div class="stat-label">Game State</div>
                <div class="stat-value">${gs.state || 'Unknown'}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Map</div>
                <div class="stat-value">${gs.map || 'Unknown'}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Players</div>
                <div class="stat-value">${gs.players?.length || 0}</div>
            </div>
            <div class="stat-card">
                <div class="stat-label">Lobby Code</div>
                <div class="stat-value">${gs.lobby || 'N/A'}</div>
            </div>
        </div>
        
        <div class="players-section">
            <h3 class="section-title">Players in Game</h3>
            <div class="player-list">
                ${gs.players?.map(player => `
                    <div class="player-card">
                        <div class="player-info">
                            <div class="player-status-dot ${player.alive ? 'status-alive' : 'status-dead'}"></div>
                            <span>${player.name}</span>
                            <div class="player-badges">
                                ${player.impostor ? '<span class="badge badge-impostor">Impostor</span>' : ''}
                                ${player.inVent ? '<span class="badge badge-vent">In Vent</span>' : ''}
                            </div>
                        </div>
                        <div class="player-position">
                            Position: ${player.x?.toFixed(1)}, ${player.y?.toFixed(1)}
                        </div>
                    </div>
                `).join('') || '<p class="waiting-text">No players in game</p>'}
            </div>
        </div>
    `;
}

function renderWaitingState() {
    return `
        <div class="waiting-state">
            <p class="waiting-text">Waiting for game data...</p>
            <p class="waiting-hint">Make sure the Among Us mod is installed and you're hosting a lobby</p>
        </div>
    `;
}

function attachChatListeners() {
    document.getElementById('muteBtn')?.addEventListener('click', () => {
        state.muted = !state.muted;
        render();
    });
    
    document.getElementById('micBtn')?.addEventListener('click', () => {
        state.micEnabled = !state.micEnabled;
        render();
    });
    
    document.getElementById('settingsBtn')?.addEventListener('click', () => {
        alert('Settings coming soon!');
    });
    
    document.getElementById('logoutBtn')?.addEventListener('click', () => {
        if (state.pollInterval) {
            clearInterval(state.pollInterval);
            state.pollInterval = null;
        }
        state.view = 'login';
        state.accountId = null;
        state.gameState = null;
        state.connected = false;
        render();
    });
}

// Game connection
function connectToGame() {
    state.pollInterval = setInterval(async () => {
        try {
            const response = await fetch(`/api/game-state?friendCode=${state.accountId}`);
            const data = await response.json();
            
            if (data) {
                state.gameState = data;
                state.connected = true;
            } else {
                state.connected = false;
            }
            render();
        } catch (error) {
            console.error('Connection failed:', error);
            state.connected = false;
            render();
        }
    }, 1000);
}

// Download Page
function renderDownloadPage() {
    const downloads = [
        {
            name: 'Windows',
            description: 'Windows 10/11 64-bit',
            fileName: 'EHL-ProximityChat-Setup.exe',
            size: '85 MB',
            color: 'linear-gradient(to bottom right, #3b82f6, #06b6d4)',
            icon: '🪟'
        },
        {
            name: 'macOS',
            description: 'macOS 11+ (Intel & Apple Silicon)',
            fileName: 'EHL-ProximityChat.dmg',
            size: '90 MB',
            color: 'linear-gradient(to bottom right, #9ca3af, #6b7280)',
            icon: '🍎'
        },
        {
            name: 'Linux',
            description: 'Ubuntu/Debian (.deb & AppImage)',
            fileName: 'EHL-ProximityChat.AppImage',
            size: '80 MB',
            color: 'linear-gradient(to bottom right, #f97316, #eab308)',
            icon: '🐧'
        },
        {
            name: 'Android',
            description: 'Android 8.0+ APK',
            fileName: 'EHL-ProximityChat.apk',
            size: '45 MB',
            color: 'linear-gradient(to bottom right, #22c55e, #10b981)',
            icon: '📱'
        },
        {
            name: 'iOS',
            description: 'iOS 14+ (TestFlight)',
            fileName: 'TestFlight Link',
            size: '50 MB',
            color: 'linear-gradient(to bottom right, #ec4899, #f43f5e)',
            icon: '📱'
        }
    ];

    return `
        <div class="download-page">
            <div class="download-bg-grid"></div>
            <div class="login-bg-gradient-1"></div>
            <div class="login-bg-gradient-2"></div>
            
            <div class="download-container">
                <div class="download-header">
                    <button class="back-btn" id="backBtn">
                        ${icons.arrowLeft}
                    </button>
                    <div>
                        <h1 class="login-title">Download EHL Proximity Chat</h1>
                        <p class="login-subtitle">Choose your platform</p>
                    </div>
                </div>
                
                <div class="download-grid">
                    ${downloads.map(dl => `
                        <div class="download-card">
                            <div class="platform-icon" style="background: ${dl.color}">
                                ${dl.icon}
                            </div>
                            <h3 class="platform-name">${dl.name}</h3>
                            <p class="platform-desc">${dl.description}</p>
                            <div class="download-footer">
                                <span class="file-size">${dl.size}</span>
                                <button class="download-btn" style="background: ${dl.color}" onclick="handleDownload('${dl.fileName}')">
                                    Download
                                </button>
                            </div>
                        </div>
                    `).join('')}
                </div>
                
                <div class="features-card">
                    <h2 class="section-title">App Features</h2>
                    <div class="features-list">
                        <div class="feature-item">
                            <span class="feature-icon">${icons.check}</span>
                            <span>Local voice processing - compute distances on your device</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">${icons.check}</span>
                            <span>System tray integration - runs in background</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">${icons.check}</span>
                            <span>Picture-in-Picture overlay</span>
                        </div>
                        <div class="feature-item">
                            <span class="feature-icon">${icons.check}</span>
                            <span>Push-to-talk and voice activation</span>
                        </div>
                    </div>
                </div>
                
                <p class="footer-text">Endless Host Link by Den6211</p>
            </div>
        </div>
    `;
}

function attachDownloadListeners() {
    document.getElementById('backBtn')?.addEventListener('click', () => {
        state.view = 'login';
        render();
    });
}

function handleDownload(fileName) {
    alert(`Download ${fileName}\n\nVisit github.com/yourrepo to download the latest release.`);
}

// Start the app
document.addEventListener('DOMContentLoaded', init);
