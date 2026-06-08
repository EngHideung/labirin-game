// ── STRINGS ──────────────────────────────────────────────────
const STRINGS={
  id:{
    play:"▶ MULAI GAME",lang:"⚙ BAHASA",back:"← KEMBALI",next:"LEVEL BERIKUTNYA →",
    win:"LEVEL SELESAI!",perf:"⭐ SEMPURNA ⭐",good:"✓ BAGUS!",ok:"· SELESAI",
    hint:"WASD / ARROW untuk gerak | 1-8=Skill | P=Pause | R=Restart",
    wasd:"P1: WASD | P2: ARROW KEYS untuk bergerak",ver:"VERSI 5.5 · MULTIPLAYER EDITION",
    langTitle:"PILIH BAHASA",complete:"SEMUA LEVEL SELESAI!",replay:"MAIN LAGI",
    retry:"↺ COBA LAGI",clearConfirm:"Hapus semua highscore?",
    hsTitle:"🏆 HIGHSCORE",hsBest:"BEST RUNS",hsClear:"🗑 HAPUS SEMUA",hsBack:"← KEMBALI",
    hsEmpty:"Belum ada skor",
    guideTitle:"📖 CARA BERMAIN",
    modeNormal:"NORMAL",modeTime:"TIME ATTACK",modeFog:"FOG OF WAR",
    pauseTitle:"⏸ JEDA",resume:"▶ LANJUT",restart:"↺ RESTART",menuBtn:"← MENU",
    gameOver:"GAME OVER",deadEnemy:"Kena musuh atau perangkap!",deadTime:"⏱ WAKTU HABIS!",
    resultTitle:"📊 HASIL KAMU",newSkill:"🔓 SKILL BARU:",
    g_mission:"🎯 MISI UTAMA",
    g_missionText:"Kumpulkan semua Bintang (⭐) untuk membuka Pintu Keluar (🔒/★). Kamu tidak bisa keluar sebelum semua bintang terkumpul!",
    g_enemy:"👹 TIPE MUSUH",
    g_enemyNormal:"Normal (Merah): Patroli acak. Jika jarakmu dekat (radius 4), mereka mengejarmu!",
    g_enemyStalker:"Stalker / Hantu (Ungu): Lebih lambat, tapi bisa MENEMBUS DINDING labirin!",
    g_trap:"⚠️ PERANGKAP",
    g_trapMud:"Lumpur (Cokelat): Membuat gerakanmu melambat selama 3 detik.",
    g_trapSpike:"Duri (🛑): Muncul-hilang bergantian. Diinjak saat aktif = nyawa berkurang 1!",
    g_skill:"🔮 SKILL (Tombol 1-8 / Klik)",
    g_skills:["❄️ FREEZE [1]: Bekukan semua musuh 5 detik.","⚡ SPEED [2]: Gerak 2x cepat 8 detik.","🛡️ SHIELD [3]: Kebal dari musuh & duri 6 detik.","💣 BOMB [4]: Ledakkan musuh dalam radius 3 kotak.","🌀 WARP [5]: Teleport to start.","🧲 MAGNET [6]: Tarik semua bintang radius 4 kotak.","🌀 RECALL [7]: Teleport langsung ke pintu keluar.","💥 EMP [8]: Hancurkan jebakan radius 4 kotak."],
    g_item:"🕯️ ITEM TAMBAHAN",
    g_torch:"Obor (🕯️): Perluas jarak pandang dari 3 → 6 kotak selama 10 detik.",
    skillDesc:["Musuh beku 5 dtk","Gerak 2x cepat 8dtk","Kebal 6 dtk","Bunuh musuh radius 3","Teleport ke start","Tarik bintang radius 4","Teleport ke GOAL","Hancurkan jebakan radius 4"],
    levelNames:["PEMULA","PEMULA","PEMULA","PEMULA","PEMULA","ELIT","ELIT","ELIT","ELIT","ELIT","MASTER","MASTER","MASTER","MASTER","MASTER","LEGENDA","LEGENDA","LEGENDA","LEGENDA","LEGENDA"],
    keysHint:"P1 Skill: 1-4 | P2 Skill: 5-8 | P=Pause | R=Restart"
  },
  en:{
    play:"▶ START GAME",lang:"⚙ LANGUAGE",back:"← BACK",next:"NEXT LEVEL →",
    win:"LEVEL CLEAR!",perf:"⭐ PERFECT ⭐",good:"✓ GREAT!",ok:"· DONE",
    hint:"WASD / Arrows to navigate | 1-8=Skill | P=Pause | R=Restart",
    wasd:"P1: WASD | P2: ARROW KEYS to navigate",ver:"VERSION 5.5 · MULTIPLAYER EDITION",
    langTitle:"SELECT LANGUAGE",complete:"ALL LEVELS COMPLETE!",replay:"PLAY AGAIN",
    retry:"↺ RETRY",clearConfirm:"Delete all highscores?",
    hsTitle:"🏆 HIGHSCORE",hsBest:"BEST RUNS",hsClear:"🗑 CLEAR ALL",hsBack:"← BACK",
    hsEmpty:"No scores yet",
    guideTitle:"📖 HOW TO PLAY",
    modeNormal:"NORMAL",modeTime:"TIME ATTACK",modeFog:"FOG OF WAR",
    pauseTitle:"⏸ PAUSED",resume:"▶ RESUME",restart:"↺ RESTART",menuBtn:"← BACK TO MENU",
    gameOver:"GAME OVER",deadEnemy:"Hit by enemy or trap!",deadTime:"⏱ TIME'S UP!",
    resultTitle:"📊 YOUR RESULT",newSkill:"🔓 NEW SKILL:",
    g_mission:"🎯 MAIN OBJECTIVE",
    g_missionText:"Collect all Stars (⭐) to unlock the Exit (🔒/★). You can't leave until all stars are collected!",
    g_enemy:"👹 ENEMY TYPES",
    g_enemyNormal:"Normal (Red): Random patrol. Gets close (radius 4)? It will chase you!",
    g_enemyStalker:"Stalker / Ghost (Purple): Slower, but can PHASE THROUGH WALLS to cut you off!",
    g_trap:"⚠️ TRAPS",
    g_trapMud:"Mud (Brown): Slows your movement for 3 seconds.",
    g_trapSpike:"Spikes (🛑): Toggle on/off. Step on them while active = lose 1 life!",
    g_skill:"🔮 SKILLS (Keys 1-8 / Click)",
    g_skills:["❄️ FREEZE [1]: Freeze all enemies for 5 sec.","⚡ SPEED [2]: Move 2x faster for 8 sec.","🛡️ SHIELD [3]: Invincible vs enemies & spikes 6 sec.","💣 BOMB [4]: Destroy enemies within radius 3.","🌀 WARP [5]: Teleport to start.","🧲 MAGNET [6]: Pull all stars within radius 4.","🌀 RECALL [7]: Teleport to the exit door.","💥 EMP [8]: Destroy traps within radius 4."],
    g_item:"🕯️ EXTRA ITEMS",
    g_torch:"Torch (🕯️): Expand fog-of-war vision from 3 → 6 tiles for 10 sec.",
    skillDesc:["Freeze enemies 5s","Move 2x fast 8s","Invincible 6s","Kill enemies r3","Teleport to start","Pull stars r4","Teleport to goal","Destroy traps r4"],
    levelNames:["ROOKIE","ROOKIE","ROOKIE","ROOKIE","ROOKIE","ELITE","ELITE","ELITE","ELITE","ELITE","MASTER","MASTER","MASTER","MASTER","MASTER","LEGENDARY","LEGENDARY","LEGENDARY","LEGENDARY","LEGENDARY"],
    keysHint:"P1 Skill: 1-4 | P2 Skill: 5-8 | P=Pause | R=Restart"
  }
};


// ── SKILL DEFINITIONS ────────────────────────────────────────
const SKILL_DEFS=[
  {id:'freeze',   icon:'❄️', name:'FREEZE',    descKey:0, cooldown:15, duration:5,  key:'1', unlockedAtLevel:1},
  {id:'speed',    icon:'⚡', name:'SPEED',     descKey:1, cooldown:18, duration:8,  key:'2', unlockedAtLevel:1},
  {id:'shield',   icon:'🛡', name:'SHIELD',    descKey:2, cooldown:20, duration:6,  key:'3', unlockedAtLevel:2},
  {id:'bomb',     icon:'💣', name:'BOMB',      descKey:3, cooldown:25, duration:0,  key:'4', unlockedAtLevel:3},
  {id:'teleport', icon:'🌀', name:'WARP',      descKey:4, cooldown:30, duration:0,  key:'5', unlockedAtLevel:4},
  {id:'magnet',   icon:'🧲', name:'MAGNET',    descKey:5, cooldown:20, duration:4,  key:'6', unlockedAtLevel:5},
  {id:'recall',   icon:'🌀', name:'RECALL',    descKey:6, cooldown:40, duration:0,  key:'7', unlockedAtLevel:6},
  {id:'emp',      icon:'💥', name:'EMP',       descKey:7, cooldown:20, duration:0,  key:'8', unlockedAtLevel:7},
];
function getSkillDesc(s){ return (STRINGS[lang].skillDesc||[])[s.descKey]||''; }

// ── LEVELS GENERATOR ─────────────────────────────────────────
const LEVELS = [];
for (let i = 1; i <= 20; i++) {
  let cols = 11 + Math.floor(i / 2) * 2; 
  let rows = 11 + Math.floor((i - 1) / 2) * 2;
  if (cols > 25) cols = 25;
  if (rows > 23) rows = 23;

  LEVELS.push({
    cols: cols,
    rows: rows,
    name: i <= 5 ? "ROOKIE" : i <= 10 ? "ELITE" : i <= 15 ? "MASTER" : "LEGENDARY",
    theme: ((i - 1) % 7) + 1,
    enemies: Math.floor(i / 4) + 1, 
    powerups: Math.floor(i / 5) + 1,
    stars: 2 + Math.floor(i / 4),
    timeLimit: i <= 2 ? 45 : Math.max(30, 90 - (i * 3))
  });
}

const THEME_ACCENT=[null,'#00ffcc','#ff6b35','#aa44ff','#44ffaa','#ff4466','#00ccff','#ffcc00'];
const THEME_GOAL  =[null,'#ffcc00','#ffcc00','#ff88ff','#00ffcc','#ffaa44','#44ffff','#ff8800'];

// ── STATE ────────────────────────────────────────────────────
let lang='id', gameMode='normal', level=1;
let steps=0, timer=0, lives=3;
let timerInterval=null;
let maze=[], player={}, goal={};
let cellSize=28, COLS=11, ROWS=11;
let particles=[], trailCells=[];
let currentTheme=1;
let tileFlash={};   
let hurtFlash=0;      
let visitedCells=new Set(); 
let enemies=[], powerups=[], starItems=[], traps=[];
let collectedStars=0, totalStars=0;
let activeBuffs={};
let paused=false, gameOver=false, won=false;
let timeLimit=0, timeLeft=0;
let fogReveal=[];
let mazeReady=false;
let skillStates={}; 
let unlockedSkills=[]; 
let highestLevelReached=0; 
let trapAnimateTimer=0; 

// ── NEW MULTIPLAYER STATES ───────────────────────────────────
let isMultiplayer = false;
let player2 = {};
let p2Steps = 0;
let p2Lives = 3;

function setMultiplayer(active) {
  isMultiplayer = active;
  document.getElementById('sp-mode').classList.toggle('active', !active);
  document.getElementById('mp-mode').classList.toggle('active', active);
}

// ── MANUAL SAVE & LOAD SYSTEM ENGINE (OVERHAULED) ────────────
const SAVE_KEY = 'maze_escape_save_manual_v5';

function getSaveKey(){
    return isMultiplayer
        ? 'maze_escape_mp_save_v5'
        : 'maze_escape_sp_save_v5';
}

function loadGameData() {
  try {
    const rawData = localStorage.getItem(SAVE_KEY);
    if (!rawData) return getInitialSaveData();
    const parsed = JSON.parse(rawData);
    if (!parsed.highscores) parsed.highscores = [];
    return parsed;
  } catch (e) {
    return getInitialSaveData();
  }
}

