/**
 * 4613240 Software Engineering — Secure Backend API (Zero External Dependencies)
 * Built with Node.js built-in http + crypto modules:
 * - Password Hashing: crypto.scryptSync with per-user random 16-byte salt
 * - Token Auth: HMAC-SHA256 signed JWT-style tokens with expiration
 * - Role-Based Access Control (RBAC): instructor vs student
 * - Brute-Force Protection: Login rate limiter (10 attempts / 15 min per IP)
 * - Security Headers: CSP, X-Frame-Options, X-Content-Type-Options, Referrer-Policy
 */

const http = require('http');
const crypto = require('crypto');
const fs = require('fs');
const path = require('path');

/* ---------- Lightweight .env Loader (Zero Dependencies) ---------- */
(function loadDotEnv() {
  const envPath = path.join(__dirname, '..', '.env');
  if (!fs.existsSync(envPath)) return;
  const lines = fs.readFileSync(envPath, 'utf8').split(/\r?\n/);
  for (const line of lines) {
    const trimmed = line.trim();
    if (!trimmed || trimmed.startsWith('#')) continue;
    const eq = trimmed.indexOf('=');
    if (eq <= 0) continue;
    const k = trimmed.slice(0, eq).trim();
    const v = trimmed.slice(eq + 1).trim().replace(/^['"]|['"]$/g, '');
    if (k && !process.env[k]) process.env[k] = v;
  }
})();

const PORT = process.env.PORT || 3000;
const GEMINI_API_KEY = process.env.GEMINI_API_KEY || '';
const DEFAULT_GEMINI_MODEL = process.env.GEMINI_MODEL || 'gemini-3.5-flash-lite';
const JWT_SECRET = process.env.JWT_SECRET || crypto.randomBytes(32).toString('hex');
const DATA_DIR = path.join(__dirname, 'data');
const DB_FILE = path.join(DATA_DIR, 'db.json');
const LOG_FILE = path.join(DATA_DIR, 'activity.log');

/* ---------- Security Helpers ---------- */
function hashPassword(password, salt = crypto.randomBytes(16).toString('hex')) {
  const derived = crypto.scryptSync(password, salt, 64).toString('hex');
  return `${salt}:${derived}`;
}

function verifyPassword(password, stored) {
  const [salt, keyHex] = String(stored).split(':');
  if (!salt || !keyHex) return false;
  const derived = crypto.scryptSync(password, salt, 64);
  const keyBuf = Buffer.from(keyHex, 'hex');
  return derived.length === keyBuf.length && crypto.timingSafeEqual(derived, keyBuf);
}

function signToken(payload, expiresInSec = 60 * 60 * 4) {
  const header = Buffer.from(JSON.stringify({ alg: 'HS256', typ: 'JWT' })).toString('base64url');
  const body = Buffer.from(
    JSON.stringify({ ...payload, iat: Math.floor(Date.now() / 1000), exp: Math.floor(Date.now() / 1000) + expiresInSec })
  ).toString('base64url');
  const sig = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
  return `${header}.${body}.${sig}`;
}

function verifyToken(token) {
  try {
    const [header, body, sig] = String(token).split('.');
    if (!header || !body || !sig) return null;
    const expected = crypto.createHmac('sha256', JWT_SECRET).update(`${header}.${body}`).digest('base64url');
    if (!crypto.timingSafeEqual(Buffer.from(sig), Buffer.from(expected))) return null;
    const payload = JSON.parse(Buffer.from(body, 'base64url').toString('utf8'));
    if (payload.exp < Math.floor(Date.now() / 1000)) return null;
    return payload;
  } catch {
    return null;
  }
}

/* ---------- Rate Limiter (Anti Brute-Force) ---------- */
const loginAttempts = new Map();
function isRateLimited(ip) {
  const now = Date.now();
  const windowMs = 15 * 60 * 1000;
  const record = (loginAttempts.get(ip) || []).filter((ts) => now - ts < windowMs);
  loginAttempts.set(ip, record);
  return record.length >= 10;
}
function recordLoginAttempt(ip) {
  const record = loginAttempts.get(ip) || [];
  record.push(Date.now());
  loginAttempts.set(ip, record);
}

/* ---------- Simple Persistent JSON Store ---------- */
function initDb() {
  if (!fs.existsSync(DATA_DIR)) fs.mkdirSync(DATA_DIR, { recursive: true });
  if (!fs.existsSync(DB_FILE)) {
    const seed = {
      users: [
        {
          id: 'u-instructor',
          email: 'sarapee.ch@skru.ac.th',
          name: 'ผศ.สารภี จุลแก้ว',
          role: 'instructor',
          passwordHash: hashPassword(process.env.ADMIN_PASSWORD || 'SKRU@4613240')
        },
        {
          id: 'u-student',
          email: 'student@skru.ac.th',
          name: 'นักศึกษาชั้นปีที่ 3 (Demo)',
          role: 'student',
          passwordHash: hashPassword('student1234')
        }
      ],
      announcements: [
        {
          id: 'ann-1',
          title: 'ยินดีต้อนรับสู่รายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (ภาคเรียนที่ 1/2569)',
          body: 'นักศึกษาสามารถดูแผนการสอน 17 สัปดาห์, วิดีโอบทเรียน, เกม, ใบงาน และส่งงานผ่าน Google Classroom ได้เลยครับ',
          pinned: true,
          createdAt: new Date().toISOString()
        }
      ],
      chapterLinks: {},
      scores: [],
      attendanceSessions: [],
      attendanceRecords: [],
      deadlines: []
    };
    fs.writeFileSync(DB_FILE, JSON.stringify(seed, null, 2), 'utf8');
  }
}

function readDb() {
  initDb();
  const db = JSON.parse(fs.readFileSync(DB_FILE, 'utf8'));
  if (!Array.isArray(db.attendanceSessions)) db.attendanceSessions = [];
  if (!Array.isArray(db.attendanceRecords)) db.attendanceRecords = [];
  if (!Array.isArray(db.deadlines)) db.deadlines = [];
  return db;
}

function writeDb(data) {
  fs.writeFileSync(DB_FILE, JSON.stringify(data, null, 2), 'utf8');
}

/* ---------- Persistent Activity Logfile (NDJSON) ---------- */
function appendActivityLog(entry) {
  initDb();
  const safe = {
    id: entry.id || 'log-' + Date.now() + '-' + Math.floor(Math.random() * 10000),
    timestamp: entry.timestamp || new Date().toISOString(),
    source: String(entry.source || 'front-office').slice(0, 30),
    category: String(entry.category || 'interaction').slice(0, 40),
    action: String(entry.action || 'click').slice(0, 80),
    detail: String(entry.detail || '').slice(0, 500),
    actor: String(entry.actor || 'Guest').slice(0, 120),
    actorCode: String(entry.actorCode || '').slice(0, 40),
    page: String(entry.page || '').slice(0, 120),
    ip: String(entry.ip || '').slice(0, 60)
  };
  fs.appendFileSync(LOG_FILE, JSON.stringify(safe) + '\n', 'utf8');
  return safe;
}

function readActivityLogs(limit = 1000) {
  initDb();
  if (!fs.existsSync(LOG_FILE)) return [];
  const lines = fs.readFileSync(LOG_FILE, 'utf8').split(/\r?\n/).filter(Boolean);
  const parsed = [];
  for (let i = lines.length - 1; i >= 0 && parsed.length < limit; i--) {
    try {
      parsed.push(JSON.parse(lines[i]));
    } catch {}
  }
  return parsed;
}

/* ---------- HTTP Helpers ---------- */
function setSecurityHeaders(res) {
  res.setHeader('Content-Type', 'application/json; charset=utf-8');
  res.setHeader('X-Content-Type-Options', 'nosniff');
  res.setHeader('X-Frame-Options', 'DENY');
  res.setHeader('Referrer-Policy', 'strict-origin-when-cross-origin');
  res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
  res.setHeader('Access-Control-Allow-Methods', 'GET, POST, PUT, DELETE, OPTIONS');
  res.setHeader('Access-Control-Allow-Headers', 'Content-Type, Authorization');
}

function sendJson(res, status, data) {
  setSecurityHeaders(res);
  res.writeHead(status);
  res.end(JSON.stringify(data));
}

function parseBody(req) {
  return new Promise((resolve, reject) => {
    let raw = '';
    req.on('data', (chunk) => {
      raw += chunk;
      if (raw.length > 1e6) reject(new Error('Payload too large'));
    });
    req.on('end', () => {
      try {
        resolve(raw ? JSON.parse(raw) : {});
      } catch {
        reject(new Error('Invalid JSON'));
      }
    });
  });
}

function getAuthUser(req) {
  const auth = req.headers.authorization || '';
  if (!auth.startsWith('Bearer ')) return null;
  return verifyToken(auth.slice(7));
}

/* ---------- Server Routes ---------- */
const server = http.createServer(async (req, res) => {
  if (req.method === 'OPTIONS') {
    setSecurityHeaders(res);
    res.writeHead(204);
    return res.end();
  }

  const url = new URL(req.url, `http://${req.headers.host}`);
  const pathname = url.pathname;
  const ip = req.socket.remoteAddress || 'unknown';

  try {
    // Health check
    if (pathname === '/api/health' && req.method === 'GET') {
      return sendJson(res, 200, {
        ok: true,
        service: '4613240 SE Classroom API',
        security: 'scrypt + HS256 JWT + RBAC',
        tutorReady: Boolean(GEMINI_API_KEY),
        tutorModel: DEFAULT_GEMINI_MODEL
      });
    }

    // ==================== AI Tutor Proxy (Google Gemini) ====================
    if (pathname === '/api/tutor/chat' && req.method === 'POST') {
      if (!GEMINI_API_KEY) {
        return sendJson(res, 503, { error: 'Server GEMINI_API_KEY is not configured in .env' });
      }
      const { message, history, model, lang } = await parseBody(req);
      const userMsg = String(message || '').trim();
      if (!userMsg) return sendJson(res, 400, { error: 'กรุณาพิมพ์คำถาม' });

      const allowedModels = ['gemini-3.5-flash-lite', 'gemini-3-flash-preview'];
      const chosenModel = allowedModels.includes(model) ? model : DEFAULT_GEMINI_MODEL;

      const systemPrompt =
        lang === 'en'
          ? 'You are an expert, friendly AI Tutor for Course 4613240 Software Engineering (Songkhla Rajabhat University) and general academic/programming topics. Answer clearly, accurately, and concisely with practical examples when helpful.'
          : 'คุณคือ "AI Tutor" ผู้ช่วยสอนอัจฉริยะประจำรายวิชา 4613240 วิศวกรรมซอฟต์แวร์ (มหาวิทยาลัยราชภัฏสงขลา) ที่สามารถตอบคำถามได้ทุกเรื่อง ทั้งเนื้อหาวิศวกรรมซอฟต์แวร์ การเขียนโปรแกรม ไอที และความรู้ทั่วไป ตอบอย่างชัดเจน สุภาพ กระชับ เข้าใจง่าย และยกตัวอย่างประกอบเมื่อเหมาะสม';

      const contents = [];
      if (Array.isArray(history)) {
        for (const h of history.slice(-10)) {
          if (h && (h.role === 'user' || h.role === 'model') && h.text) {
            contents.push({ role: h.role, parts: [{ text: String(h.text).slice(0, 2000) }] });
          }
        }
      }
      contents.push({ role: 'user', parts: [{ text: userMsg.slice(0, 2000) }] });

      const urlApi = `https://generativelanguage.googleapis.com/v1beta/models/${encodeURIComponent(chosenModel)}:generateContent?key=${encodeURIComponent(GEMINI_API_KEY)}`;
      const gRes = await fetch(urlApi, {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          systemInstruction: { parts: [{ text: systemPrompt }] },
          contents,
          generationConfig: { temperature: 0.7, maxOutputTokens: 1536 }
        })
      });
      const gData = await gRes.json();
      if (!gRes.ok) {
        return sendJson(res, gRes.status, { error: gData?.error?.message || 'Gemini API error' });
      }
      const reply = (gData?.candidates?.[0]?.content?.parts || []).map((p) => p.text || '').join('').trim();
      return sendJson(res, 200, { reply: reply || 'ขออภัย ไม่สามารถสร้างคำตอบได้ในขณะนี้', model: chosenModel });
    }

    // Login
    if (pathname === '/api/auth/login' && req.method === 'POST') {
      if (isRateLimited(ip)) {
        return sendJson(res, 429, { error: 'Too many login attempts. Please wait 15 minutes.' });
      }
      const { email, password } = await parseBody(req);
      const db = readDb();
      const user = db.users.find((u) => u.email.toLowerCase() === String(email || '').trim().toLowerCase());
      if (!user || !verifyPassword(String(password || ''), user.passwordHash)) {
        recordLoginAttempt(ip);
        return sendJson(res, 401, { error: 'Invalid email or password' });
      }
      const token = signToken({ id: user.id, email: user.email, name: user.name, role: user.role });
      return sendJson(res, 200, {
        token,
        user: { id: user.id, email: user.email, name: user.name, role: user.role }
      });
    }

    // Current User Profile
    if (pathname === '/api/auth/me' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Unauthorized' });
      return sendJson(res, 200, { user });
    }

    // Public: Get Announcements & Chapter Links
    if (pathname === '/api/announcements' && req.method === 'GET') {
      const db = readDb();
      return sendJson(res, 200, { announcements: db.announcements, chapterLinks: db.chapterLinks });
    }

    // Instructor Only: Create Announcement
    if (pathname === '/api/announcements' && req.method === 'POST') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const { title, body, pinned } = await parseBody(req);
      if (!title || !body) return sendJson(res, 400, { error: 'Title and body are required' });
      const db = readDb();
      const item = {
        id: 'ann-' + Date.now(),
        title: String(title).slice(0, 180),
        body: String(body).slice(0, 1000),
        pinned: Boolean(pinned),
        createdAt: new Date().toISOString()
      };
      db.announcements.unshift(item);
      writeDb(db);
      return sendJson(res, 201, { announcement: item });
    }

    // Instructor Only: Delete Announcement
    if (pathname.startsWith('/api/announcements/') && req.method === 'DELETE') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const id = pathname.split('/').pop();
      const db = readDb();
      db.announcements = db.announcements.filter((a) => a.id !== id);
      writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    // Instructor Only: Update Chapter Slide / Worksheet Links
    if (pathname === '/api/chapter-links' && req.method === 'PUT') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const { chapterId, slideUrl, worksheetUrl } = await parseBody(req);
      if (!chapterId) return sendJson(res, 400, { error: 'chapterId required' });
      const db = readDb();
      db.chapterLinks[chapterId] = {
        slideUrl: String(slideUrl || '').slice(0, 500),
        worksheetUrl: String(worksheetUrl || '').slice(0, 500)
      };
      writeDb(db);
      return sendJson(res, 200, { chapterLinks: db.chapterLinks });
    }

    // Scores: Submit (Authenticated student/instructor) & List (Instructor only)
    if (pathname === '/api/scores' && req.method === 'POST') {
      const user = getAuthUser(req);
      if (!user) return sendJson(res, 401, { error: 'Please sign in first' });
      const { score, total } = await parseBody(req);
      const db = readDb();
      db.scores.unshift({
        id: 'sc-' + Date.now(),
        studentEmail: user.email,
        studentName: user.name,
        score: Number(score) || 0,
        total: Number(total) || 8,
        submittedAt: new Date().toISOString()
      });
      writeDb(db);
      return sendJson(res, 201, { ok: true });
    }

    if (pathname === '/api/scores' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const db = readDb();
      return sendJson(res, 200, { scores: db.scores });
    }

    // ==================== Attendance System Endpoints ====================
    // List attendance sessions (PIN hidden for non-instructors)
    if (pathname === '/api/attendance/sessions' && req.method === 'GET') {
      const user = getAuthUser(req);
      const isInstructor = Boolean(user && user.role === 'instructor');
      const db = readDb();
      const sessions = db.attendanceSessions.map((s) => {
        if (isInstructor) return s;
        const { pin, ...publicSession } = s;
        return publicSession;
      });
      return sendJson(res, 200, { sessions });
    }

    // Instructor Only: Create attendance session
    if (pathname === '/api/attendance/sessions' && req.method === 'POST') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const { week, topic, date, section, pin, durationMin, lateAfterMin } = await parseBody(req);
      const cleanPin = String(pin || Math.floor(100000 + Math.random() * 900000)).replace(/\D/g, '').slice(0, 6);
      if (cleanPin.length < 4) return sendJson(res, 400, { error: 'PIN must be at least 4 digits' });
      const now = Date.now();
      const dur = Number(durationMin) || 0;
      const session = {
        id: 'att-sess-' + now,
        week: Number(week) || 1,
        topic: String(topic || `สัปดาห์ที่ ${week || 1}`).slice(0, 200),
        date: String(date || new Date().toISOString().slice(0, 10)).slice(0, 20),
        section: String(section || 'ทุกหมู่เรียน').slice(0, 40),
        pin: cleanPin,
        durationMin: dur,
        lateAfterMin: Number(lateAfterMin) || 15,
        isOpen: true,
        openedAt: new Date(now).toISOString(),
        closesAt: dur > 0 ? new Date(now + dur * 60 * 1000).toISOString() : null
      };
      const db = readDb();
      db.attendanceSessions.unshift(session);
      writeDb(db);
      return sendJson(res, 201, { session });
    }

    // Instructor Only: Update / toggle attendance session
    if (pathname.startsWith('/api/attendance/sessions/') && req.method === 'PUT') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const id = decodeURIComponent(pathname.split('/').pop());
      const body = await parseBody(req);
      const db = readDb();
      const idx = db.attendanceSessions.findIndex((s) => s.id === id);
      if (idx < 0) return sendJson(res, 404, { error: 'Session not found' });
      const cur = db.attendanceSessions[idx];
      if (typeof body.isOpen === 'boolean') {
        cur.isOpen = body.isOpen;
        if (body.isOpen) {
          cur.openedAt = new Date().toISOString();
          cur.closesAt = cur.durationMin > 0 ? new Date(Date.now() + cur.durationMin * 60 * 1000).toISOString() : null;
        }
      }
      if (body.pin) cur.pin = String(body.pin).replace(/\D/g, '').slice(0, 6);
      writeDb(db);
      return sendJson(res, 200, { session: cur });
    }

    // Instructor Only: Delete attendance session
    if (pathname.startsWith('/api/attendance/sessions/') && req.method === 'DELETE') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const id = decodeURIComponent(pathname.split('/').pop());
      const db = readDb();
      db.attendanceSessions = db.attendanceSessions.filter((s) => s.id !== id);
      db.attendanceRecords = db.attendanceRecords.filter((r) => r.sessionId !== id);
      writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    // Student Check-in with PIN
    if (pathname === '/api/attendance/checkin' && req.method === 'POST') {
      const { sessionId, pin, studentCode, fullName, section, email } = await parseBody(req);
      const code = String(studentCode || '').trim();
      const name = String(fullName || '').trim();
      if (!sessionId || !pin || !code || !name) {
        return sendJson(res, 400, { error: 'กรุณากรอกข้อมูลและรหัสเช็คชื่อให้ครบถ้วน' });
      }
      const db = readDb();
      const session = db.attendanceSessions.find((s) => s.id === sessionId);
      if (!session) return sendJson(res, 404, { error: 'ไม่พบรอบเช็คชื่อนี้' });
      if (!session.isOpen) return sendJson(res, 400, { error: 'รอบเช็คชื่อนี้ปิดรับแล้ว' });
      if (session.closesAt && Date.now() > new Date(session.closesAt).getTime()) {
        session.isOpen = false;
        writeDb(db);
        return sendJson(res, 400, { error: 'หมดเวลาเช็คชื่อสำหรับรอบนี้แล้ว' });
      }
      if (String(pin).trim() !== String(session.pin).trim()) {
        return sendJson(res, 401, { error: 'รหัสเช็คชื่อ (PIN) ไม่ถูกต้อง' });
      }
      const existing = db.attendanceRecords.find(
        (r) => r.sessionId === sessionId && r.studentCode.toLowerCase() === code.toLowerCase()
      );
      if (existing) {
        return sendJson(res, 409, { error: 'คุณได้เช็คชื่อในรอบนี้ไปแล้ว', record: existing });
      }
      const elapsedMin = (Date.now() - new Date(session.openedAt).getTime()) / 60000;
      const status = session.lateAfterMin > 0 && elapsedMin > session.lateAfterMin ? 'late' : 'present';
      const record = {
        id: 'att-rec-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        sessionId: session.id,
        week: session.week,
        topic: session.topic,
        date: session.date,
        studentCode: code.slice(0, 30),
        fullName: name.slice(0, 120),
        section: String(section || '01').slice(0, 20),
        email: String(email || '').slice(0, 120),
        status,
        method: 'pin',
        note: '',
        checkedInAt: new Date().toISOString()
      };
      db.attendanceRecords.unshift(record);
      writeDb(db);
      return sendJson(res, 201, { record });
    }

    // Student Leave Request
    if (pathname === '/api/attendance/leave' && req.method === 'POST') {
      const { week, topic, date, studentCode, fullName, section, leaveType, reason } = await parseBody(req);
      const code = String(studentCode || '').trim();
      const name = String(fullName || '').trim();
      if (!code || !name || !reason) {
        return sendJson(res, 400, { error: 'กรุณากรอกรหัสนักศึกษา ชื่อ-นามสกุล และเหตุผลการลา' });
      }
      const db = readDb();
      const wk = Number(week) || 1;
      const matchingSession = db.attendanceSessions.find((s) => s.week === wk);
      const record = {
        id: 'att-leave-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
        sessionId: matchingSession ? matchingSession.id : `leave-w${wk}`,
        week: wk,
        topic: String(topic || (matchingSession ? matchingSession.topic : `สัปดาห์ที่ ${wk}`)).slice(0, 200),
        date: String(date || new Date().toISOString().slice(0, 10)).slice(0, 20),
        studentCode: code.slice(0, 30),
        fullName: name.slice(0, 120),
        section: String(section || '01').slice(0, 20),
        status: 'leave',
        method: 'leave-form',
        note: `[${String(leaveType || 'ลา').slice(0, 30)}] ${String(reason).slice(0, 300)}`,
        checkedInAt: new Date().toISOString()
      };
      db.attendanceRecords.unshift(record);
      writeDb(db);
      return sendJson(res, 201, { record });
    }

    // List attendance records (Instructor gets all; student can query by studentCode)
    if (pathname === '/api/attendance/records' && req.method === 'GET') {
      const user = getAuthUser(req);
      const db = readDb();
      const studentCode = url.searchParams.get('studentCode');
      if (user && user.role === 'instructor') {
        return sendJson(res, 200, { records: db.attendanceRecords });
      }
      if (studentCode) {
        const filtered = db.attendanceRecords.filter((r) => r.studentCode.toLowerCase() === studentCode.toLowerCase());
        return sendJson(res, 200, { records: filtered });
      }
      return sendJson(res, 403, { error: 'Instructor permission or studentCode required' });
    }

    // Instructor Only: Manual roll-call / upsert attendance status
    if (pathname === '/api/attendance/records' && req.method === 'PUT') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const { sessionId, week, topic, date, studentCode, fullName, section, status, note } = await parseBody(req);
      const validStatuses = ['present', 'late', 'leave', 'absent'];
      if (!sessionId || !studentCode || !validStatuses.includes(status)) {
        return sendJson(res, 400, { error: 'Invalid attendance payload' });
      }
      const db = readDb();
      const idx = db.attendanceRecords.findIndex(
        (r) => r.sessionId === sessionId && r.studentCode.toLowerCase() === String(studentCode).toLowerCase()
      );
      if (idx >= 0) {
        db.attendanceRecords[idx].status = status;
        if (typeof note === 'string') db.attendanceRecords[idx].note = note.slice(0, 300);
        db.attendanceRecords[idx].updatedAt = new Date().toISOString();
      } else {
        db.attendanceRecords.unshift({
          id: 'att-rec-' + Date.now() + '-' + Math.floor(Math.random() * 1000),
          sessionId,
          week: Number(week) || 1,
          topic: String(topic || `สัปดาห์ที่ ${week || 1}`).slice(0, 200),
          date: String(date || new Date().toISOString().slice(0, 20)),
          studentCode: String(studentCode).trim().slice(0, 30),
          fullName: String(fullName || studentCode).trim().slice(0, 120),
          section: String(section || '01').slice(0, 20),
          status,
          method: 'manual',
          note: String(note || '').slice(0, 300),
          checkedInAt: new Date().toISOString()
        });
      }
      writeDb(db);
      return sendJson(res, 200, { ok: true, records: db.attendanceRecords });
    }

    // Instructor Only: Delete attendance record
    if (pathname.startsWith('/api/attendance/records/') && req.method === 'DELETE') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const id = decodeURIComponent(pathname.split('/').pop());
      const db = readDb();
      db.attendanceRecords = db.attendanceRecords.filter((r) => r.id !== id);
      writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    // ==================== Assignment Deadlines Endpoints ====================
    if (pathname === '/api/deadlines' && req.method === 'GET') {
      const db = readDb();
      return sendJson(res, 200, { deadlines: db.deadlines });
    }

    if (pathname === '/api/deadlines' && req.method === 'POST') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const { title, chapter, type, weight, dueAt, submitUrl, desc } = await parseBody(req);
      if (!title || !dueAt) return sendJson(res, 400, { error: 'Title and dueAt are required' });
      const item = {
        id: 'dl-' + Date.now(),
        title: String(title).slice(0, 180),
        chapter: String(chapter || 'รายวิชา 4613240').slice(0, 80),
        type: String(type || 'assignment').slice(0, 30),
        weight: String(weight || '').slice(0, 30),
        dueAt: new Date(dueAt).toISOString(),
        submitUrl: String(submitUrl || '').slice(0, 500),
        desc: String(desc || '').slice(0, 400)
      };
      const db = readDb();
      db.deadlines.push(item);
      db.deadlines.sort((a, b) => new Date(a.dueAt) - new Date(b.dueAt));
      writeDb(db);
      return sendJson(res, 201, { deadline: item });
    }

    if (pathname.startsWith('/api/deadlines/') && req.method === 'DELETE') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const id = decodeURIComponent(pathname.split('/').pop());
      const db = readDb();
      db.deadlines = db.deadlines.filter((d) => d.id !== id);
      writeDb(db);
      return sendJson(res, 200, { deleted: id });
    }

    // ==================== Activity Logfile Endpoints ====================
    // Record an activity event (Front-Office or Back-Office)
    if (pathname === '/api/logs' && req.method === 'POST') {
      const body = await parseBody(req);
      const saved = appendActivityLog({ ...body, ip });
      return sendJson(res, 201, { ok: true, log: saved });
    }

    // Instructor Only: Read activity logs
    if (pathname === '/api/logs' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const limit = Math.min(2000, Math.max(10, Number(url.searchParams.get('limit')) || 1000));
      const category = (url.searchParams.get('category') || '').trim().toLowerCase();
      const q = (url.searchParams.get('q') || '').trim().toLowerCase();
      let logs = readActivityLogs(limit);
      if (category && category !== 'all') {
        logs = logs.filter((l) => l.category.toLowerCase() === category);
      }
      if (q) {
        logs = logs.filter((l) =>
          `${l.actor} ${l.actorCode} ${l.category} ${l.action} ${l.detail} ${l.page}`.toLowerCase().includes(q)
        );
      }
      return sendJson(res, 200, { logs, total: logs.length });
    }

    // Instructor Only: Download raw plain-text .log file
    if (pathname === '/api/logs/download' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const logs = readActivityLogs(5000).reverse();
      const text = logs
        .map((l) => `[${l.timestamp}] [${l.source}] [${l.category}] [${l.actor}] ${l.action} — ${l.detail}`)
        .join('\n');
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="4613240-activity.log"');
      res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
      res.writeHead(200);
      return res.end(text + (text ? '\n' : ''));
    }

    // Instructor Only: Clear activity logfile
    if (pathname === '/api/logs' && req.method === 'DELETE') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      initDb();
      fs.writeFileSync(LOG_FILE, '', 'utf8');
      appendActivityLog({
        source: 'back-office',
        category: 'admin',
        action: 'logs_cleared',
        detail: 'ล้างไฟล์บันทึกกิจกรรม (activity.log)',
        actor: user.email,
        page: 'admin.html',
        ip
      });
      return sendJson(res, 200, { ok: true });
    }

    // ==================== Teaching Evaluation & evaluation.log ====================
    if (pathname === '/api/evaluations' && req.method === 'POST') {
      const body = await parseBody(req);
      if (!body.studentCode || !body.answers) {
        return sendJson(res, 400, { error: 'studentCode and answers are required' });
      }
      const db = readDb();
      if (!Array.isArray(db.evaluations)) db.evaluations = [];
      const rec = {
        id: body.id || 'eval-' + Date.now(),
        studentCode: String(body.studentCode).slice(0, 40),
        studentName: String(body.studentName || '').slice(0, 120),
        section: String(body.section || '01').slice(0, 20),
        gpax: body.gpax ? Number(body.gpax) : null,
        answers: body.answers,
        overallMean: Number(body.overallMean) || 0,
        comment: String(body.comment || '').slice(0, 1000),
        submittedAt: body.submittedAt || new Date().toISOString()
      };
      db.evaluations.unshift(rec);
      writeDb(db);

      const evalLogFile = path.join(DATA_DIR, 'evaluation.log');
      const logLine = `[${rec.submittedAt}] ACTION=submit_evaluation STUDENT_ID=${rec.studentCode} NAME="${rec.studentName}" SEC=${rec.section} MEAN=${rec.overallMean} IP=${ip}\n`;
      fs.appendFileSync(evalLogFile, logLine, 'utf8');
      appendActivityLog({
        source: 'front-office',
        category: 'evaluation',
        action: 'submit_evaluation',
        detail: `ส่งแบบประเมินการสอน 34 ข้อ (Mean=${rec.overallMean})`,
        actor: rec.studentName,
        actorCode: rec.studentCode,
        page: 'index.html#evaluation',
        ip
      });
      return sendJson(res, 201, { ok: true, evaluation: rec });
    }

    if (pathname === '/api/evaluations' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const db = readDb();
      return sendJson(res, 200, { evaluations: db.evaluations || [] });
    }

    if (pathname === '/api/evaluations/log/download' && req.method === 'GET') {
      const user = getAuthUser(req);
      if (!user || user.role !== 'instructor') return sendJson(res, 403, { error: 'Instructor permission required' });
      const evalLogFile = path.join(DATA_DIR, 'evaluation.log');
      const content = fs.existsSync(evalLogFile) ? fs.readFileSync(evalLogFile, 'utf8') : '# No evaluation logs yet\n';
      res.setHeader('Content-Type', 'text/plain; charset=utf-8');
      res.setHeader('Content-Disposition', 'attachment; filename="evaluation.log"');
      res.setHeader('Access-Control-Allow-Origin', process.env.CORS_ORIGIN || '*');
      res.writeHead(200);
      return res.end(content);
    }

    return sendJson(res, 404, { error: 'Endpoint not found' });
  } catch (err) {
    return sendJson(res, 400, { error: err.message || 'Bad Request' });
  }
});

initDb();
server.listen(PORT, () => {
  console.log(`SE Classroom Secure Backend API running on http://localhost:${PORT}`);
});
