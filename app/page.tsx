'use client';
import React, { useState, useEffect, useRef } from 'react';
import { Users, Download, Settings, Wifi, WifiOff, Volume2, VolumeX, Mic, MicOff, LogOut, Monitor } from 'lucide-react';

// Main App Component
export default function EHLProximityChat() {
  const [view, setView] = useState('login'); // 'login', 'chat', 'downloads'
  const [accountId, setAccountId] = useState('');
  const [gameState, setGameState] = useState(null);
  const [connected, setConnected] = useState(false);
  const [muted, setMuted] = useState(false);
  const [micEnabled, setMicEnabled] = useState(false);
  
  // WebSocket connection for real-time updates
  const wsRef = useRef(null);
  
  useEffect(() => {
    if (view === 'chat' && accountId) {
      connectToGame();
    }
    
    return () => {
      if (wsRef.current) {
        wsRef.current.close();
      }
    };
  }, [view, accountId]);
  
  const connectToGame = async () => {
    try {
      // Poll for game state every second
      const pollInterval = setInterval(async () => {
        const response = await fetch(`/api/game-state?friendCode=${accountId}`);
        const data = await response.json();
        
        if (data) {
          setGameState(data);
          setConnected(true);
        } else {
          setConnected(false);
        }
      }, 1000);
      
      return () => clearInterval(pollInterval);
    } catch (error) {
      console.error('Connection failed:', error);
      setConnected(false);
    }
  };
  
  const handleLogin = (friendCode) => {
    setAccountId(friendCode);
    setView('chat');
  };
  
  if (view === 'downloads') {
    return <DownloadPage onBack={() => setView('login')} />;
  }
  
  if (view === 'login') {
    return <LoginScreen onLogin={handleLogin} onShowDownloads={() => setView('downloads')} />;
  }
  
  return (
    <ProximityChatInterface 
      gameState={gameState}
      connected={connected}
      muted={muted}
      micEnabled={micEnabled}
      onToggleMute={() => setMuted(!muted)}
      onToggleMic={() => setMicEnabled(!micEnabled)}
      onLogout={() => {
        setView('login');
        setAccountId('');
      }}
    />
  );
}

// Login Screen Component
function LoginScreen({ onLogin, onShowDownloads }) {
  const [friendCode, setFriendCode] = useState('');
  const [error, setError] = useState('');
  const [isUploading, setIsUploading] = useState(false);
  const fileInputRef = useRef(null);
  
  const handleManualLogin = () => {
    if (!friendCode.trim()) {
      setError('Please enter your friend code');
      return;
    }
    
    if (!friendCode.includes('#')) {
      setError('Invalid friend code format. Use: username#1234');
      return;
    }
    
    onLogin(friendCode);
  };
  
  const handleScreenshotUpload = async (e) => {
    const file = e.target.files?.[0];
    if (!file) return;
    
    setIsUploading(true);
    setError('');
    
    try {
      const formData = new FormData();
      formData.append('screenshot', file);
      
      const response = await fetch('/api/verify-account', {
        method: 'POST',
        body: formData,
      });
      
      const data = await response.json();
      
      if (data.success && data.friendCode) {
        onLogin(data.friendCode);
      } else {
        setError(data.error || 'Could not detect friend code from screenshot');
      }
    } catch {
      setError('Upload failed. Please try again.');
    } finally {
      setIsUploading(false);
    }
  };
  
  return (
    <div className="min-h-screen bg-black flex items-center justify-center p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      
      <div className="absolute top-20 left-20 w-96 h-96 bg-cyan-500/20 rounded-full blur-3xl animate-pulse" />
      <div className="absolute bottom-20 right-20 w-96 h-96 bg-purple-500/20 rounded-full blur-3xl animate-pulse" style={{ animationDelay: '700ms' }} />
      
      <div className="relative z-10 w-full max-w-md">
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-cyan-500/50 rounded-2xl shadow-2xl shadow-cyan-500/20 p-8">
          <div className="text-center mb-8">
            <h1 className="text-4xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400 mb-2">
              EHL Proximity Chat
            </h1>
            <p className="text-zinc-400">Connect your Among Us account</p>
          </div>
          
          <div className="space-y-4 mb-6">
            <div>
              <label className="text-sm text-zinc-400 mb-2 block">Friend Code</label>
              <div className="relative">
                <Users className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-cyan-400" />
                <input
                  type="text"
                  placeholder="username#1234"
                  value={friendCode}
                  onChange={(e) => {
                    setFriendCode(e.target.value);
                    setError('');
                  }}
                  onKeyDown={(e) => e.key === 'Enter' && handleManualLogin()}
                  className="w-full pl-11 pr-4 py-3 bg-zinc-800/50 border border-zinc-700 focus:border-cyan-500 rounded-lg text-white placeholder:text-zinc-500 outline-none transition-colors"
                />
              </div>
            </div>
            
            <button
              onClick={handleManualLogin}
              className="w-full py-3 bg-gradient-to-r from-cyan-500 to-purple-500 hover:from-cyan-600 hover:to-purple-600 text-white font-semibold rounded-lg transition-all"
            >
              Connect
            </button>
          </div>
          
          <div className="relative my-6">
            <div className="absolute inset-0 flex items-center">
              <div className="w-full border-t border-zinc-700" />
            </div>
            <div className="relative flex justify-center text-sm">
              <span className="px-4 bg-zinc-900 text-zinc-500">OR</span>
            </div>
          </div>
          
          <div>
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              onChange={handleScreenshotUpload}
              className="hidden"
            />
            <button
              onClick={() => fileInputRef.current?.click()}
              disabled={isUploading}
              className="w-full py-3 border border-zinc-700 hover:border-cyan-500 text-zinc-300 hover:text-white rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <Monitor className="w-5 h-5" />
              {isUploading ? 'Processing...' : 'Upload Screenshot'}
            </button>
            <p className="text-xs text-zinc-500 mt-2 text-center">Screenshot your friend code from My Account page</p>
          </div>
          
          {error && (
            <div className="mt-4 p-3 bg-red-500/10 border border-red-500/50 rounded-lg text-red-400 text-sm">
              {error}
            </div>
          )}
          
          <div className="mt-6 pt-6 border-t border-zinc-800">
            <button
              onClick={onShowDownloads}
              className="w-full py-3 text-cyan-400 hover:text-cyan-300 hover:bg-cyan-500/10 rounded-lg transition-all flex items-center justify-center gap-2"
            >
              <Download className="w-5 h-5" />
              Download Desktop/Mobile Apps
            </button>
          </div>
        </div>
        
        <p className="text-center text-zinc-600 text-sm mt-6">Endless Host Link by Den6211</p>
      </div>
    </div>
  );
}