// Fungsi Save Manual (Dipicu hanya saat tombol SAVE GAME diklik)
function saveGameDataManual() {
  try {
    const currentData = loadGameData();
    const dataToSave = {
      savedLevel: level, // Mengunci level aktif saat ini
      highestLevelReached: highestLevelReached,
      lang: lang,
      isMultiplayer: isMultiplayer,
      gameMode: gameMode,
      highscores: currentData.highscores // Jaga rekor skor tetap aman
    };
    localStorage.setItem(SAVE_KEY, JSON.stringify(dataToSave));
    alert(lang === 'id' ? "Game berhasil disimpan! 💾" : "Game Saved successfully! 💾");
  } catch (e) {
    alert("Save Failed!");
  }
}

// Fungsi Internal untuk opsi config latar belakang
function saveSystemConfigOnly() {
  try {
    const currentData = loadGameData();
    currentData.lang = lang;
    currentData.gameMode = gameMode;
    currentData.isMultiplayer = isMultiplayer;
    currentData.highestLevelReached = highestLevelReached;
    localStorage.setItem(SAVE_KEY, JSON.stringify(currentData));
  } catch (e) {}
}

// ── AUDIO SYSTEM ──────────────────────────────────────────────
let audioCtx=null;
function getAudio(){
  if(!audioCtx){try{audioCtx=new(window.AudioContext||window.webkitAudioContext)();}catch(e){return null;}}
  if(audioCtx.state==='suspended')audioCtx.resume();
  return audioCtx;
}
function playTone(freq,type,dur,vol=0.15,sf=null,ef=null){
  const ac=getAudio();if(!ac)return;
  try{
    const o=ac.createOscillator(),g=ac.createGain();
    o.connect(g);g.connect(ac.destination);
    o.type=type;
    if(sf&&ef){o.frequency.setValueAtTime(sf,ac.currentTime);o.frequency.exponentialRampToValueAtTime(ef,ac.currentTime+dur);}
    else o.frequency.setValueAtTime(freq,ac.currentTime);
    g.gain.setValueAtTime(vol,ac.currentTime);
    g.gain.exponentialRampToValueAtTime(0.0001,ac.currentTime+dur);
    o.start(ac.currentTime);o.stop(ac.currentTime+dur+0.01);
  }catch(e){}
}
function sfxMove(){playTone(220,'square',0.055,0.055)}
function sfxBump(){playTone(0,'sawtooth',0.1,0.12,100,55)}
function sfxStar(){playTone(880,'sine',0.09,0.18);setTimeout(()=>playTone(1320,'sine',0.12,0.18),75);}
function sfxHurt(){playTone(0,'sawtooth',0.25,0.22,200,75);}
function sfxFreeze(){[300,240,180].forEach((f,i)=>setTimeout(()=>playTone(f,'sine',0.2,0.14),i*60));}
function sfxBomb(){[200,400,600,800].forEach((f,i)=>setTimeout(()=>playTone(f,'sawtooth',0.15,0.18),i*40));}
function sfxTeleport(){[880,660,440,660,880].forEach((f,i)=>setTimeout(()=>playTone(f,'sine',0.12,0.15),i*45));}
function sfxSkill(){[440,554,659,880].forEach((f,i)=>setTimeout(()=>playTone(f,'sine',0.18,0.16),i*55));}
function sfxWin(){[523,659,784,1047].forEach((f,i)=>setTimeout(()=>playTone(f,'sine',0.28,0.2),i*75));}
function sfxDead(){[400,320,240,160].forEach((f,i)=>setTimeout(()=>playTone(f,'sawtooth',0.28,0.18),i*95));}
function sfxUnlock(){[523,659,784,1047,1319].forEach((f,i)=>setTimeout(()=>playTone(f,'sine',0.2,0.18),i*80));}

// ── NEW BETTER GAME BGM SYSTEM ────────────────────────────────
let gameBgmCtx = null;
let gameBgmPlaying = false;
let gameBgmNodes = {};
let _gameBgmTimers = [];
let _gameBgmOscNodes = [];
let _gameBgmStep = 0;
let _gameBgmChordIdx = 0;

function getGameAudio(){
  if(!gameBgmCtx){try{ gameBgmCtx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; }}
  if(gameBgmCtx.state==='suspended') gameBgmCtx.resume();
  return gameBgmCtx;
}

const NORMAL_CHORDS = [
  [261.63, 329.63, 392.00, 493.88],  // Cmaj7
  [220.00, 261.63, 329.63, 392.00],  // Am7
  [174.61, 220.00, 261.63, 349.23],  // Fmaj7
  [196.00, 246.94, 293.66, 392.00]   // G
];
const NORMAL_MELODY = [
  523.25, 587.33, 659.25, 783.99, 880.00, 783.99, 659.25, 523.25,
  440.00, 523.25, 659.25, 523.25, 587.33, 493.88, 392.00, 493.88
];
const NORMAL_BASS = [130.81, 110.00, 87.31, 98.00];

const TIME_CHORDS = [
  [220, 261, 329, 392],
  [246, 293, 369, 440],
  [220, 261, 329, 415],
  [196, 246, 329, 392],
];
const TIME_ARP = [523, 659, 784, 659, 523, 440, 523, 659, 784, 880, 784, 659];
const TIME_PERC_FREQS = [80, 120, 80, 120, 80, 80, 120, 80];

const FOG_CHORDS = [
  [110.00, 130.81, 164.81, 207.65],  // Am(maj7)
  [98.00,  116.54, 146.83, 196.00],  // Gm
  [87.31,  110.00, 130.81, 164.81],  // Fm
  [103.83, 123.47, 155.56, 196.00]   // G#dim
];
const FOG_MELODY = [
  220.00, 233.08, 277.18, 261.63, 207.65, 220.00, 246.94, 196.00,
  164.81, 174.61, 220.00, 207.65, 155.56, 164.81, 196.00, 130.81
];

function startBGM(){
  stopBGM();
  const ac = getGameAudio();
  if(!ac) return;
  gameBgmPlaying = true;
  _gameBgmStep = 0;
  _gameBgmChordIdx = 0;
  _gameBgmTimers = [];
  _gameBgmOscNodes = [];

  const masterGain = ac.createGain();
  masterGain.gain.setValueAtTime(0, ac.currentTime);
  masterGain.gain.linearRampToValueAtTime(0.18, ac.currentTime + 1.5);
  masterGain.connect(ac.destination);
  gameBgmNodes.masterGain = masterGain;

  if(gameMode === 'normal') startNormalBGM(ac, masterGain);
  else if(gameMode === 'time') startTimeBGM(ac, masterGain);
  else if(gameMode === 'fog') startFogBGM(ac, masterGain);
}

function startNormalBGM(ac, master){
  function playNormalPad(){
    if(!gameBgmPlaying) return;
    const chord = NORMAL_CHORDS[_gameBgmChordIdx % NORMAL_CHORDS.length];
    _gameBgmChordIdx++;
    chord.forEach((freq, i) => {
      const t = setTimeout(()=>{
        if(!gameBgmPlaying) return;
        const osc = ac.createOscillator();
        const g = ac.createGain();
        const lpf = ac.createBiquadFilter();
        lpf.type = 'lowpass'; lpf.frequency.value = 900;
        osc.type = 'triangle';
        osc.frequency.value = freq;
        osc.detune.value = (Math.random()-0.5)*8;
        osc.connect(lpf); lpf.connect(g); g.connect(master);
        const now = ac.currentTime;
        g.gain.setValueAtTime(0, now);
        g.gain.linearRampToValueAtTime(0.045 + i*0.008, now + 1.0);
        g.gain.linearRampToValueAtTime(0.045 + i*0.008, now + 3.8);
        g.gain.linearRampToValueAtTime(0, now + 6.0);
        osc.start(now); osc.stop(now + 6.2);
        _gameBgmOscNodes.push(osc);
      }, i*160);
      _gameBgmTimers.push(t);
    });
    const t = setTimeout(playNormalPad, 6200);
    _gameBgmTimers.push(t);
  }

  let melIdx = 0;
  function playNormalMel(){
    if(!gameBgmPlaying) return;
    const freq = NORMAL_MELODY[melIdx % NORMAL_MELODY.length];
    melIdx++;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(g); g.connect(master);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.06, now + 0.03);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.9);
    osc.start(now); osc.stop(now + 1.0);
    _gameBgmOscNodes.push(osc);
    const intervals = [380, 500, 620, 500, 380, 760, 500, 380];
    const t = setTimeout(playNormalMel, intervals[melIdx % intervals.length]);
    _gameBgmTimers.push(t);
  }

  let bassIdx = 0;
  function playNormalBass(){
    if(!gameBgmPlaying) return;
    const freq = NORMAL_BASS[bassIdx % NORMAL_BASS.length];
    bassIdx++;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    const lpf = ac.createBiquadFilter();
    lpf.type = 'lowpass'; lpf.frequency.value = 250;
    osc.type = 'sine';
    osc.frequency.value = freq;
    osc.connect(lpf); lpf.connect(g); g.connect(master);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0.09, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.8);
    osc.start(now); osc.stop(now + 0.85);
    _gameBgmOscNodes.push(osc);
    const t = setTimeout(playNormalBass, 760);
    _gameBgmTimers.push(t);
  }

  const t1 = setTimeout(playNormalPad, 200);
  const t2 = setTimeout(playNormalMel, 800);
  const t3 = setTimeout(playNormalBass, 400);
  _gameBgmTimers.push(t1, t2, t3);
}

function startTimeBGM(ac, master){
  const distGain = ac.createGain();
  distGain.gain.value = 1.2;
  distGain.connect(master);

  let arpIdx = 0;
  function playTimeArp(){
    if(!gameBgmPlaying) return;
    const freq = TIME_ARP[arpIdx % TIME_ARP.length];
    arpIdx++;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    const lpf = ac.createBiquadFilter();
    lpf.type = 'bandpass'; lpf.frequency.value = 1200; lpf.Q.value = 2;
    osc.type = 'square';
    osc.frequency.value = freq;
    osc.connect(lpf); lpf.connect(g); g.connect(distGain);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0.035, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.14);
    osc.start(now); osc.stop(now + 0.18);
    _gameBgmOscNodes.push(osc);
    const t = setTimeout(playTimeArp, 145);
    _gameBgmTimers.push(t);
  }

  let percIdx = 0;
  function playTimeBass(){
    if(!gameBgmPlaying) return;
    const freq = TIME_PERC_FREQS[percIdx % TIME_PERC_FREQS.length];
    percIdx++;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.setValueAtTime(freq*2, ac.currentTime);
    osc.frequency.exponentialRampToValueAtTime(freq*0.5, ac.currentTime+0.12);
    osc.connect(g); g.connect(master);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0.18, now);
    g.gain.exponentialRampToValueAtTime(0.001, now + 0.15);
    osc.start(now); osc.stop(now + 0.18);
    _gameBgmOscNodes.push(osc);
    const t = setTimeout(playTimeBass, 290);
    _gameBgmTimers.push(t);
  }

  let chordIdx = 0;
  function playTimeChord(){
    if(!gameBgmPlaying) return;
    const chord = TIME_CHORDS[chordIdx % TIME_CHORDS.length];
    chordIdx++;
    chord.forEach((freq, i) => {
      const t = setTimeout(()=>{
        if(!gameBgmPlaying) return;
        const osc = ac.createOscillator();
        const g = ac.createGain();
        osc.type = 'sawtooth';
        osc.frequency.value = freq;
        osc.connect(g); g.connect(distGain);
        const now = ac.currentTime;
        g.gain.setValueAtTime(0.025, now);
        g.gain.exponentialRampToValueAtTime(0.001, now + 0.6);
        osc.start(now); osc.stop(now + 0.65);
        _gameBgmOscNodes.push(osc);
      }, i*30);
      _gameBgmTimers.push(t);
    });
    const t = setTimeout(playTimeChord, 1160);
    _gameBgmTimers.push(t);
  }

  const t1 = setTimeout(playTimeArp, 0);
  const t2 = setTimeout(playTimeBass, 0);
  const t3 = setTimeout(playTimeChord, 580);
  _gameBgmTimers.push(t1, t2, t3);
}

