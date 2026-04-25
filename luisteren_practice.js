#!/usr/bin/env node
/**
 * A2 Luisteren Practice Tool
 *
 * Usage:
 *   node luisteren_practice.js list              — 列出所有情境
 *   node luisteren_practice.js scenario <N>      — 取得情境 N 的完整練習資料
 *   node luisteren_practice.js quiz <N>          — 取得情境 N 的測驗題
 *   node luisteren_practice.js vocab <N>         — 取得情境 N 的詞彙表
 *   node luisteren_practice.js progress          — 查看練習進度
 *   node luisteren_practice.js mark <N> <score>  — 記錄情境 N 的成績 (0-100)
 *   node luisteren_practice.js next              — 推薦下一個練習情境
 *   node luisteren_practice.js shadowing <N>     — 取得跟讀練習文本（分段）
 */

const fs = require('fs');
const path = require('path');

const BASE_DIR = path.dirname(__filename);
const DATA_FILE = path.join(BASE_DIR, 'luisteren_parsed.json');
const PROGRESS_FILE = path.join(BASE_DIR, 'luisteren_progress.json');
const AUDIO_DIR = path.join(BASE_DIR, 'audio');

// Load data
const data = JSON.parse(fs.readFileSync(DATA_FILE, 'utf8'));

// Load or init progress
function loadProgress() {
  if (fs.existsSync(PROGRESS_FILE)) {
    return JSON.parse(fs.readFileSync(PROGRESS_FILE, 'utf8'));
  }
  return {
    scenarios: {},
    total_sessions: 0,
    last_practice: null
  };
}

function saveProgress(progress) {
  fs.writeFileSync(PROGRESS_FILE, JSON.stringify(progress, null, 2));
}

// Audio file mapping
const AUDIO_FILES = {
  1: 'scenario_01_steven_jari.mp3',
  2: 'scenario_02_hassan_noten.mp3',
  3: 'scenario_03_julio_cursus.mp3',
  4: 'scenario_04_amina_straat.mp3',
  5: 'scenario_05_fara_ziekenhuis.mp3',
  6: 'scenario_06_hamza_snackbar.mp3',
  7: 'scenario_07_melvin_enrico.mp3',
  8: 'scenario_08_sonja_zinep.mp3',
  9: 'scenario_09_paula_verhalen.mp3',
  10: 'scenario_10_koningsdag.mp3'
};

// Commands
const command = process.argv[2];
const arg1 = process.argv[3];
const arg2 = process.argv[4];

switch (command) {
  case 'list':
    listScenarios();
    break;
  case 'scenario':
    showScenario(parseInt(arg1));
    break;
  case 'quiz':
    showQuiz(parseInt(arg1));
    break;
  case 'vocab':
    showVocab(parseInt(arg1));
    break;
  case 'progress':
    showProgress();
    break;
  case 'mark':
    markProgress(parseInt(arg1), parseInt(arg2));
    break;
  case 'next':
    suggestNext();
    break;
  case 'shadowing':
    showShadowing(parseInt(arg1));
    break;
  default:
    console.log(`Usage: node luisteren_practice.js <command> [args]
Commands: list, scenario <N>, quiz <N>, vocab <N>, progress, mark <N> <score>, next, shadowing <N>`);
}

function listScenarios() {
  const progress = loadProgress();
  console.log('🎧 A2 Luisteren — 10 個考試情境\n');
  data.scenarios.forEach(s => {
    const p = progress.scenarios[s.id];
    const status = p ? (p.best_score >= 80 ? '✅' : p.attempts > 0 ? '🔄' : '⬜') : '⬜';
    const score = p ? ` (最佳: ${p.best_score}%, 練${p.attempts}次)` : '';
    const type = s.type === 'video' ? '🎬' : '🔊';
    console.log(`${status} ${type} ${s.id}. ${s.title}${score}`);
    console.log(`   ${s.questions.length} 題 | ${s.key_vocabulary.length} 詞彙`);
  });

  const total = data.scenarios.length;
  const practiced = Object.keys(progress.scenarios).filter(k => progress.scenarios[k].attempts > 0).length;
  const mastered = Object.keys(progress.scenarios).filter(k => progress.scenarios[k].best_score >= 80).length;
  console.log(`\n📊 進度：${practiced}/${total} 已練習 | ${mastered}/${total} 已掌握`);
}

function showScenario(n) {
  const s = data.scenarios.find(s => s.id === n);
  if (!s) { console.log('找不到情境 ' + n); return; }

  const audioPath = path.join(AUDIO_DIR, AUDIO_FILES[n]);

  const output = {
    title: `🎧 情境 ${s.id}：${s.title}`,
    type: s.type === 'video' ? '🎬 影片' : '🔊 音頻',
    context: s.context,
    context_zh: getContextZh(s.id),
    dialogue: s.dialogue,
    audio_file: audioPath,
    questions_count: s.questions.length,
    vocab_count: s.key_vocabulary.length
  };

  console.log(JSON.stringify(output, null, 2));
}