// Download Page Component
function DownloadPage({ onBack }) {
  const downloads = [
    {
      name: 'Windows',
      description: 'Windows 10/11 (64-bit)',
      fileName: 'EHL-ProximityChat-Setup.exe',
      size: '~85 MB',
      color: 'from-blue-500 to-cyan-500',
      icon: '????',
    },
    {
      name: 'macOS',
      description: 'macOS 11+ (Intel & Apple Silicon)',
      fileName: 'EHL-ProximityChat.dmg',
      size: '~90 MB',
      color: 'from-gray-400 to-gray-600',
      icon: '????',
    },
    {
      name: 'Linux',
      description: 'Ubuntu/Debian (.deb) & AppImage',
      fileName: 'EHL-ProximityChat.AppImage',
      size: '~80 MB',
      color: 'from-orange-500 to-yellow-500',
      icon: '????',
    },
    {
      name: 'Android',
      description: 'Android 8.0+ (APK)',
      fileName: 'EHL-ProximityChat.apk',
      size: '~45 MB',
      color: 'from-green-500 to-emerald-500',
      icon: '????',
    },
    {
      name: 'iOS',
      description: 'iOS 14+ (TestFlight)',
      fileName: 'TestFlight Link',
      size: '~50 MB',
      color: 'from-pink-500 to-rose-500',
      icon: '????',
    },
  ];
  
  const handleDownload = (fileName) => {
    alert(`Download: ${fileName}\n\nNote: Visit github.com/yourrepo to download the latest release.`);
  };
  
  return (
    <div className="min-h-screen bg-black text-white p-4 relative overflow-hidden">
      <div className="absolute inset-0 bg-[linear-gradient(to_right,#0a0a0a_1px,transparent_1px),linear-gradient(to_bottom,#0a0a0a_1px,transparent_1px)] bg-[size:4rem_4rem]" />
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan-500/10 rounded-full blur-3xl" />
      <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500/10 rounded-full blur-3xl" />
      
      <div className="relative z-10 max-w-4xl mx-auto">
        <div className="flex items-center gap-4 mb-8">
          <button onClick={onBack} className="p-2 text-zinc-400 hover:text-white transition-colors">
            ???
          </button>
          <div>
            <h1 className="text-3xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              Download EHL Proximity Chat
            </h1>
            <p className="text-zinc-400">Choose your platform</p>
          </div>
        </div>
        
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-4">
          {downloads.map((download) => (
            <div
              key={download.name}
              className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 hover:border-cyan-500/50 rounded-xl p-6 transition-all hover:shadow-lg hover:shadow-cyan-500/10"
            >
              <div className={`w-12 h-12 rounded-lg bg-gradient-to-br ${download.color} flex items-center justify-center mb-4 text-2xl`}>
                {download.icon}
              </div>
              <h3 className="text-xl font-semibold mb-1">{download.name}</h3>
              <p className="text-zinc-400 text-sm mb-4">{download.description}</p>
              <div className="flex items-center justify-between">
                <span className="text-xs text-zinc-500">{download.size}</span>
                <button
                  onClick={() => handleDownload(download.fileName)}
                  className={`px-4 py-2 bg-gradient-to-r ${download.color} hover:opacity-90 rounded-lg text-sm font-medium transition-opacity`}
                >
                  Download
                </button>
              </div>
            </div>
          ))}
        </div>
        
        <div className="mt-12 bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-xl p-6">
          <h2 className="text-xl font-semibold mb-4">App Features</h2>
          <ul className="space-y-2 text-zinc-400">
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1">???</span>
              <span>Local voice processing - compute distances on your device</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1">???</span>
              <span>System tray integration - runs in background</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1">???</span>
              <span>Picture-in-Picture overlay</span>
            </li>
            <li className="flex items-start gap-2">
              <span className="text-cyan-400 mt-1">???</span>
              <span>Push-to-talk and voice activation</span>
            </li>
          </ul>
        </div>
        
        <p className="text-center text-zinc-600 text-sm mt-8">Endless Host Link by Den6211</p>
      </div>
    </div>
  );
}