function startFogBGM(ac, master){
  const convolver = ac.createConvolver();
  const bufLen = ac.sampleRate * 3.5;
  const irBuf = ac.createBuffer(2, bufLen, ac.sampleRate);
  for(let ch=0;ch<2;ch++){
    const data = irBuf.getChannelData(ch);
    for(let i=0;i<bufLen;i++) data[i] = (Math.random()*2-1)*Math.pow(1-i/bufLen,1.4);
  }
  convolver.buffer = irBuf;
  const revGain = ac.createGain();
  revGain.gain.value = 0.35;
  convolver.connect(revGain); revGain.connect(master);

  function playFogPad(){
    if(!gameBgmPlaying) return;
    const chord = FOG_CHORDS[_gameBgmChordIdx % FOG_CHORDS.length];
    _gameBgmChordIdx++;
    chord.forEach((freq, i) => {
      const t = setTimeout(()=>{
        if(!gameBgmPlaying) return;
        ['sine','triangle'].forEach((type, layer) => {
          const osc = ac.createOscillator();
          const g = ac.createGain();
          osc.type = type;
          osc.frequency.value = freq * (layer === 1 ? 2.01 : 1);
          osc.detune.value = (Math.random()-0.5)*18;
          osc.connect(g); g.connect(master); g.connect(convolver);
          const now = ac.currentTime;
          g.gain.setValueAtTime(0, now);
          g.gain.linearRampToValueAtTime((0.03 + i*0.006)/(layer+1), now+2.2);
          g.gain.linearRampToValueAtTime((0.03 + i*0.006)/(layer+1), now+6.5);
          g.gain.linearRampToValueAtTime(0, now+9.5);
          osc.start(now); osc.stop(now+9.8);
          _gameBgmOscNodes.push(osc);
        });
      }, i*350);
      _gameBgmTimers.push(t);
    });
    const t = setTimeout(playFogPad, 9800);
    _gameBgmTimers.push(t);
  }

  let fogMelIdx = 0;
  function playFogMel(){
    if(!gameBgmPlaying) return;
    const freq = FOG_MELODY[fogMelIdx % FOG_MELODY.length];
    fogMelIdx++;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    osc.type = 'sine';
    osc.frequency.value = freq * 2;
    osc.detune.value = (Math.random()-0.5)*30;
    osc.connect(g); g.connect(master); g.connect(convolver);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.04, now + 0.6);
    g.gain.exponentialRampToValueAtTime(0.001, now + 2.5);
    osc.start(now); osc.stop(now + 2.7);
    _gameBgmOscNodes.push(osc);
    const intervals = [1200, 1800, 2400, 3200, 1600, 2800, 1400, 2200];
    const t = setTimeout(playFogMel, intervals[fogMelIdx % intervals.length]);
    _gameBgmTimers.push(t);
  }

  function playFogDrone(){
    if(!gameBgmPlaying) return;
    const osc = ac.createOscillator();
    const g = ac.createGain();
    const lpf = ac.createBiquadFilter();
    lpf.type = 'lowpass'; lpf.frequency.value = 180;
    osc.type = 'sine';
    osc.frequency.value = 55 + Math.random()*20;
    osc.connect(lpf); lpf.connect(g); g.connect(master);
    const now = ac.currentTime;
    g.gain.setValueAtTime(0, now);
    g.gain.linearRampToValueAtTime(0.12, now+1.5);
    g.gain.linearRampToValueAtTime(0.08, now+4.0);
    g.gain.linearRampToValueAtTime(0, now+5.5);
    osc.start(now); osc.stop(now+5.8);
    _gameBgmOscNodes.push(osc);
    const t = setTimeout(playFogDrone, 5500);
    _gameBgmTimers.push(t);
  }

  const t1 = setTimeout(playFogPad, 500);
  const t2 = setTimeout(playFogMel, 2500);
  const t3 = setTimeout(playFogDrone, 300);
  _gameBgmTimers.push(t1, t2, t3);
}

function stopBGM(){
  gameBgmPlaying = false;
  for(const t of _gameBgmTimers) clearTimeout(t);
  _gameBgmTimers = [];
  if(gameBgmNodes.masterGain && gameBgmCtx){
    try{ gameBgmNodes.masterGain.gain.linearRampToValueAtTime(0, gameBgmCtx.currentTime + 0.8); }catch(e){}
  }
  setTimeout(()=>{
    for(const n of _gameBgmOscNodes){ try{ n.stop(); }catch(e){} }
    _gameBgmOscNodes = [];
    gameBgmNodes = {};
  }, 900);
}

// ── HIGHSCORE ADAPTIVE MODE & SYSTEM ─────────────────────────
function loadHS() {
  try {
    const rawData = localStorage.getItem(SAVE_KEY);
    if (!rawData) return [];
    const parsed = JSON.parse(rawData);
    return parsed.highscores || [];
  } catch (e) { return []; }
}

function saveHS(highscoreArray) {
  try {
    const currentData = loadGameData();
    currentData.highscores = highscoreArray;
    localStorage.setItem(SAVE_KEY, JSON.stringify(currentData));
  } catch (e) {}
}

function addHS(entry){
  const a=loadHS();
  entry.mode = gameMode; 
  entry.players = isMultiplayer ? 2 : 1;
  
  a.push(entry);
  a.sort((x,y)=>y.level!==x.level?y.level-x.level:x.steps!==y.steps?x.steps-y.steps:x.time-y.time);
  const t=a.slice(0,12);saveHS(t);
  return t.findIndex(e=>e.level===entry.level&&e.steps===entry.steps&&e.time===entry.time&&e.date===entry.date);
}

function renderHS(){
  const a=loadHS(),el=document.getElementById('hs-list');
  if(!a.length){el.innerHTML=`<div class="hs-empty">${STRINGS[lang].hsEmpty||'No scores'}</div>`;return;}
  el.innerHTML=a.map((e,i)=>{
    const rank=['🥇','🥈','🥉'][i]||(i+1);
    const m=String(Math.floor(e.time/60)).padStart(2,'0'),s=String(e.time%60).padStart(2,'0');
    const lv=LEVELS[Math.min(e.level-1,LEVELS.length-1)];
    const lvName=(STRINGS[lang].levelNames||[])[Math.min(e.level-1,19)]||lv.name;
    const modeTag = e.mode ? `[${e.mode.toUpperCase()}]` : '[NORM]';
    const pTag = e.players === 2 ? '👥' : '👤';
    return `<div class="hs-row" style="gap:4px"><span class="hs-rank">${rank}</span><span class="hs-lvl" style="font-size:7px">LV${e.level} ${lvName} <span style="color:var(--accent2); font-size:6px">${modeTag}${pTag}</span></span><span class="hs-time">${m}:${s}</span><span class="hs-steps">${e.steps}👣</span></div>`;
  }).join('');
}

// ── UNLOCK SKILLS ─────────────────────────────────────────────
function computeUnlocked(){
  const hl=highestLevelReached;
  unlockedSkills=SKILL_DEFS.filter(s=>s.unlockedAtLevel<=hl+1).map(s=>s.id);
  for(const s of SKILL_DEFS){
    if(!skillStates[s.id])skillStates[s.id]={cdLeft:0};
  }
}
function renderSkillBar(){
  const bar=document.getElementById('skill-bar');
  if(!bar) return;
  bar.innerHTML='';
  for(const s of SKILL_DEFS){
    const unlocked=unlockedSkills.includes(s.id);
    const state=skillStates[s.id]||{cdLeft:0};
    const active=activeBuffs[s.id]&&activeBuffs[s.id]>0;
    let cls='skill-slot';
    if(!unlocked)cls+=' cooldown';
    else if(active)cls+=' active';
    else if(state.cdLeft>0)cls+=' cooldown';
    else cls+=' ready';
    const cdTxt=state.cdLeft>0?`<span class="skill-cd">${state.cdLeft}s</span>`:'';
    const keyTxt=`<span class="skill-key">[${s.key}]</span>`;
    const lockedIcon=!unlocked?'<span class="skill-cd" style="bottom:auto;top:50%;transform:translate(-50%,-50%);font-size:9px;color:#334">🔒</span>':'';
    bar.innerHTML+=`<div class="${cls}" id="skill-${s.id}" onclick="useSkill('${s.id}')" title="${getSkillDesc(s)}"><span class="skill-icon">${s.icon}</span><span class="skill-name">${s.name}</span>${cdTxt}${keyTxt}${lockedIcon}</div>`;
  }
}

function useSkill(id){
  if(paused||gameOver||won||!mazeReady)return;
  if(!unlockedSkills.includes(id))return;
  const s=SKILL_DEFS.find(x=>x.id===id);
  if(!s)return;
  const state=skillStates[id]||{cdLeft:0};
  if(state.cdLeft>0)return;
  skillStates[id]={cdLeft:s.cooldown};

  if(id==='freeze'){
    sfxFreeze();
    for(const e of enemies){e.frozen=s.duration;e.frozenTimer=s.duration;}
    spawnParticlesAt(player.x,player.y,'#88ccff',30);
    setActiveBuff(id,s.duration);
  } else if(id==='speed'){
    sfxSkill();
    setActiveBuff(id,s.duration);
  } else if(id==='shield'){
    sfxSkill();
    setActiveBuff(id,s.duration);
  } else if(id==='bomb'){
    sfxBomb();
    const killed=[];
    for(let i=enemies.length-1;i>=0;i--){
      const e=enemies[i];
      const dist=Math.abs(e.x-player.x)+Math.abs(e.y-player.y);
      if(dist<=3){
        spawnParticlesAt(e.x,e.y,'#ff4466',40);
        killed.push(i);
      }
    }
    for(const i of killed)enemies.splice(i,1);
    spawnParticlesAt(player.x,player.y,'#ffaa00',60);
  } else if(id==='teleport'){
    sfxTeleport();
    spawnParticlesAt(player.x,player.y,'#aa44ff',30);
    player.px=player.x;player.py=player.y;
    player.x=1;player.y=1;player.anim=0;
    spawnParticlesAt(1,1,'#aa44ff',30);
    revealFog(1,1);
  } else if(id==='magnet'){
    sfxSkill();
    const rad=4;
    for(const st of starItems){
      if(!st.collected){
        const dist=Math.abs(st.x-player.x)+Math.abs(st.y-player.y);
        if(dist<=rad){
          st.collected=true;collectedStars++;
          spawnParticlesAt(st.x,st.y,'#ffcc00',20);
        }
      }
    }
    sfxStar();
    document.getElementById('stars-hud').textContent=`⭐${collectedStars}/${totalStars}`;
    setActiveBuff(id,s.duration);
  } else if(id==='recall'){
    sfxTeleport();
    spawnParticlesAt(player.x,player.y,'#ff44aa',30);
    player.px=player.x;player.py=player.y;
    player.x=goal.x;player.y=goal.y;player.anim=0;
    spawnParticlesAt(goal.x,goal.y,'#ff44aa',30);
    revealFog(goal.x,goal.y);
  } else if(id==='emp'){
    sfxSkill();
    spawnParticlesAt(player.x,player.y,'#00ccff',40);
    for(let i=traps.length-1;i>=0;i--){
      const tr=traps[i];
      const dist=Math.abs(tr.x-player.x)+Math.abs(tr.y-player.y);
      if(dist<=4){
        spawnParticlesAt(tr.x,tr.y,'#555555',15);
        traps.splice(i,1);
      }
    }
  }
  renderSkillBar();
  updatePowerupHUD();
}

function setActiveBuff(id,dur){activeBuffs[id]=dur;}

function spawnParticlesAt(gx,gy,color,n){
  const cx=gx*cellSize+cellSize/2, cy=gy*cellSize+cellSize/2;
  for(let i=0;i<n;i++)particles.push({x:cx,y:cy,vx:(Math.random()-.5)*7,vy:(Math.random()-1)*6,life:55+Math.random()*35,maxLife:90,color});
}

