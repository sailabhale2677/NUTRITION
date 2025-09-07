// server.js
require('dotenv').config();
const express = require('express');
const helmet = require('helmet');
const cors = require('cors');
const cookieParser = require('cookie-parser');
const { body, validationResult } = require('express-validator');
const bcrypt = require('bcryptjs');
const jwt = require('jsonwebtoken');
const { db, init } = require('./db');
const path = require('path');

const PORT = process.env.PORT || 4000;
const JWT_SECRET = process.env.JWT_SECRET || 'dev_secret';
const JWT_EXPIRES = process.env.JWT_EXPIRES || '7d';
const CORS_ORIGIN = process.env.CORS_ORIGIN || '*';

init();

const app = express();
app.use(helmet());
app.use(express.json());
app.use(cookieParser());

app.use(cors({
  origin: CORS_ORIGIN,
  credentials: true
}));

// --- Knowledge base (mirrors frontend) ---
const KNOWLEDGE = [
  { key: 'hair', label: 'Hair fall', vitamins: ['Biotin (B7)','Protein','Iron','Zinc','Omega-3'], foods: ['Eggs','Almonds & walnuts','Spinach','Sweet potato','Curd/Greek yogurt','Flaxseed','Fish'] },
  { key: 'weak', label: 'Weakness / fatigue', vitamins: ['Iron','Vitamin B12','Folate (B9)','Vitamin C'], foods: ['Leafy greens','Beetroot','Lentils & beans','Lean meats/fish','Citrus fruits','Jaggery (in moderation)'] },
  { key: 'eye', label: 'Eye problem', vitamins: ['Vitamin A','Lutein & Zeaxanthin','Omega-3'], foods: ['Carrot','Pumpkin','Sweet potato','Spinach','Corn','Egg yolk','Fatty fish'] },
  { key: 'skin', label: 'Skin health', vitamins: ['Vitamin C','Vitamin E','Collagen (protein)','Zinc'], foods: ['Citrus fruits','Guava','Bell pepper','Tomato','Sunflower seeds','Almonds','Paneer/Tofu'] },
  { key: 'bone', label: 'Bone & joint pain', vitamins: ['Calcium','Vitamin D','Magnesium','Vitamin K2'], foods: ['Milk/Curd','Paneer/Tofu','Sesame & ragi (finger millet)','Leafy greens','Sunlight exposure','Eggs','Fish'] },
  { key: 'immune', label: 'Low immunity / colds', vitamins: ['Vitamin C','Vitamin D','Zinc','Protein'], foods: ['Amla','Citrus','Garlic','Ginger','Turmeric milk','Yogurt','Legumes'] },
  { key: 'anemia', label: 'Anemia / pale skin', vitamins: ['Iron','Vitamin B12','Folate (B9)'], foods: ['Leafy greens','Liver/Lean meat or fortified foods','Eggs','Legumes','Dates & raisins','Citrus with meals'] },
  { key: 'weight loss', label: 'Unintentional weight loss', vitamins: ['Calories & Protein focus','B-vitamins'], foods: ['Nut butters','Banana & milk smoothies','Paneer/Tofu','Eggs','Rice + dal/khichdi','Trail mix'] },
  { key: 'weight gain', label: 'Healthy weight gain', vitamins: ['Protein','Complex carbs','Healthy fats'], foods: ['Oats + milk','Peanut chikki','Curd with fruit','Paneer bhurji','Ghee in moderation','Millets'] },
  { key: 'stress', label: 'Stress management', vitamins: ['Magnesium','Vitamin B6','Omega-3'], foods: ['Dark chocolate','Nuts & seeds','Fatty fish','Leafy greens','Avocado'] },
  { key: 'guptrog', label: 'GUPTROG', vitamins: ['Vitamin D','Omega-3','B vitamins'], foods: ['Fatty fish','Eggs','Mushrooms','Leafy greens','Nuts & seeds'] }
];

// --- Utility: find suggestion ---
function findSuggestion(text) {
  if(!text) return null;
  const q = text.toLowerCase();
  let top = KNOWLEDGE.find(k => q.includes(k.key));
  if(!top) top = KNOWLEDGE.find(k => q.includes(k.label.split(' ')[0].toLowerCase()));
  return top || null;
}