function showQuiz(n) {
  const s = data.scenarios.find(s => s.id === n);
  if (!s) { console.log('找不到情境 ' + n); return; }

  console.log(`📝 情境 ${s.id} 測驗 — ${s.title}\n`);
  s.questions.forEach((q, i) => {
    console.log(`【問題 ${i + 1}】${q.question}`);
    if (q.options && Array.isArray(q.options)) {
      q.options.forEach((opt, j) => {
        const letter = String.fromCharCode(65 + j);
        console.log(`  ${letter}. ${opt}`);
      });
    }
    console.log(`  ✅ 正確答案：${q.answer}`);
    console.log('');
  });
}

function showVocab(n) {
  const s = data.scenarios.find(s => s.id === n);
  if (!s) { console.log('找不到情境 ' + n); return; }

  console.log(`📚 情境 ${s.id} 詞彙 — ${s.title}\n`);
  s.key_vocabulary.forEach((v, i) => {
    const [nl, ...rest] = v.split(' - ');
    const en = rest.join(' - ');
    console.log(`${i + 1}. ${nl.trim()} → ${en.trim()}`);
  });
}

function showProgress() {
  const progress = loadProgress();
  console.log(JSON.stringify(progress, null, 2));
}

function markProgress(n, score) {
  const progress = loadProgress();
  if (!progress.scenarios[n]) {
    progress.scenarios[n] = { attempts: 0, best_score: 0, scores: [], last_practice: null };
  }
  progress.scenarios[n].attempts++;
  progress.scenarios[n].scores.push(score);
  progress.scenarios[n].best_score = Math.max(progress.scenarios[n].best_score, score);
  progress.scenarios[n].last_practice = new Date().toISOString().split('T')[0];
  progress.total_sessions++;
  progress.last_practice = new Date().toISOString().split('T')[0];
  saveProgress(progress);
  console.log(`✅ 情境 ${n} 記錄完成：${score}% (最佳: ${progress.scenarios[n].best_score}%)`);
}

function suggestNext() {
  const progress = loadProgress();

  // Priority: unpracticed > low score > oldest practice
  const unpracticed = data.scenarios.filter(s => !progress.scenarios[s.id] || progress.scenarios[s.id].attempts === 0);
  if (unpracticed.length > 0) {
    const s = unpracticed[0];
    console.log(JSON.stringify({
      recommendation: 'new',
      scenario_id: s.id,
      title: s.title,
      reason: '尚未練習',
      audio_file: path.join(AUDIO_DIR, AUDIO_FILES[s.id])
    }));
    return;
  }

  // Find lowest score
  const byScore = data.scenarios
    .map(s => ({ ...s, score: progress.scenarios[s.id]?.best_score || 0 }))
    .sort((a, b) => a.score - b.score);

  if (byScore[0].score < 80) {
    console.log(JSON.stringify({
      recommendation: 'review',
      scenario_id: byScore[0].id,
      title: byScore[0].title,
      reason: `最低分 ${byScore[0].score}%，需要加強`,
      audio_file: path.join(AUDIO_DIR, AUDIO_FILES[byScore[0].id])
    }));
    return;
  }

  // All mastered — find oldest
  const byDate = data.scenarios
    .map(s => ({ ...s, last: progress.scenarios[s.id]?.last_practice || '1970-01-01' }))
    .sort((a, b) => a.last.localeCompare(b.last));

  console.log(JSON.stringify({
    recommendation: 'refresh',
    scenario_id: byDate[0].id,
    title: byDate[0].title,
    reason: `最久沒練（${byDate[0].last}），複習一下`,
    audio_file: path.join(AUDIO_DIR, AUDIO_FILES[byDate[0].id])
  }));
}

function showShadowing(n) {
  const s = data.scenarios.find(s => s.id === n);
  if (!s) { console.log('找不到情境 ' + n); return; }

  // Split dialogue into segments for shadowing
  const lines = s.dialogue.split('\n').filter(l => l.trim());
  const segments = [];
  let current = [];

  for (const line of lines) {
    current.push(line);
    // Group 2-3 lines per segment
    if (current.length >= 2) {
      segments.push(current.join('\n'));
      current = [];
    }
  }
  if (current.length > 0) {
    segments.push(current.join('\n'));
  }

  console.log(`🎙️ 跟讀練習 — 情境 ${s.id}：${s.title}\n`);
  console.log(`分成 ${segments.length} 段，每段 2-3 句\n`);
  segments.forEach((seg, i) => {
    console.log(`--- 第 ${i + 1} 段 ---`);
    console.log(seg);
    console.log('');
  });
}

// Chinese context translations
function getContextZh(id) {
  const map = {
    1: 'Steven 在街上遇到 Jari，他們互相聊天。',
    2: 'Hassan 在網路上看影片，看到一家公司的宣傳片。',
    3: 'Julio 參加荷蘭文課程，聽到一則廣播通知。',
    4: 'Amina 在社區活動中心，鄰居們在互相聊天。',
    5: 'Fara 在看新聞。',
    6: 'Hamza 在批發商工作，客戶在語音信箱留了訂單。',
    7: 'Melvin 在上英語課，同學 Enrico 和老師在對話。',
    8: 'Sonja 聽到朋友 Zinep 留的語音信箱訊息。',
    9: 'Paula 在上寫作課，聽老師的說明。',
    10: '小孩的學校要辦國王節活動，Mila 和 Carla 與老師討論。'
  };
  return map[id] || '';
}