// ── HELPERS ───────────────────────────────────────────────────
function genStars(){
  const c=document.getElementById('stars');
  if(c) c.innerHTML = '';
  for(let i=0;i<80;i++){
    const s=document.createElement('div');s.className='star';
    s.style.cssText=`left:${Math.random()*100}%;top:${Math.random()*100}%;--d:${2+Math.random()*4}s;animation-delay:${Math.random()*4}s`;
    c.appendChild(s);
  }
}
function showScreen(id){
  const prev=document.querySelector('.screen.active');
  function doShow(){
    if(prev){prev.classList.remove('active','anim-in','anim-out');}
    const next=document.getElementById('screen-'+id);
    next.classList.add('active','anim-in');
    setTimeout(()=>next.classList.remove('anim-in'),350);
  }
  if(prev&&prev.id!=='screen-'+id){
    prev.classList.add('anim-out');
    setTimeout(()=>{prev.classList.remove('anim-out','active');doShow();},260);
  } else doShow();
}
function applyTheme(t){
  currentTheme=t;
  const r=document.getElementById('game-root');
  r.className=r.className.replace(/theme-\d/g,'').trim()+' theme-'+t;
}
function applyLang(){
  const s=STRINGS[lang];
  document.getElementById('btn-play').textContent=s.play + " (LV 1)";
  document.getElementById('btn-guide').textContent=s.guideTitle;
  document.getElementById('btn-lang').textContent=s.lang;
  document.getElementById('btn-hs').textContent=s.hsTitle;
  document.getElementById('sub-wasd').textContent=s.wasd;
  document.getElementById('sub-ver').textContent=s.ver;
  document.getElementById('hint-move').textContent=s.hint;
  document.getElementById('mode-normal').innerHTML=`<span class="mode-icon">🧭</span>${s.modeNormal}`;
  document.getElementById('mode-time').innerHTML=`<span class="mode-icon">⏱️</span>${s.modeTime}`;
  document.getElementById('mode-fog').innerHTML=`<span class="mode-icon">🌫️</span>${s.modeFog}`;
  document.getElementById('guide-title').textContent=s.guideTitle;
  document.getElementById('guide-mission-title').textContent=s.g_mission;
  document.getElementById('guide-mission-text').textContent=s.g_missionText;
  document.getElementById('guide-enemy-title').textContent=s.g_enemy;
  document.getElementById('guide-enemy-normal').textContent='• '+s.g_enemyNormal;
  document.getElementById('guide-enemy-stalker').textContent='• '+s.g_enemyStalker;
  document.getElementById('guide-trap-title').textContent=s.g_trap;
  document.getElementById('guide-trap-mud').textContent='• '+s.g_trapMud;
  document.getElementById('guide-trap-spike').textContent='• '+s.g_trapSpike;
  document.getElementById('guide-skill-title').textContent=s.g_skill;
  const skillList=document.getElementById('guide-skill-list');
  if(skillList&&s.g_skills)skillList.innerHTML=s.g_skills.map(t=>`<p>• ${t}</p>`).join('');
  document.getElementById('guide-item-title').textContent=s.g_item;
  document.getElementById('guide-item-torch').textContent='• '+s.g_torch;
  document.getElementById('btn-guide-back').textContent=s.back;
  document.getElementById('hs-screen-title').textContent=s.hsTitle;
  document.getElementById('hs-best-label').textContent=s.hsBest;
  document.getElementById('btn-hs-clear').textContent=s.hsClear;
  document.getElementById('btn-hs-back').textContent=s.hsBack;
  document.getElementById('btn-lang-back').textContent=s.back;
  document.getElementById('lang-title').textContent=s.langTitle;
  document.getElementById('btn-next').textContent=s.next;
  document.getElementById('win-hs-panel').querySelector('.hs-title').textContent=s.resultTitle;
  document.getElementById('btn-retry').textContent=s.retry;
  document.getElementById('btn-dead-menu').textContent=s.menuBtn;
  document.getElementById('pause-title').textContent=s.pauseTitle;
  document.getElementById('btn-resume').textContent=s.resume;
  document.getElementById('btn-restart').textContent=s.restart;
  document.getElementById('btn-pause-menu').textContent=s.menuBtn;
  const kh=document.getElementById('keys-hint');
  if(kh)kh.textContent=s.keysHint;
  renderSkillBar();
}
function selectMode(m){
  gameMode=m;
  document.querySelectorAll('.mode-btn').forEach(b=>b.classList.remove('sel'));
  const targetBtn = document.getElementById('mode-'+m);
  if(targetBtn) targetBtn.classList.add('sel');
}
function hexToRgb(hex){
  hex=hex.trim().replace('#','');
  if(hex.length===3)hex=hex.split('').map(c=>c+c).join('');
  const n=parseInt(hex,16);return`${(n>>16)&255},${(n>>8)&255},${n&255}`;
}
function getCSSVar(n){return getComputedStyle(document.getElementById('game-root')).getPropertyValue(n).trim();}
function ease(t){return t<.5?2*t*t:1-Math.pow(-2*t+2,2)/2;}

// ── MAZE GENERATOR ────────────────────────────────────────────
function generateMaze(cols,rows){
  const m=Array.from({length:rows},()=>Array(cols).fill(1));
  function carve(x,y){
    [[0,-2],[0,2],[-2,0],[2,0]].sort(()=>Math.random()-.5).forEach(([dx,dy])=>{
      const nx=x+dx,ny=y+dy;
      if(ny>0&&ny<rows&&nx>0&&nx<cols&&m[ny][nx]===1){m[y+dy/2][x+dx/2]=0;m[ny][nx]=0;carve(nx,ny);}
    });
  }
  m[1][1]=0;carve(1,1);return m;
}
function getFreeCells(){
  const c=[];
  for(let y=0;y<ROWS;y++)for(let x=0;x<COLS;x++)if(maze[y][x]===0)c.push({x,y});
  return c;
}
function shuffle(a){for(let i=a.length-1;i>0;i--){const j=0|Math.random()*(i+1);[a[i],a[j]]=[a[j],a[i]];}}

// ── BFS PATHFINDING ──────────────────────────────────────────
function bfsPath(sx,sy,tx,ty, ignoreWalls=false){
  if(sx===tx&&sy===ty)return [];
  const queue=[{x:sx,y:sy,path:[]}];
  const visited=new Set();
  visited.add(`${sx},${sy}`);
  while(queue.length){
    const cur=queue.shift();
    for(const [dx,dy] of [[0,1],[0,-1],[1,0],[-1,0]]){
      const nx=cur.x+dx,ny=cur.y+dy;
      const key=`${nx},${ny}`;
      if(nx<0||nx>=COLS||ny<0||ny>=ROWS)continue;
      if(!ignoreWalls && maze[ny][nx]!==0)continue;
      if(visited.has(key))continue;
      visited.add(key);
      const np=[...cur.path,{x:nx,y:ny}];
      if(nx===tx&&ny===ty)return np;
      queue.push({x:nx,y:ny,path:np});
    }
  }
  return null;
}

function pickPatrolTarget(e){
  const free=getFreeCells();
  const candidates=free.filter(c=>!(c.x===e.x&&c.y===e.y));
  if(!candidates.length)return {x:e.x,y:e.y};
  const distant=candidates.filter(c=>Math.abs(c.x-e.x)+Math.abs(c.y-e.y)>4);
  const pool=distant.length>0?distant:candidates;
  return pool[Math.floor(Math.random()*pool.length)];
}

// ── INIT LEVEL ────────────────────────────────────────────────
function initLevel(){
  mazeReady=false;
  stopBGM();
  const cfg=LEVELS[Math.min(level-1,LEVELS.length-1)];
  COLS=cfg.cols%2===0?cfg.cols+1:cfg.cols;
  ROWS=cfg.rows%2===0?cfg.rows+1:cfg.rows;
  applyTheme(cfg.theme);

  const canvas=document.getElementById('maze-canvas');
  const maxW=Math.min(640,window.innerWidth-40);
  cellSize=Math.floor(maxW/COLS);if(cellSize<13)cellSize=13;
  canvas.width=COLS*cellSize;canvas.height=ROWS*cellSize;

  maze=generateMaze(COLS,ROWS);
  player={x:1,y:1,px:1,py:1,anim:1,invincible:0,_facing:'right'};
  goal={x:COLS-2,y:ROWS-2};maze[goal.y][goal.x]=0;

  const hudP2 = document.getElementById('hud-p2');
  if(isMultiplayer){
    hudP2.style.display = 'flex';
    p2Steps = 0;
    p2Lives = 3;
    player2 = {x:1, y:2, px:1, py:2, anim:1, invincible:0, _facing:'right'};
    maze[2][1] = 0; 
    document.getElementById('p1-label').textContent = "P1";
    document.getElementById('hud-steps-p2').textContent = p2Steps;
    document.getElementById('hud-lives-p2').textContent = '❤️'.repeat(3);
  } else {
    hudP2.style.display = 'none';
    document.getElementById('p1-label').textContent = "";
  }

  steps=0;timer=0;paused=false;gameOver=false;won=false;
  tileFlash={};hurtFlash=0;trailCells=[];particles=[];visitedCells=new Set();
  collectedStars=0;
  activeBuffs={};

  fogReveal=Array.from({length:ROWS},()=>Array(COLS).fill(false));
  revealFog(1,1);
  if(isMultiplayer) revealFog(1,2);

  totalStars=cfg.stars;
  const all=getFreeCells().filter(c=>!(c.x===1&&c.y===1)&&!(c.x===1&&c.y===2)&&!(c.x===goal.x&&c.y===goal.y));
  shuffle(all);

  starItems=all.slice(0,Math.min(totalStars,all.length)).map(c=>({x:c.x,y:c.y,collected:false}));
  const PWTYPE=['speed','shield','torch'];
  powerups=all.slice(totalStars,totalStars+cfg.powerups).map((c,i)=>({x:c.x,y:c.y,type:PWTYPE[i%PWTYPE.length],collected:false}));

  traps=[];
  const totalTrapsCount = cfg.enemies + 2 + Math.floor(level / 3);
  const trapCells=all.slice(totalStars+cfg.powerups, totalStars+cfg.powerups+totalTrapsCount);
  trapCells.forEach((c, i)=>{
    traps.push({x:c.x, y:c.y, type: i%2===0?'mud':'spikes'});
  });

  const eCells=all.slice(totalStars+cfg.powerups+traps.length, totalStars+cfg.powerups+traps.length+cfg.enemies);
  enemies=eCells.map((c,i)=>{
    const isStalker=(i%2===1 && level>=2); 
    const speedBoost = Math.max(150, level * 20);
    const spd=isStalker?Math.max(800, 1300 - speedBoost):Math.max(400, 800 + i*120 - speedBoost); 
    const target=pickPatrolTarget({x:c.x,y:c.y});
    return{
      x:c.x,y:c.y,px:c.x,py:c.y,anim:1,moveTimer:spd,speed:spd,
      type: isStalker?'stalker':'normal',
      patrolTarget:target,patrolPath:null,pathIdx:0,
      frozen:0,frozenTimer:0
    };
  });
  
  for(const e of enemies){
    e.patrolPath=bfsPath(e.x,e.y,e.patrolTarget.x,e.patrolTarget.y, e.type==='stalker')||[];
    e.pathIdx=0;
  }

  timeLimit=gameMode==='time'&&cfg.timeLimit>0?cfg.timeLimit:0;
  timeLeft=timeLimit;
  document.getElementById('timer-bar-wrap').style.display=timeLimit>0?'block':'none';
  if(timeLimit>0)document.getElementById('timer-bar').style.width='100%';

  if(timeLimit>0){
    const initialM=String(Math.floor(timeLeft/60)).padStart(2,'0'), initialS=String(timeLeft%60).padStart(2,'0');
    document.getElementById('hud-time').textContent=initialM+':'+initialS;
  } else {
    document.getElementById('hud-time').textContent="00:00";
  }

  computeUnlocked();
  for(const s of SKILL_DEFS)skillStates[s.id]={cdLeft:0};
  renderSkillBar();
  updateHUD();
  document.getElementById('step-bar').style.width='0%';
  document.getElementById('win-overlay').style.display='none';
  document.getElementById('dead-overlay').style.display='none';
  document.getElementById('pause-overlay').style.display='none';

  clearInterval(timerInterval);
  timerInterval=setInterval(()=>{
    if(paused||gameOver||won)return;
    
    if(timeLimit>0){
      timeLeft=Math.max(0,timeLeft-1);
      document.getElementById('timer-bar').style.width=(timeLeft/timeLimit*100)+'%';
      const m=String(Math.floor(timeLeft/60)).padStart(2,'0'),s=String(timeLeft%60).padStart(2,'0');
      document.getElementById('hud-time').textContent=m+':'+s;
      if(timeLeft<=0){onDead(STRINGS[lang].deadTime||'⏱ TIME UP!');return;}
    } else {
      timer++;
      const m=String(Math.floor(timer/60)).padStart(2,'0'),s=String(timer%60).padStart(2,'0');
      document.getElementById('hud-time').textContent=m+':'+s;
    }

    for(const s of SKILL_DEFS){
      if(skillStates[s.id]&&skillStates[s.id].cdLeft>0)skillStates[s.id].cdLeft--;
    }
    for(const k of Object.keys(activeBuffs)){
      if(activeBuffs[k]>0)activeBuffs[k]--;
      if(activeBuffs[k]<=0)delete activeBuffs[k];
    }
    for(const e of enemies){
      if(e.frozen>0)e.frozen--;
    }
    renderSkillBar();
    updatePowerupHUD();
  },1000);

  mazeReady=true;
  startBGM();
}