// --- Auth helpers ---
function signToken(payload) {
  return jwt.sign(payload, JWT_SECRET, { expiresIn: JWT_EXPIRES });
}
function verifyToken(token) {
  try {
    return jwt.verify(token, JWT_SECRET);
  } catch (e) { return null; }
}

// --- Seed demo user if not exists ---
function seedDemoUser() {
  const email = 'demo@nutrition.app';
  db.get('SELECT * FROM users WHERE email = ?', [email], (err, row) => {
    if(err) return console.error(err);
    if(!row){
      const pass = 'nutrition';
      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(pass, salt);
      db.run('INSERT INTO users (name,email,pass_hash) VALUES (?,?,?)', ['Demo User', email, hash]);
      console.log('Demo user seeded:', email);
    }
  });
}
seedDemoUser();

// --- Routes ---

// Register
app.post('/api/register',
  body('name').isLength({min:1}).trim(),
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({min:6}),
  (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { name, email, password } = req.body;
    db.get('SELECT id FROM users WHERE email = ?', [email], (err, row) => {
      if(err) return res.status(500).json({ error: 'DB error' });
      if(row) return res.status(409).json({ error: 'Email already registered' });

      const salt = bcrypt.genSaltSync(10);
      const hash = bcrypt.hashSync(password, salt);
      db.run('INSERT INTO users (name,email,pass_hash) VALUES (?,?,?)', [name, email, hash], function(err2){
        if(err2) return res.status(500).json({ error: 'Insert failed' });
        const id = this.lastID;
        const token = signToken({ id, email, name });
        res.cookie('nt_token', token, { httpOnly: true, sameSite: 'lax', maxAge: 1000*60*60*24*7 }); // 7 days
        return res.json({ id, email, name, token });
      });
    });
  }
);

// Login
app.post('/api/login',
  body('email').isEmail().normalizeEmail(),
  body('password').isLength({min:1}),
  (req, res) => {
    const errors = validationResult(req);
    if(!errors.isEmpty()) return res.status(400).json({ errors: errors.array() });

    const { email, password } = req.body;
    db.get('SELECT id,name,email,pass_hash FROM users WHERE email = ?', [email], (err, user) => {
      if(err) return res.status(500).json({ error: 'DB error' });
      if(!user) return res.status(401).json({ error: 'Invalid credentials' });

      const ok = bcrypt.compareSync(password, user.pass_hash);
      if(!ok) return res.status(401).json({ error: 'Invalid credentials' });

      const token = signToken({ id: user.id, email: user.email, name: user.name });
      res.cookie('nt_token', token, { httpOnly: true, sameSite: 'lax', maxAge: 1000*60*60*24*7 });
      res.json({ id: user.id, name: user.name, email: user.email, token });
    });
  }
);

// Logout (clear cookie)
app.post('/api/logout', (req, res) => {
  res.clearCookie('nt_token');
  res.json({ ok: true });
});

// Get current user (from cookie or Authorization header)
app.get('/api/me', (req, res) => {
  const token = req.cookies.nt_token || (req.headers.authorization && req.headers.authorization.split(' ')[1]);
  if(!token) return res.status(401).json({ error: 'Not authenticated' });
  const payload = verifyToken(token);
  if(!payload) return res.status(401).json({ error: 'Invalid token' });
  // You may fetch fresh user from DB if necessary
  res.json({ id: payload.id, name: payload.name, email: payload.email });
});

// Suggestion endpoint (POST for free text)
app.post('/api/suggest', (req, res) => {
  const { query } = req.body;
  const suggestion = findSuggestion(query || '');
  if(!suggestion) return res.json({ found: false, message: 'No direct match' });
  return res.json({ found: true, suggestion });
});

// simple health
app.get('/api/health', (req, res) => res.json({ ok: true }));

// Serve static front-end (optional) - if you want to host the static HTML from this server
app.use('/', express.static(path.join(__dirname, 'public')));

// Start
app.listen(PORT, () => {
  console.log(`Server listening on port ${PORT}`);
});