// Proximity Chat Interface Component
function ProximityChatInterface({ gameState, connected, muted, micEnabled, onToggleMute, onToggleMic, onLogout }) {
  const [showSettings, setShowSettings] = useState(false);
  
  return (
    <div className="min-h-screen bg-black text-white p-4">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="flex items-center justify-between mb-6">
          <div className="flex items-center gap-4">
            <h1 className="text-2xl font-bold text-transparent bg-clip-text bg-gradient-to-r from-cyan-400 to-purple-400">
              EHL Proximity Chat
            </h1>
            <div className="flex items-center gap-2">
              {connected ? (
                <>
                  <Wifi className="w-5 h-5 text-green-400" />
                  <span className="text-sm text-green-400">Connected</span>
                </>
              ) : (
                <>
                  <WifiOff className="w-5 h-5 text-red-400" />
                  <span className="text-sm text-red-400">Disconnected</span>
                </>
              )}
            </div>
          </div>
          
          <div className="flex items-center gap-2">
            <button
              onClick={onToggleMute}
              className={`p-3 rounded-lg transition-all ${muted ? 'bg-red-500/20 text-red-400' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              {muted ? <VolumeX className="w-5 h-5" /> : <Volume2 className="w-5 h-5" />}
            </button>
            
            <button
              onClick={onToggleMic}
              className={`p-3 rounded-lg transition-all ${micEnabled ? 'bg-green-500/20 text-green-400' : 'bg-zinc-800 text-zinc-400 hover:text-white'}`}
            >
              {micEnabled ? <Mic className="w-5 h-5" /> : <MicOff className="w-5 h-5" />}
            </button>
            
            <button
              onClick={() => setShowSettings(!showSettings)}
              className="p-3 bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors"
            >
              <Settings className="w-5 h-5" />
            </button>
            
            <button
              onClick={onLogout}
              className="p-3 bg-zinc-800 text-zinc-400 hover:text-white rounded-lg transition-colors"
            >
              <LogOut className="w-5 h-5" />
            </button>
          </div>
        </div>
        
        {/* Game State Display */}
        <div className="bg-zinc-900/80 backdrop-blur-xl border border-zinc-800 rounded-xl p-6">
          {gameState ? (
            <div>
              <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mb-6">
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="text-zinc-400 text-sm mb-1">Game State</div>
                  <div className="text-xl font-semibold">{gameState.state || 'Unknown'}</div>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="text-zinc-400 text-sm mb-1">Map</div>
                  <div className="text-xl font-semibold">{gameState.map || 'Unknown'}</div>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="text-zinc-400 text-sm mb-1">Players</div>
                  <div className="text-xl font-semibold">{gameState.players?.length || 0}</div>
                </div>
                <div className="bg-zinc-800/50 rounded-lg p-4">
                  <div className="text-zinc-400 text-sm mb-1">Lobby Code</div>
                  <div className="text-xl font-semibold">{gameState.lobby || 'N/A'}</div>
                </div>
              </div>
              
              <div className="space-y-2">
                <h3 className="text-lg font-semibold mb-3">Players in Game</h3>
                {gameState.players?.map((player, index) => (
                  <div key={index} className="bg-zinc-800/50 rounded-lg p-3 flex items-center justify-between">
                    <div className="flex items-center gap-3">
                      <div className={`w-3 h-3 rounded-full ${player.alive ? 'bg-green-400' : 'bg-red-400'}`} />
                      <span>{player.name}</span>
                      {player.impostor && <span className="text-xs bg-red-500/20 text-red-400 px-2 py-1 rounded">Impostor</span>}
                      {player.inVent && <span className="text-xs bg-purple-500/20 text-purple-400 px-2 py-1 rounded">In Vent</span>}
                    </div>
                    <div className="text-sm text-zinc-400">
                      Position: ({player.x?.toFixed(1)}, {player.y?.toFixed(1)})
                    </div>
                  </div>
                ))}
              </div>
            </div>
          ) : (
            <div className="text-center py-12">
              <p className="text-zinc-400 mb-2">Waiting for game data...</p>
              <p className="text-sm text-zinc-500">Make sure the Among Us mod is installed and you're hosting a lobby</p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