function revealFog(cx,cy){
  let rad=gameMode==='fog'?3:999;
  if(activeBuffs['torch'] > 0) rad = 6; 
  for(let dy=-rad;dy<=rad;dy++)for(let dx=-rad;dx<=rad;dx++){
    const x=cx+dx,y=cy+dy;
    if(x>=0&&x<COLS&&y>=0&&y<ROWS)fogReveal[y][x]=true;
  }
}

// ── UPDATE HUD ────────────────────────────────────────────────
function updateHUD(){
  document.getElementById('hud-level').textContent=level;
  document.getElementById('hud-steps').textContent=steps;
  document.getElementById('hud-lives').textContent='❤️'.repeat(Math.max(0,lives))+'🖤'.repeat(Math.max(0,3-lives));
  document.getElementById('stars-hud').textContent=`⭐${collectedStars}/${totalStars}`;
}
function updatePowerupHUD(){
  const el=document.getElementById('powerup-hud');
  const elP2=document.getElementById('powerup-hud-p2');
  const icons={speed:'⚡',shield:'🛡',freeze:'❄',magnet:'🧲',torch:'🕯️',mud_slow:'🐌'};

  const parts=[];
  const partsP2=[];
  for(const [k,v] of Object.entries(activeBuffs)){
    if(v>0&&icons[k]) parts.push(icons[k]+v+'s');
    if(v>0 && k.includes('_p2')){
      const cleanKey = k.replace('_p2','');
      if(icons[cleanKey]) partsP2.push(icons[cleanKey]+v+'s');
    }
  }
  if(el) el.textContent=parts.join(' ');
  if(elP2) elP2.textContent=partsP2.join(' ');
}

// ── INPUT SYSTEM MULTIPLAYER ─────────────────────────────────
const keys={};
document.addEventListener('keydown',e=>{
  keys[e.key]=true;
  if(['ArrowUp','ArrowDown','ArrowLeft','ArrowRight',' '].includes(e.key))e.preventDefault();
  if((e.key==='r'||e.key==='R')&&!paused&&!won&&mazeReady)initLevel();
  if(e.key==='p'||e.key==='P')togglePause();
  const skillMap={'1':'freeze','2':'speed','3':'shield','4':'bomb','5':'teleport','6':'magnet','7':'recall','8':'emp',' ':'freeze'};
  if(skillMap[e.key]) useSkill(skillMap[e.key]);
});
document.addEventListener('keyup',e=>delete keys[e.key]);

function togglePause(){
  if(gameOver||won||!mazeReady)return;
  paused=!paused;
  document.getElementById('pause-overlay').style.display=paused?'flex':'none';
  if(paused){ if(gameBgmCtx) gameBgmCtx.suspend(); } 
  else { if(gameBgmCtx) gameBgmCtx.resume(); }
}

// ── CORE MOVEMENT GENERATOR FOR P1 & P2 ──────────────────────
function tryMovePlayer(pEntity, dx, dy, pId) {
  if(paused||gameOver||won||!mazeReady)return false;
  const nx=pEntity.x+dx,ny=pEntity.y+dy;
  
  if(ny>=0&&ny<ROWS&&nx>=0&&nx<COLS&&maze[ny][nx]===0){
    pEntity.px=pEntity.x; pEntity.py=pEntity.y;
    pEntity.x=nx; pEntity.y=ny; pEntity.anim=0;
    
    trailCells.push({x:pEntity.px,y:pEntity.py,age:0});
    visitedCells.add(`${pEntity.px},${pEntity.py}`);
    
    if(nx > pEntity.px) pEntity._facing='right';
    else if(nx < pEntity.px) pEntity._facing='left';

    sfxMove();
    revealFog(nx,ny);

    if (pId === 1) {
      steps++;
      document.getElementById('step-bar').style.width=Math.min(steps/(COLS*ROWS)*100,100)+'%';
      document.getElementById('hud-steps').textContent=steps;
    } else {
      p2Steps++;
      document.getElementById('hud-steps-p2').textContent=p2Steps;
    }

    for(const st of starItems){
      if(!st.collected&&st.x===nx&&st.y===ny){
        st.collected=true;collectedStars++;
        spawnParticlesAt(nx,ny,'#ffcc00',28);
        sfxStar();
        document.getElementById('stars-hud').textContent=`⭐${collectedStars}/${totalStars}`;
      }
    }
    
    for(const pw of powerups){
      if(!pw.collected&&pw.x===nx&&pw.y===ny){
        pw.collected=true;
        const suffix = pId === 1 ? '' : '_p2';
        if(pw.type==='speed'){activeBuffs['speed'+suffix]=(activeBuffs['speed'+suffix]||0)+5;}
        else if(pw.type==='shield'){activeBuffs['shield'+suffix]=(activeBuffs['shield'+suffix]||0)+5;}
        else if(pw.type==='torch'){activeBuffs['torch']=(activeBuffs['torch']||0)+10;} 
        sfxSkill();
        spawnParticlesAt(nx,ny,pw.type==='torch'?'#ffa500':'#00ffcc',18);
        updatePowerupHUD();
        revealFog(nx,ny);
      }
    }
    
    for(const tr of traps){
      if(tr.x===nx && tr.y===ny){
        const suffix = pId === 1 ? '' : '_p2';
        if(tr.type==='mud'){
          activeBuffs['mud_slow'+suffix]=3; 
          spawnParticlesAt(nx,ny,'#8b5a2b',15);
        } else if(tr.type==='spikes' && Math.floor(trapAnimateTimer / 30) % 2 === 0){
          hurtPlayerFromId(pId);
        }
      }
    }

    for(const e of enemies){
      if(e.x===nx&&e.y===ny&&e.frozen<=0){hurtPlayerFromId(pId);break;}
    }
    
    if(nx===goal.x&&ny===goal.y){
      if(collectedStars<totalStars){
        sfxBump();
        const sh=document.getElementById('stars-hud');
        sh.style.animation='none';void sh.offsetWidth;sh.style.animation='shake .25s ease';
        setTimeout(()=>sh.style.animation='',300);
      } else {
        onWin();
      }
    }
    return true;
  }
  if(pId === 1) tileFlash={x:pEntity.x+dx, y:pEntity.y+dy, t:1.0};
  sfxBump();
  return false;
}

function hurtPlayerFromId(pId) {
  if (pId === 1) {
    if(player.invincible>0||activeBuffs['shield']>0)return;
    lives--; player.invincible=130; hurtFlash=22;
    document.getElementById('hud-lives').textContent='❤️'.repeat(Math.max(0,lives))+'🖤'.repeat(Math.max(0,3-lives));
    if(lives<=0) onDead("Player 1 gugur disergap lawan!");
  } else {
    if(player2.invincible>0||activeBuffs['shield_p2']>0)return;
    p2Lives--; player2.invincible=130; hurtFlash=22;
    document.getElementById('hud-lives-p2').textContent='❤️'.repeat(Math.max(0,p2Lives))+'🖤'.repeat(Math.max(0,3-p2Lives));
    if(p2Lives<=0) onDead("Player 2 gugur disergap lawan!");
  }
  sfxHurt();
}

// ── ENEMIES AI ENGINE ─────────────────────────────────────────
function updateEnemies(dt){
  if(paused||gameOver||won||!mazeReady)return;
  for(const e of enemies){
    e.anim=Math.min(1,(e.anim||1)+(dt/200));
    if(e.frozen>0)continue; 
    e.moveTimer-=dt;
    if(e.moveTimer>0)continue;
    
    let targetPlayer = player;
    if(isMultiplayer && p2Lives > 0){
      const d1 = Math.abs(player.x-e.x)+Math.abs(player.y-e.y);
      const d2 = Math.abs(player2.x-e.x)+Math.abs(player2.y-e.y);
      if(d2 < d1) targetPlayer = player2;
    }

    const spd=activeBuffs['speed']?e.speed*1.3:e.speed;
    e.moveTimer=spd;

    const dist=Math.abs(targetPlayer.x-e.x)+Math.abs(targetPlayer.y-e.y);
    if(dist<=4){
      const path=bfsPath(e.x,e.y,targetPlayer.x,targetPlayer.y, e.type==='stalker');
      if(path&&path.length>0){
        const next=path[0];
        e.px=e.x;e.py=e.y;e.x=next.x;e.y=next.y;e.anim=0;
      }
    } else {
      if(!e.patrolPath||e.pathIdx>=e.patrolPath.length){
        e.patrolTarget=pickPatrolTarget(e);
        e.patrolPath=bfsPath(e.x,e.y,e.patrolTarget.x,e.patrolTarget.y, e.type==='stalker')||[];
        e.pathIdx=0;
      }
      if(e.patrolPath&&e.pathIdx<e.patrolPath.length){
        const next=e.patrolPath[e.pathIdx];
        if(e.type==='stalker' || (maze[next.y]&&maze[next.y][next.x]===0)){
          e.px=e.x;e.py=e.y;e.x=next.x;e.y=next.y;e.anim=0;
          e.pathIdx++;
        } else {
          e.patrolPath=null;e.pathIdx=0;
        }
      }
    }
    if(e.x===player.x&&e.y===player.y) hurtPlayerFromId(1);
    if(isMultiplayer && e.x===player2.x&&e.y===player2.y) hurtPlayerFromId(2);
  }
}

// ── WIN / DEAD ────────────────────────────────────────────────
function onWin(){
  won=true;clearInterval(timerInterval);stopBGM();sfxWin();
  spawnParticlesAt(goal.x,goal.y,THEME_ACCENT[currentTheme],80);
  const s=STRINGS[lang];
  document.getElementById('win-text').textContent=s.win;
  const perfect=steps<=(COLS+ROWS)*1.2;
  document.getElementById('win-sub').textContent=perfect?s.perf:(steps<=(COLS+ROWS)*2?s.good:s.ok);

  const prevUnlocked=unlockedSkills.slice();
  
  if(level > highestLevelReached) {
    highestLevelReached = level;
    saveSystemConfigOnly(); // Hanya simpan unlock tingkatan highscore global, level petualangan tidak auto-save!
  }
  
  computeUnlocked();

  const newSkills=unlockedSkills.filter(id=>!prevUnlocked.includes(id));
  if(newSkills.length>0){
    const ns=SKILL_DEFS.find(x=>x.id===newSkills[0]);
    document.getElementById('win-unlock').textContent=`${s.newSkill} ${ns.icon} ${ns.name}!`;
    setTimeout(sfxUnlock,200);
  } else {
    document.getElementById('win-unlock').textContent='';
  }

  const currentRunTime = timeLimit > 0 ? (timeLimit - timeLeft) : timer;
  const entry={level,steps,time:currentRunTime,date:Date.now()};
  const idx=addHS(entry);
  const m=String(Math.floor(currentRunTime/60)).padStart(2,'0'),sc=String(currentRunTime%60).padStart(2,'0');
  const rankTxt=idx>=0?(['🥇','🥈','🥉'][idx]||('#'+(idx+1))):'';

  document.getElementById('win-hs-row').innerHTML=`<div class="hs-row"><span class="hs-rank">${rankTxt}</span><span class="hs-lvl hs-new">LV${level}</span><span class="hs-time">${m}:${sc}</span><span class="hs-steps">${steps}👣</span></div>`;
  document.getElementById('win-hs-panel').style.display='block';
  document.getElementById('btn-next').textContent=level>=LEVELS.length?s.replay:s.next;  document.getElementById('win-overlay').style.display='flex';
}
function onDead(reason){
  gameOver=true;clearInterval(timerInterval);stopBGM();sfxDead();
  document.getElementById('dead-reason').textContent=reason||'Kena musuh!';
  document.getElementById('dead-overlay').style.display='flex';
}

// ── GAME LOOP ─────────────────────────────────────────────────
let lastT=0,moveTimer2=0, moveTimerP2=0;
function gameLoop(ts=0){
  const dt=Math.min(ts-lastT,50);lastT=ts;
  const gameScreen=document.getElementById('screen-game');
  if(gameScreen && gameScreen.classList.contains('active')&&mazeReady){
    if(!paused&&!gameOver&&!won){
      trapAnimateTimer += 1; 
      handleInput(dt);
      updateEnemies(dt);
      if(player.invincible>0)player.invincible--;
      if(isMultiplayer && player2.invincible>0) player2.invincible--;
    }
    draw(dt);
  }
  requestAnimationFrame(gameLoop);
}

