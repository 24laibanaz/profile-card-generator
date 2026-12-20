const express = require('express');
const cors = require('cors');
const path = require('path');
const app = express();
app.use(cors());
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));
let profiles = [];
function clean(s){ return String(s||'').trim().slice(0,500); }
function initials(name){ return name.trim().split(/\s+/).map(w=>w[0]).join('').toUpperCase().slice(0,2) || 'U'; }
app.get('/api/profiles', (req,res)=> res.json(profiles));
app.post('/api/profiles', (req,res)=>{
  const name = clean(req.body.name);
  const bio = clean(req.body.bio);
  const skillsRaw = clean(req.body.skills);
  const github = clean(req.body.github);
  const linkedin = clean(req.body.linkedin);
  const twitter = clean(req.body.twitter);
  if(!name || !bio) return res.status(400).json({error:'Name and Bio required'});
  const skills = skillsRaw.split(',').map(s=>s.trim()).filter(Boolean);
  const profile = { id: Date.now(), name, bio, skills, github, linkedin, twitter, avatar: initials(name), createdAt: new Date().toISOString() };
  profiles.unshift(profile);
  res.status(201).json(profile);
});
app.get('/', (req,res)=> res.sendFile(path.join(__dirname,'public','index.html')));
module.exports = app;
if(require.main===module) app.listen(process.env.PORT||3000, ()=> console.log('Running'));