function handleInput(dt){
  moveTimer2-=dt;
  moveTimerP2-=dt;
  
  let baseSpd1 = activeBuffs['speed'] ? 58 : 115;
  if(activeBuffs['mud_slow'] > 0) baseSpd1 = baseSpd1 * 2.2; 
  
  if(moveTimer2 <= 0){
    let m1 = false;
    if(keys['w']||keys['W']) m1=tryMovePlayer(player, 0, -1, 1);
    else if(keys['s']||keys['S']) m1=tryMovePlayer(player, 0, 1, 1);
    else if(keys['a']||keys['A']) m1=tryMovePlayer(player, -1, 0, 1);
    else if(keys['d']||keys['D']) m1=tryMovePlayer(player, 1, 0, 1);
    if(m1) moveTimer2 = baseSpd1;
  }

  if(isMultiplayer && moveTimerP2 <= 0 && p2Lives > 0){
    let baseSpd2 = activeBuffs['speed_p2'] ? 58 : 115;
    if(activeBuffs['mud_slow_p2'] > 0) baseSpd2 = baseSpd2 * 2.2;

    let m2 = false;
    if(keys['ArrowUp']) m2=tryMovePlayer(player2, 0, -1, 2);
    else if(keys['ArrowDown']) m2=tryMovePlayer(player2, 0, 1, 2);
    else if(keys['ArrowLeft']) m2=tryMovePlayer(player2, -1, 0, 2);
    else if(keys['ArrowRight']) m2=tryMovePlayer(player2, 1, 0, 2);
    if(m2) moveTimerP2 = baseSpd2;
  }
}

// ── RENDER ENGINE (CANVAS DRAWING) ────────────────────────────
function draw(dt){
  if(!mazeReady)return;
  const canvas=document.getElementById('maze-canvas');
  const ctx=canvas.getContext('2d');
  const cs=cellSize;
  const accent=getCSSVar('--accent')||'#00ffcc';
  const wall1=getCSSVar('--wall1')||'#1a2a40';
  const wall2=getCSSVar('--wall2')||'#0d1825';
  const floor=getCSSVar('--floor')||'#0d1520';
  const floorG=getCSSVar('--floor-grid')||'#0f2035';
  const wallTop=getCSSVar('--wall-top')||'#1e3050';
  const goalC=THEME_GOAL[currentTheme]||'#ffcc00';
  const isFog=gameMode==='fog';
  const W=canvas.width, H=canvas.height;

  ctx.clearRect(0,0,W,H);

  if(activeBuffs['torch'] !== undefined) {
    revealFog(player.x, player.y);
    if(isMultiplayer && p2Lives > 0) revealFog(player2.x, player2.y);
  }

  for(let y=0;y<ROWS;y++){for(let x=0;x<COLS;x++){
    const vis=!isFog||fogReveal[y][x];
    if(!vis){ctx.fillStyle='#050508';ctx.fillRect(x*cs,y*cs,cs,cs);continue;}
    if(maze[y][x]===0){
      ctx.fillStyle=floor;ctx.fillRect(x*cs,y*cs,cs,cs);
      if(visitedCells.has(`${x},${y}`)){
        ctx.fillStyle=`rgba(${hexToRgb(accent)},0.045)`;
        ctx.fillRect(x*cs,y*cs,cs,cs);
      }
      ctx.strokeStyle=floorG;ctx.lineWidth=.4;ctx.strokeRect(x*cs+.2,y*cs+.2,cs-.4,cs-.4);
    } else {
      const bumped=tileFlash&&tileFlash.x===x&&tileFlash.y===y&&tileFlash.t>0;
      const g=ctx.createLinearGradient(x*cs,y*cs,x*cs,(y+1)*cs);
      if(bumped){
        const b=tileFlash.t;
        const t2=b*0.6;
        const w1r=parseInt(wall1.slice(1,3)||'1a',16),w1g=parseInt(wall1.slice(3,5)||'2a',16),w1b=parseInt(wall1.slice(5,7)||'40',16);
        const br=Math.round(w1r*(1-t2)+0xaa*t2),bg2=Math.round(w1g*(1-t2)+0xcc*t2),bb=Math.round(w1b*(1-t2)+0xff*t2);
        g.addColorStop(0,`rgb(${br},${bg2},${bb})`);
        g.addColorStop(1,wall2);
      } else {
        g.addColorStop(0,wall1);g.addColorStop(1,wall2);
      }
      ctx.fillStyle=g;ctx.fillRect(x*cs,y*cs,cs,cs);
      ctx.strokeStyle=wall1+'88';ctx.lineWidth=.8;ctx.strokeRect(x*cs,y*cs,cs,cs);
      ctx.fillStyle=bumped?`rgba(180,210,255,${tileFlash.t*0.35})`:wallTop;
      ctx.fillRect(x*cs,y*cs,cs,3);
    }
  }}
  if(tileFlash&&tileFlash.t>0){tileFlash.t-=dt/120;if(tileFlash.t<=0)tileFlash=null;}

  for(const tr of traps){
    const vis=!isFog||fogReveal[tr.y][tr.x]; if(!vis)continue;
    if(tr.type==='mud'){
      ctx.fillStyle='rgba(139, 90, 43, 0.6)'; 
      ctx.fillRect(tr.x*cs+2, tr.y*cs+2, cs-4, cs-4);
    } else if(tr.type==='spikes'){
      const isUp=Math.floor(trapAnimateTimer / 30) % 2 === 0;
      ctx.fillStyle=isUp?'#ff4444':'#555566';
      ctx.font=`${cs*.35}px monospace`; ctx.textAlign='center'; ctx.textBaseline='middle';
      ctx.fillText(isUp?'🛑':'·', tr.x*cs+cs/2, tr.y*cs+cs/2);
    }
  }

  trailCells=trailCells.filter(t=>t.age<1);
  for(const t of trailCells){
    t.age+=dt/600;
    const a=0.13*(1-t.age);
    ctx.fillStyle=`rgba(${hexToRgb(accent)},${a})`;
    ctx.fillRect(t.x*cs+3,t.y*cs+3,cs-6,cs-6);
  }

  const goalVis=!isFog||fogReveal[goal.y][goal.x];
  if(goalVis){
    const pulse=.5+.5*Math.sin(Date.now()/380);
    const locked=collectedStars<totalStars;
    const gc=locked?'#5555aa':goalC;
    ctx.strokeStyle=`rgba(${hexToRgb(gc)},${0.18+0.12*pulse})`;
    ctx.lineWidth=2;
    ctx.beginPath();ctx.arc(goal.x*cs+cs/2,goal.y*cs+cs/2,cs*.72,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle=`rgba(${hexToRgb(gc)},${0.12+0.08*pulse})`;
    ctx.beginPath();ctx.arc(goal.x*cs+cs/2,goal.y*cs+cs/2,cs*.72,0,Math.PI*2);ctx.fill();
    ctx.fillStyle=gc;ctx.font=`bold ${cs*.44}px monospace`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(locked?'🔒':'★',goal.x*cs+cs/2,goal.y*cs+cs/2+1);
    if(locked){
      const need=totalStars-collectedStars;
      ctx.font=`${cs*.2}px monospace`;ctx.fillStyle='#aaaaff';
      ctx.fillText(`${need}⭐`,goal.x*cs+cs/2,goal.y*cs+cs*.82);
    }
  }

  for(const st of starItems){
    if(st.collected)continue;
    const vis=!isFog||fogReveal[st.y][st.x];if(!vis)continue;
    const p=.5+.5*Math.sin(Date.now()/290+st.x*1.7);
    ctx.fillStyle=`rgba(255,204,0,${0.15+0.1*p})`;
    ctx.beginPath();ctx.arc(st.x*cs+cs/2,st.y*cs+cs/2,cs*.46,0,Math.PI*2);ctx.fill();
    ctx.fillStyle='#ffcc00';ctx.font=`${cs*.38}px monospace`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText('⭐',st.x*cs+cs/2,st.y*cs+cs/2+1);
  }

  const PWC={speed:'#00ffcc',shield:'#4488ff',torch:'#ffa500'};
  const PWI={speed:'⚡',shield:'🛡',torch:'🕯️'};
  for(const pw of powerups){
    if(pw.collected)continue;
    const vis=!isFog||fogReveal[pw.y][pw.x];if(!vis)continue;
    const p=.5+.5*Math.sin(Date.now()/480+pw.x*2.5);
    const c=PWC[pw.type]||'#fff';
    ctx.fillStyle=`rgba(${hexToRgb(c)},${0.14+0.08*p})`;
    ctx.beginPath();ctx.arc(pw.x*cs+cs/2,pw.y*cs+cs/2,cs*.43,0,Math.PI*2);ctx.fill();
    ctx.strokeStyle=`rgba(${hexToRgb(c)},${0.4+0.2*p})`;ctx.lineWidth=1;
    ctx.beginPath();ctx.arc(pw.x*cs+cs/2,pw.y*cs+cs/2,cs*.43,0,Math.PI*2);ctx.stroke();
    ctx.fillStyle=c;ctx.font=`${cs*.34}px monospace`;ctx.textAlign='center';ctx.textBaseline='middle';
    ctx.fillText(PWI[pw.type],pw.x*cs+cs/2,pw.y*cs+cs/2+1);
  }

  function drawArka(ctx, cx, cy, size, facing, bobOffset, hasSpeed, hasShield, hasTorch, isP2 = false) {
    const s = size / 16; 
    ctx.save();
    ctx.translate(cx, cy - size * 0.1);
    if (facing === 'left') ctx.scale(-1, 1);

    ctx.fillStyle = 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(0, size * 0.52, size * 0.35, size * 0.1, 0, 0, Math.PI * 2); ctx.fill();

    const bob = bobOffset;

    const legAnim = Math.sin(Date.now() / 140) * 2 * s;
    ctx.fillStyle = isP2 ? '#5a2a4a' : '#2a3a5a'; 
    ctx.fillRect(-4*s, 6*s + bob, 3*s, 4*s + legAnim);
    ctx.fillStyle = '#4a2a1a'; 
    ctx.fillRect(-4*s, 9*s + bob + legAnim, 3*s, 2*s);
    ctx.fillStyle = isP2 ? '#5a2a4a' : '#2a3a5a';
    ctx.fillRect(1*s, 6*s + bob, 3*s, 4*s - legAnim);
    ctx.fillStyle = '#4a2a1a';
    ctx.fillRect(1*s, 9*s + bob - legAnim, 3*s, 2*s);

    ctx.fillStyle = hasTorch ? (isP2 ? '#cc22aa' : '#cc7a22') : (isP2 ? '#991166' : '#7a4e2a');
    ctx.fillRect(-4*s, 1*s + bob, 8*s, 6*s);
    ctx.fillStyle = isP2 ? '#550533' : '#5a3a18';
    ctx.fillRect(-4*s, 5*s + bob, 8*s, 1*s);
    ctx.fillStyle = '#c8a87a';
    ctx.fillRect(-1*s, 2*s + bob, 2*s, 3*s);

    const armSwing = Math.sin(Date.now() / 140) * 2 * s;
    ctx.fillStyle = isP2 ? '#991166' : '#7a4e2a';
    ctx.fillRect(-6*s, 1*s + bob + armSwing, 2*s, 4*s);
    ctx.fillStyle = '#c8a87a';
    ctx.fillRect(-6*s, 4*s + bob + armSwing, 2*s, 2*s); 
    ctx.fillStyle = isP2 ? '#991166' : '#7a4e2a';
    ctx.fillRect(4*s, 1*s + bob - armSwing, 2*s, 4*s);
    if (hasTorch) {
      ctx.fillStyle = '#cc9933'; ctx.fillRect(4*s, 5*s + bob - armSwing, 3*s, 3*s);
      ctx.fillStyle = 'rgba(255,200,80,0.7)'; ctx.beginPath(); ctx.arc(5.5*s, 6*s + bob - armSwing, 3*s, 0, Math.PI*2); ctx.fill();
    } else {
      ctx.fillStyle = '#c8a87a'; ctx.fillRect(4*s, 4*s + bob - armSwing, 2*s, 2*s);
    }

    ctx.fillStyle = '#c8a87a'; ctx.fillRect(-3*s, -6*s + bob, 6*s, 6*s);
    ctx.fillStyle = isP2 ? '#1a0518' : '#1a1008'; 
    ctx.fillRect(-3*s, -6*s + bob, 6*s, 2*s);
    ctx.fillRect(-3*s, -4*s + bob, 1*s, 1*s); 
    ctx.fillRect(2*s, -4*s + bob, 1*s, 1*s);  
    ctx.fillStyle = isP2 ? '#aa0044' : '#1a1008';
    ctx.fillRect(-2*s, -3*s + bob, 1*s, 1*s); ctx.fillRect(1*s,  -3*s + bob, 1*s, 1*s);
    ctx.fillStyle = '#8a5a3a'; ctx.fillRect(-1*s, -1*s + bob, 2*s, 1*s);
    ctx.fillStyle = isP2 ? '#ff4488' : '#cc4422'; ctx.fillRect(-3*s, 0*s + bob, 6*s, 1*s);

    if (hasSpeed) {
      ctx.globalAlpha = 0.5 + 0.3*Math.sin(Date.now()/120);
      ctx.strokeStyle = isP2 ? '#ff00ff' : '#00ff88';
      ctx.lineWidth = 1.5; ctx.beginPath(); ctx.ellipse(0, 3*s+bob, 7*s, 9*s, 0, 0, Math.PI*2); ctx.stroke();
      ctx.globalAlpha = 1;
    }
    ctx.restore();
  }

  function drawSpider(ctx, cx, cy, size, frozen, isStalker, animTick) {
    const s = size / 16; ctx.save(); ctx.translate(cx, cy + size * 0.05);
    ctx.fillStyle = isStalker ? 'rgba(120,0,200,0.2)' : 'rgba(0,0,0,0.3)';
    ctx.beginPath(); ctx.ellipse(0, size * 0.44, size * 0.48, size * 0.11, 0, 0, Math.PI * 2); ctx.fill();

    if (frozen) { ctx.globalAlpha = 0.7; ctx.fillStyle = '#aaddff'; }
    const legBob = Math.sin(animTick * 0.12) * 1.5 * s;

    const legPairs = [
      [-5*s, -2*s,  -10*s, -5*s - legBob], [-5*s, -1*s,  -11*s,  1*s + legBob],
      [-5*s,  0*s,  -10*s,  4*s - legBob], [-5*s,  1*s,  -8*s,  6*s + legBob],
      [ 5*s, -2*s,   10*s, -5*s - legBob], [ 5*s, -1*s,   11*s,  1*s + legBob],
      [ 5*s,  0*s,   10*s,  4*s - legBob], [ 5*s,  1*s,   8*s,  6*s + legBob],
    ];
    ctx.strokeStyle = frozen ? '#88ccff' : (isStalker ? '#6622aa' : '#2a2030');
    ctx.lineWidth = 1.5 * s;
    for (const [x1, y1, x2, y2] of legPairs) {
      ctx.beginPath(); ctx.moveTo(x1, y1); ctx.lineTo((x1+x2)/2, (y1+y2)/2 - 2*s); ctx.lineTo(x2, y2); ctx.stroke();
    }

    ctx.fillStyle = frozen ? '#88ccff' : (isStalker ? '#5511aa' : '#2a2035');
    ctx.beginPath(); ctx.ellipse(0, 2*s, 5*s, 6*s, 0, 0, Math.PI*2); ctx.fill();
    if (!frozen) {
      ctx.fillStyle = isStalker ? '#9944dd' : '#3a3050'; ctx.beginPath(); ctx.ellipse(0, 2*s, 3*s, 4*s, 0, 0, Math.PI*2); ctx.fill();
      ctx.fillStyle = isStalker ? '#bb66ff' : '#4a3a60'; ctx.fillRect(-1*s, 0*s, 2*s, 4*s);
    }

    ctx.fillStyle = frozen ? '#aaddff' : (isStalker ? '#7722cc' : '#3a3045');
    ctx.beginPath(); ctx.ellipse(0, -3*s, 4.5*s, 4*s, 0, 0, Math.PI*2); ctx.fill();

    const eyeColor = frozen ? '#cceeff' : (isStalker ? '#cc44ff' : '#44ff44');
    ctx.fillStyle = eyeColor;
    if (!frozen) { ctx.shadowColor = eyeColor; ctx.shadowBlur = 4; }
    ctx.beginPath(); ctx.arc(-2*s, -4*s, 1.2*s, 0, Math.PI*2); ctx.arc( 2*s, -4*s, 1.2*s, 0, Math.PI*2); ctx.fill();
    ctx.beginPath(); ctx.arc(-4*s, -3*s, 0.7*s, 0, Math.PI*2); ctx.arc( 4*s, -3*s, 0.7*s, 0, Math.PI*2); ctx.arc(-1*s, -5.5*s, 0.6*s, 0, Math.PI*2); ctx.arc( 1*s, -5.5*s, 0.6*s, 0, Math.PI*2); ctx.fill();
    ctx.shadowBlur = 0;

    ctx.fillStyle = frozen ? '#88bbdd' : '#ddddcc'; ctx.fillRect(-2*s, -1*s, 1.2*s, 2*s); ctx.fillRect(0.8*s, -1*s, 1.2*s, 2*s);
    if (frozen) {
      ctx.strokeStyle = '#cceeff'; ctx.lineWidth = 1.2;
      for (let a = 0; a < 6; a++) {
        const ang = a * Math.PI / 3; ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(ang)*7*s, Math.sin(ang)*7*s); ctx.stroke();
      }
    }
    if (isStalker && !frozen) {
      ctx.globalAlpha = 0.25 + 0.15 * Math.sin(animTick * 0.08); ctx.fillStyle = '#bb44ff';
      ctx.beginPath(); ctx.ellipse(0, 0, 10*s, 12*s, 0, 0, Math.PI*2); ctx.fill();
    }
    ctx.restore();
  }

  for(const e of enemies){
    if(isFog&&!(fogReveal[e.y]&&fogReveal[e.y][e.x]))continue;
    const ea2=ease(Math.min(1,(e.anim||1)));
    const ex=((e.px||e.x)*(1-ea2)+e.x*ea2)*cs+cs/2;
    const ey=((e.py||e.y)*(1-ea2)+e.y*ea2)*cs+cs/2;
    drawSpider(ctx, ex, ey, cs * 0.85, e.frozen>0, e.type==='stalker', Date.now());
  }

  for(let i=particles.length-1;i>=0;i--){
    const p=particles[i]; p.x+=p.vx*(dt/16); p.y+=p.vy*(dt/16); p.vy+=.14; p.life-=dt/16;
    if(p.life<=0){particles.splice(i,1); continue;}
    ctx.globalAlpha=p.life/p.maxLife; ctx.fillStyle=p.color; ctx.fillRect(p.x-2,p.y-2,4,4);
  }
  ctx.globalAlpha=1;

  player.anim=Math.min(1,(player.anim||1)+(dt/110));
  const pea=ease(player.anim);
  const ppx=((player.px||player.x)*(1-pea)+player.x*pea)*cs+cs/2;
  const ppy=((player.py||player.y)*(1-pea)+player.y*pea)*cs+cs/2;
  const blink=player.invincible>0&&Math.floor(Date.now()/90)%2===0;

  if(!blink){
    if(activeBuffs['shield']>0){
      ctx.strokeStyle=`rgba(68,136,255,${0.7 + 0.3*Math.sin(Date.now()/200)})`; ctx.lineWidth=3;
      ctx.beginPath();ctx.arc(ppx,ppy,cs*0.6,0,Math.PI*2);ctx.stroke();
    }
    const bobAmt = player.anim < 1 ? Math.sin(player.anim * Math.PI) * -2 * (cs/28) : 0;
    drawArka(ctx, ppx, ppy, cs * 0.88, player._facing, bobAmt, activeBuffs['speed'] > 0, activeBuffs['shield'] > 0, activeBuffs['torch'] > 0, false);
  }

  if (isMultiplayer && p2Lives > 0) {
    player2.anim = Math.min(1, (player2.anim || 1) + (dt / 110));
    const pea2 = ease(player2.anim);
    const ppx2 = ((player2.px || player2.x) * (1 - pea2) + player2.x * pea2) * cs + cs/2;
    const ppy2 = ((player2.py || player2.y) * (1 - pea2) + player2.y * pea2) * cs + cs/2;
    const blink2 = player2.invincible > 0 && Math.floor(Date.now() / 90) % 2 === 0;

    if (!blink2) {
      if(activeBuffs['shield_p2'] > 0){
        ctx.strokeStyle = `rgba(255, 68, 170, ${0.7 + 0.3 * Math.sin(Date.now() / 200)})`; ctx.lineWidth = 3;
        ctx.beginPath(); ctx.arc(ppx2, ppy2, cs * 0.6, 0, Math.PI * 2); ctx.stroke();
      }
      const bobAmt2 = player2.anim < 1 ? Math.sin(player2.anim * Math.PI) * -2 * (cs / 28) : 0;
      drawArka(ctx, ppx2, ppy2, cs * 0.88, player2._facing, bobAmt2, activeBuffs['speed_p2'] > 0, activeBuffs['shield_p2'] > 0, activeBuffs['torch'] > 0, true);
    }
  }

  let closestDist=999;
  for(const e of enemies){
    if(e.frozen>0)continue;
    const d=Math.abs(e.x-player.x)+Math.abs(e.y-player.y);
    if(d<closestDist)closestDist=d;
  }
  if(closestDist<=3&&enemies.length>0){
    const intensity=(1-(closestDist/4))*0.28;
    const vg=ctx.createRadialGradient(W/2,H/2,H*.25,W/2,H/2,H*.72);
    vg.addColorStop(0,'rgba(255,40,60,0)'); vg.addColorStop(1,`rgba(255,40,60,${intensity})`);
    ctx.fillStyle=vg;ctx.fillRect(0,0,W,H);
  }

  if(hurtFlash>0){
    hurtFlash-=dt/16;
    const hg=ctx.createRadialGradient(W/2,H/2,H*.2,W/2,H/2,H*.65);
    hg.addColorStop(0,'rgba(255,80,80,0)'); hg.addColorStop(1,`rgba(255,80,80,${Math.max(0,hurtFlash/22)*0.35})`);
    ctx.fillStyle=hg;ctx.fillRect(0,0,W,H);
  }
}

// ── LEVEL TRANSITION ──────────────────────────────────────────
function doLevelTransition(cb){
  const el=document.getElementById('level-transition');
  const txt=document.getElementById('lt-text');
  if(txt) txt.textContent=level<=LEVELS.length?('LEVEL '+level):(STRINGS[lang].complete||'ALL CLEAR!');
  if(el) el.classList.add('show');
  setTimeout(cb,550);
  setTimeout(()=>el && el.classList.remove('show'),1100);
}

// ── BUTTON EVENTS ─────────────────────────────────────────────
document.getElementById('btn-play').onclick=()=>{
  level=1;lives=3;p2Lives=3;
  stopLobbyMusic();
  showScreen('game');
  setTimeout(()=>doLevelTransition(initLevel),280);
};

// MANUAL LOAD GAME BUTTON EVENT
const btnContinue = document.getElementById('btn-continue');
if(btnContinue) {
  btnContinue.onclick=()=>{
    const savedConfig = loadGameData();
    // Memuat level persis di tempat kamu menekan tombol save game terakhir kali
    level = savedConfig.savedLevel || 1; 
    lives=3; p2Lives=3;
    stopLobbyMusic();
    showScreen('game');
    setTimeout(()=>doLevelTransition(initLevel),280);
  };
}

// MANUAL SAVE GAME BUTTON EVENT (DI MENU PAUSE)
const btnSaveManual = document.getElementById('btn-save-manual');
if(btnSaveManual) {
  btnSaveManual.onclick=()=>{
    saveGameDataManual();
    togglePause(); // Lanjutkan game kembali setelah save berhasil
  };
}

document.getElementById('btn-guide').onclick=()=>showScreen('guide');
document.getElementById('btn-guide-back').onclick=()=>showScreen('menu');
document.getElementById('btn-lang').onclick=()=>showScreen('lang');
document.getElementById('btn-hs').onclick=()=>{renderHS();showScreen('hs');};
document.getElementById('btn-hs-back').onclick=()=>showScreen('menu');
document.getElementById('btn-hs-clear').onclick=()=>{ if(confirm(STRINGS[lang].clearConfirm)){saveHS([]);renderHS();} };
document.getElementById('btn-lang-back').onclick=()=>{showScreen('menu');applyLang();};
document.getElementById('btn-menu').onclick=()=>{clearInterval(timerInterval);stopBGM();mazeReady=false;showScreen('menu');startLobbyMusic();};
document.getElementById('btn-next').onclick=()=>{
  if(level>=LEVELS.length)level=1;else level++;
  document.getElementById('win-overlay').style.display='none';
  doLevelTransition(initLevel);
};
document.getElementById('btn-retry').onclick=()=>{ lives=3; p2Lives=3; document.getElementById('dead-overlay').style.display='none';doLevelTransition(initLevel); };
document.getElementById('btn-dead-menu').onclick=()=>{clearInterval(timerInterval);stopBGM();mazeReady=false;showScreen('menu');startLobbyMusic();};
document.getElementById('btn-pause').onclick=togglePause;
document.getElementById('btn-resume').onclick=togglePause;
document.getElementById('btn-restart').onclick=()=>{paused=false;document.getElementById('pause-overlay').style.display='none';lives=3;p2Lives=3;doLevelTransition(initLevel);};
document.getElementById('btn-pause-menu').onclick=()=>{paused=false;clearInterval(timerInterval);stopBGM();mazeReady=false;showScreen('menu');startLobbyMusic();};

// ── D-PAD ─────────────────────────────────────────────────────
function bindDpad(id,dx,dy){
  const btn=document.getElementById(id);let iv=null;
  if(!btn) return;
  function press(){tryMovePlayer(player,dx,dy,1);iv=setInterval(()=>tryMovePlayer(player,dx,dy,1),145);btn.classList.add('pressed');}
  function release(){clearInterval(iv);btn.classList.remove('pressed');}
  btn.addEventListener('touchstart',e=>{e.preventDefault();press();},{passive:false});
  btn.addEventListener('touchend',e=>{e.preventDefault();release();},{passive:false});
  btn.addEventListener('mousedown',press);btn.addEventListener('mouseup',release);btn.addEventListener('mouseleave',release);
}
bindDpad('dpad-up',0,-1);bindDpad('dpad-down',0,1);bindDpad('dpad-left',-1,0);bindDpad('dpad-right',1,0);
const dpadOk = document.getElementById('dpad-ok');
if(dpadOk) dpadOk.addEventListener('click',togglePause);

// ── SWIPE CONTROL (P1 ONLY) ──────────────────────────────────
let tx=0,ty=0;
const mazeCanvas = document.getElementById('maze-canvas');
if(mazeCanvas) {
  mazeCanvas.addEventListener('touchstart',e=>{tx=e.touches[0].clientX;ty=e.touches[0].clientY;e.preventDefault();},{passive:false});
  mazeCanvas.addEventListener('touchend',e=>{
    const dx=e.changedTouches[0].clientX-tx,dy=e.changedTouches[0].clientY-ty;
    if(Math.abs(dx)>Math.abs(dy))tryMovePlayer(player,dx>0?1:-1,0,1);else tryMovePlayer(player,0,dy>0?1:-1,1);
    e.preventDefault();
  },{passive:false});
}

// ── MENU BACKGROUND ANIMASI ───────────────────────────────────
(function(){
  const canvas = document.getElementById('menu-bg-canvas'); if(!canvas) return;
  const ctx = canvas.getContext('2d'); let W, H;
  const CELLS = []; const LINES = []; let t = 0;

  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initBg(); }
  function resize(){ W = canvas.width = window.innerWidth; H = canvas.height = window.innerHeight; initBg(); }
  function initBg(){
    CELLS.length = 0; LINES.length = 0;
    const cols = Math.ceil(W / 38) + 2; const rows = Math.ceil(H / 38) + 2;
    for(let y = 0; y < rows; y++){
      for(let x = 0; x < cols; x++){
        CELLS.push({
          bx: x * 38 - 19, by: y * 38 - 19, ox: (Math.random()-.5)*18, oy: (Math.random()-.5)*18,
          vx: (Math.random()-.5)*0.18, vy: (Math.random()-.5)*0.18, size: 1.5 + Math.random()*2,
          alpha: 0.06 + Math.random()*0.14, phase: Math.random()*Math.PI*2
        });
      }
    }
    for(let i = 0; i < 18; i++){
      LINES.push({
        x: Math.random()*W, y: Math.random()*H, len: 40 + Math.random()*90,
        angle: (Math.floor(Math.random()*2)) * Math.PI/2, speed: 0.12 + Math.random()*0.22,
        alpha: 0.04 + Math.random()*0.09, width: 1 + Math.random()*1.5, phase: Math.random()*Math.PI*2
      });
    }
  }

  function drawBg(ts){
    const menuScr = document.getElementById('screen-menu');
    if(!menuScr || (!menuScr.classList.contains('active') &&
       !document.getElementById('screen-guide').classList.contains('active') &&
       !document.getElementById('screen-hs').classList.contains('active') &&
       !document.getElementById('screen-lang').classList.contains('active'))){
      requestAnimationFrame(drawBg); return;
    }
    t = ts * 0.001; ctx.clearRect(0, 0, W, H);

    const grad = ctx.createRadialGradient(W*.5, H*.45, 0, W*.5, H*.5, Math.max(W,H)*.72);
    grad.addColorStop(0, 'rgba(20,30,55,0.98)'); grad.addColorStop(1, 'rgba(5,5,12,0.98)');
    ctx.fillStyle = grad; ctx.fillRect(0,0,W,H);

    for(const c of CELLS){
      c.ox += c.vx; c.oy += c.vy; if(Math.abs(c.ox) > 22){ c.vx *= -1; } if(Math.abs(c.oy) > 22){ c.vy *= -1; }
      const px = c.bx + c.ox; const py = c.by + c.oy; const pulse = 0.5 + 0.5*Math.sin(t*1.4 + c.phase);
      ctx.globalAlpha = c.alpha * (0.5 + 0.5*pulse); ctx.fillStyle = '#00ffcc';
      ctx.beginPath(); ctx.arc(px, py, c.size * (0.7+0.3*pulse), 0, Math.PI*2); ctx.fill();
    }

    for(const ln of LINES){
      ln.y += ln.speed; if(ln.y > H + 50) { ln.y = -50; ln.x = Math.random()*W; }
      const pulse = 0.5 + 0.5*Math.sin(t*0.8 + ln.phase); ctx.globalAlpha = ln.alpha * pulse;
      ctx.strokeStyle = Math.random() > 0.5 ? '#00ffcc' : '#8866ff'; ctx.lineWidth = ln.width;
      ctx.beginPath(); ctx.moveTo(ln.x, ln.y); ctx.lineTo(ln.x + Math.cos(ln.angle)*ln.len, ln.y + Math.sin(ln.angle)*ln.len); ctx.stroke();
    }
    ctx.globalAlpha = 1;
    requestAnimationFrame(drawBg);
  }
  window.addEventListener('resize', resize); resize(); requestAnimationFrame(drawBg);
})();

// ── LOBBY MUSIC (Chill Ambient Synth) ─────────────────────────
let lobbyMusicUnlocked = false; let lobbyAudioCtx = null; let lobbyNodes = {}; let lobbyMusicPlaying = false;
const LOBBY_CHORDS = [[220.00, 261.63, 329.63, 392.00], [174.61, 220.00, 261.63, 349.23], [130.81, 164.81, 196.00, 261.63], [146.83, 196.00, 246.94, 293.66]];
const LOBBY_MELODY = [440.00, 392.00, 349.23, 392.00, 440.00, 523.25, 493.88, 440.00, 392.00, 349.23, 329.63, 349.23, 392.00, 440.00, 392.00, 349.23];
let _lobbyChordIdx = 0; let _lobbyMelIdx = 0; let _lobbyChordTimer = null; let _lobbyMelTimer = null; let _lobbyPadNodes = [];

function getLobbyAudio(){
  if(!lobbyAudioCtx){try{ lobbyAudioCtx = new (window.AudioContext||window.webkitAudioContext)(); }catch(e){ return null; }}
  if(lobbyAudioCtx.state==='suspended') lobbyAudioCtx.resume();
  return lobbyAudioCtx;
}

function startLobbyMusic(){
  if(lobbyMusicPlaying) return; const ac = getLobbyAudio(); if(!ac) return; lobbyMusicPlaying = true;
  const masterGain = ac.createGain(); masterGain.gain.setValueAtTime(0, ac.currentTime); masterGain.gain.linearRampToValueAtTime(0.22, ac.currentTime + 2.5);
  const lpf = ac.createBiquadFilter(); lpf.type = 'lowpass'; lpf.frequency.value = 1800;
  masterGain.connect(lpf); lpf.connect(ac.destination); lobbyNodes.masterGain = masterGain;

  function playChordPad(){
    if(!lobbyMusicPlaying) return; const chord = LOBBY_CHORDS[_lobbyChordIdx % LOBBY_CHORDS.length]; _lobbyChordIdx++;
    chord.forEach((freq, i) => {
      setTimeout(()=>{
        if(!lobbyMusicPlaying) return; const osc = ac.createOscillator(); const g = ac.createGain();
        osc.type = 'sine'; osc.frequency.value = freq; osc.connect(g); g.connect(masterGain);
        const now = ac.currentTime; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.055 + i*0.012, now + 0.8); g.gain.linearRampToValueAtTime(0, now + 5.5);
        osc.start(now); osc.stop(now + 5.8); _lobbyPadNodes.push(osc);
      }, i * 180);
    });
    _lobbyChordTimer = setTimeout(playChordPad, 5600);
  }

  function playMelNote(){
    if(!lobbyMusicPlaying) return; const freq = LOBBY_MELODY[_lobbyMelIdx % LOBBY_MELODY.length]; _lobbyMelIdx++;
    const osc = ac.createOscillator(); const g = ac.createGain(); osc.type = 'sine'; osc.frequency.value = freq; osc.connect(g); g.connect(masterGain);
    const now = ac.currentTime; g.gain.setValueAtTime(0, now); g.gain.linearRampToValueAtTime(0.07, now + 0.04); g.gain.exponentialRampToValueAtTime(0.001, now + 1.1);
    osc.start(now); osc.stop(now + 1.2); _lobbyPadNodes.push(osc);
    const intervals = [420, 560, 700, 840, 1120, 840, 700, 560]; _lobbyMelTimer = setTimeout(playMelNote, intervals[_lobbyMelIdx % intervals.length]);
  }
  playChordPad(); playMelNote();
}

function stopLobbyMusic(){
  if(!lobbyMusicPlaying) return; lobbyMusicPlaying = false; clearTimeout(_lobbyChordTimer); clearTimeout(_lobbyMelTimer);
  if(lobbyNodes.masterGain && lobbyAudioCtx){
    lobbyNodes.masterGain.gain.linearRampToValueAtTime(0, lobbyAudioCtx.currentTime + 1.2);
    setTimeout(()=>{ _lobbyPadNodes.forEach(n=>{ try{ n.stop(); }catch(e){} }); _lobbyPadNodes = []; lobbyNodes = {}; }, 1400);
  }
}

document.addEventListener('click', () => {
  if(!lobbyMusicUnlocked){ lobbyMusicUnlocked = true; const s = document.querySelector('.screen.active'); if(s && s.id !== 'screen-game') startLobbyMusic(); }
}, { once: true });

// ── BOOT GAME LOAD INTEGRATION ────────────────────────────────
function bootGame() {
  const savedConfig = loadGameData();
  
  lang = savedConfig.lang || 'id';
  gameMode = savedConfig.gameMode || 'normal';
  isMultiplayer = savedConfig.isMultiplayer || false;
  highestLevelReached = savedConfig.highestLevelReached || 0;
  
  selectMode(gameMode);
  setMultiplayer(isMultiplayer);
  
  genStars();
  applyLang();
  applyTheme(1);
  computeUnlocked();
  
  document.querySelectorAll('.lang-btn').forEach(b => {
    b.addEventListener('click', () => {
      lang = b.dataset.lang;
      document.querySelectorAll('.lang-btn').forEach(x=>x.classList.remove('sel'));
      b.classList.add('sel');
      applyLang();
      saveSystemConfigOnly(); 
    });
  });
  
  const originalSelectMode = selectMode;
  selectMode = function(m) {
    originalSelectMode(m);
    saveSystemConfigOnly(); 
  };

  const originalSetMultiplayer = setMultiplayer;
  setMultiplayer = function(active) {
    originalSetMultiplayer(active);
    saveSystemConfigOnly(); 
  };

  requestAnimationFrame(gameLoop);
}

bootGame();