import React, { useState, useEffect } from "react";
import {
  ArrowUpRight, Check, ChevronRight, Circle, Crown, Gem, Goal, Grid2X2,
  Heart, ImagePlus, LayoutDashboard, ListTodo, LockKeyhole, Moon, Plus,
  Quote, Sparkles, Target, Trash2, Trophy, WandSparkles, X, Zap
} from 'lucide-react';

const starterGoals = [
  { id: 1, title: 'Land the opportunity', category: 'CAREER', scene: 'Walking into my first day feeling prepared, proud and completely in my element.', tag: 'THE CAREER ERA', done: false, image: 'career' },
  { id: 2, title: 'Build something iconic', category: 'SKILLS', scene: 'Shipping a polished full-stack project and adding it to my portfolio.', tag: 'BUILDER MODE', done: false, image: 'code' },
  { id: 3, title: 'Own my money', category: 'MONEY', scene: 'Checking my savings and knowing I earned every bit of my independence.', tag: 'MONEY MOVES', done: false, image: 'money' },
  { id: 4, title: 'See somewhere new', category: 'EXPERIENCES', scene: 'Taking photos somewhere beautiful and collecting a memory I will keep forever.', tag: 'OUT OF OFFICE', done: false, image: 'travel' },
  { id: 5, title: 'Choose my peace', category: 'WELLBEING', scene: 'A slow morning, a clear mind, and a routine that makes me feel good.', tag: 'SOFT LIFE', done: false, image: 'wellness' },
  { id: 6, title: 'Show up for myself', category: 'GROWTH', scene: 'Looking back at the year and realizing how much stronger and more confident I became.', tag: 'BECOMING HER', done: false, image: 'growth' }
];

const visual = {
  career: 'photo-career', code: 'photo-code', money: 'photo-money',
  travel: 'photo-travel', wellness: 'photo-wellness', growth: 'photo-growth'
};

const quotes = [
  'Be so consistent they call it luck.',
  'The plot is getting better. Keep going.',
  'You are allowed to be a beginner and still be ambitious.',
  'Less announcing. More becoming.',
  'Make the vision familiar through action.'
];

function read(key, fallback) {
  try { const value = localStorage.getItem(key); return value ? JSON.parse(value) : fallback; }
  catch { return fallback; }
}

function App() {
  const [goals, setGoals] = useState(() => read('dtd-goals', starterGoals));
  const [activeTab, setActiveTab] = useState('overview');
  const [letter, setLetter] = useState(() => read('dtd-letter', 'Dear future me,\\n\\nI hope you are proud of how far we have come. Keep choosing courage, keep learning, and never make yourself smaller to fit someone else’s expectations.\\n\\nWith love,\\nPast me.'));
  const [journal, setJournal] = useState(() => read('dtd-journal', ''));
  const [showAdd, setShowAdd] = useState(false);
  const [selected, setSelected] = useState(null);
  const [newTitle, setNewTitle] = useState('');
  const [newCategory, setNewCategory] = useState('PERSONAL');
  const [newScene, setNewScene] = useState('');
  const [quoteIndex, setQuoteIndex] = useState(0);
  const [toast, setToast] = useState('');

  useEffect(() => localStorage.setItem('dtd-goals', JSON.stringify(goals)), [goals]);
  useEffect(() => localStorage.setItem('dtd-letter', JSON.stringify(letter)), [letter]);
  useEffect(() => localStorage.setItem('dtd-journal', JSON.stringify(journal)), [journal]);

  const completed = goals.filter(g => g.done).length;
  const progress = goals.length ? Math.round(completed / goals.length * 100) : 0;
  const selectedGoal = goals.find(g => g.id === selected);

  function notify(message) {
    setToast(message);
    window.setTimeout(() => setToast(''), 2400);
  }
  function toggleGoal(id) {
    setGoals(current => current.map(g => g.id === id ? { ...g, done: !g.done } : g));
    const goal = goals.find(g => g.id === id);
    notify(goal?.done ? 'Back on the board. Keep going.' : 'MISSION UNLOCKED ✦');
  }
  function addGoal(e) {
    e.preventDefault();
    if (!newTitle.trim()) return;
    setGoals(current => [...current, {
      id: Date.now(), title: newTitle.trim(), category: newCategory.toUpperCase(),
      scene: newScene.trim() || 'Picture the moment you make this happen.',
      tag: 'YOUR NEXT ERA', done: false, image: 'growth'
    }]);
    setNewTitle(''); setNewScene(''); setShowAdd(false); notify('New dream added to the universe.');
  }
  function deleteGoal(id) {
    setGoals(current => current.filter(g => g.id !== id));
    setSelected(null); notify('Dream removed from your board.');
  }

  const nav = [
    { id: 'overview', label: 'Overview', icon: LayoutDashboard },
    { id: 'missions', label: 'Dream board', icon: Grid2X2 },
    { id: 'journal', label: 'Brain dump', icon: ListTodo },
    { id: 'letter', label: 'Future letter', icon: Heart }
  ];

  return (
    <div className="app-shell">
      <aside className="sidebar">
        <a className="brand" href="#" onClick={() => setActiveTab('overview')}>
          <span className="brand-mark"><Gem size={18}/></span>
          <span>DELULU <b>TO DONE</b><small>THE 2027 PROJECT</small></span>
        </a>
        <div className="side-label">YOUR SPACE</div>
        <nav className="side-nav">
          {nav.map(item => {
            const Icon = item.icon;
            return <button key={item.id} className={activeTab === item.id ? 'nav-item active' : 'nav-item'} onClick={() => setActiveTab(item.id)}>
              <Icon size={17}/><span>{item.label}</span>{activeTab === item.id && <span className="nav-dot"/>}
            </button>;
          })}
        </nav>
        <div className="sidebar-bottom">
          <div className="mini-progress">
            <div className="mini-progress-top"><span>YOUR MOMENTUM</span><b>{progress}%</b></div>
            <div className="progress-track"><i style={{ width: `${progress}%` }}/></div>
            <p>{completed} of {goals.length} missions complete</p>
          </div>
          <div className="profile-chip"><div className="avatar">Y</div><div><b>THE MAIN CHARACTER</b><small>2027 · IN PROGRESS</small></div><Sparkles size={15}/></div>
        </div>
      </aside>

      <main className="main-content">
        <header className="topbar">
          <div className="breadcrumb">YOUR UNIVERSE <ChevronRight size={13}/> <span>{nav.find(n => n.id === activeTab)?.label.toUpperCase()}</span></div>
          <div className="top-actions"><span className="live-dot"/> <span className="top-status">DREAMS LOADING</span><button className="icon-btn" title="Change inspiration" onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}><WandSparkles size={17}/></button></div>
        </header>

        {activeTab === 'overview' && <section className="page">
          <div className="hero">
            <div className="hero-copy">
              <div className="eyebrow"><span className="eyebrow-line"/> YOUR 2027 ERA STARTS HERE</div>
              <h1>Less delulu.<br/><em>More done.</em></h1>
              <p className="hero-desc">A little vision. A lot of action. This is your space to romanticize the goals, do the work, and become the plot twist.</p>
              <div className="hero-buttons"><button className="button-primary" onClick={() => setActiveTab('missions')}>Explore my dreams <ArrowUpRight size={16}/></button><button className="button-quiet" onClick={() => setActiveTab('letter')}>Read future letter</button></div>
            </div>
            <div className="hero-art">
              <div className="orbit orbit-one"/><div className="orbit orbit-two"/>
              <div className="chrome-sphere"><div className="sphere-shine"/></div>
              <div className="art-caption"><span>FIG. 01</span><b>THE BECOMING</b><small>2027 / PERSONAL EDITION</small></div>
              <div className="floating-stamp">MAKE<br/>IT<br/><i>REAL.</i></div>
            </div>
          </div>

          <div className="section-heading"><div><div className="eyebrow">THE BIG PICTURE</div><h2>Your year, in motion.</h2></div><span className="section-note">01 — 04 / OVERVIEW</span></div>
          <div className="stats-grid">
            <div className="stat-card"><span className="stat-icon"><Target size={17}/></span><small>ACTIVE DREAMS</small><strong>{goals.length.toString().padStart(2, '0')}</strong><span className="stat-foot">Things worth showing up for</span></div>
            <div className="stat-card"><span className="stat-icon"><Trophy size={17}/></span><small>MISSIONS COMPLETE</small><strong>{completed.toString().padStart(2, '0')}</strong><span className="stat-foot">Every win counts. Every one.</span></div>
            <div className="stat-card"><span className="stat-icon"><Zap size={17}/></span><small>PROGRESS SO FAR</small><strong>{progress}<i>%</i></strong><span className="stat-foot">Your pace. Your timeline.</span></div>
          </div>

          <div className="dashboard-grid">
            <div className="dream-panel">
              <div className="panel-heading"><div><div className="eyebrow">THE VISION BOARD</div><h3>Dreams in the making<span>.</span></h3></div><button className="text-link" onClick={() => setActiveTab('missions')}>View all <ArrowUpRight size={14}/></button></div>
              <div className="preview-grid">{goals.slice(0, 4).map(goal => <DreamCard key={goal.id} goal={goal} onOpen={() => setSelected(goal.id)} onToggle={() => toggleGoal(goal.id)}/>)}</div>
            </div>
            <div className="quote-panel">
              <div className="quote-top"><Quote size={20}/><span>NOTE TO SELF / 00{quoteIndex + 1}</span></div>
              <div className="quote-text">“{quotes[quoteIndex]}”</div>
              <div className="quote-bottom"><span>YOUR DAILY REMINDER</span><button onClick={() => setQuoteIndex((quoteIndex + 1) % quotes.length)}>NEXT THOUGHT <ArrowUpRight size={13}/></button></div>
              <div className="quote-watermark">D</div>
            </div>
          </div>
          <footer className="footer"><span>DELULU TO DONE™</span><span>DESIGNED FOR THE LIFE YOU'RE BUILDING.</span><span>2027 ©</span></footer>
        </section>}

        {activeTab === 'missions' && <section className="page">
          <div className="page-title-row"><div><div className="eyebrow">YOUR DREAMS, YOUR RULES</div><h1 className="inner-title">The <em>vision</em> board.</h1><p className="subtext">Big dreams look good on you. Give each one a plan, then make it happen.</p></div><button className="button-primary" onClick={() => setShowAdd(true)}><Plus size={16}/> Add a dream</button></div>
          <div className="mission-toolbar"><span>{goals.length} DREAMS ON YOUR RADAR</span><span><span className="live-dot"/> {completed} UNLOCKED</span></div>
          <div className="mission-grid">{goals.map(goal => <DreamCard key={goal.id} goal={goal} onOpen={() => setSelected(goal.id)} onToggle={() => toggleGoal(goal.id)} large/>)}</div>
          <footer className="footer"><span>DELULU TO DONE™</span><span>ONE MISSION AT A TIME.</span><span>2027 ©</span></footer>
        </section>}

        {activeTab === 'journal' && <section className="page writing-page">
          <div className="eyebrow">UNFILTERED THOUGHTS / NO PRESSURE</div><h1 className="inner-title">The brain <em>dump.</em></h1>
          <p className="subtext">Ideas, tiny wins, random plans, big feelings. Get it out of your head and onto the page.</p>
          <div className="journal-sheet"><div className="sheet-top"><span>PRIVATE NOTES · 2027</span><span>✳ SAVE AS YOU GO</span></div><textarea value={journal} onChange={e => setJournal(e.target.value)} placeholder={"What are you thinking about?\\n\\nNo perfect sentences required..."} /><div className="sheet-bottom"><span>{journal.trim() ? journal.trim().split(/\\s+/).length : 0} WORDS</span><span><Check size={13}/> AUTO-SAVED ON THIS DEVICE</span></div></div>
          <div className="journal-prompt"><Sparkles size={17}/><div><b>TRY THIS PROMPT</b><p>What would the version of me who already achieved this do today?</p></div></div>
        </section>}

        {activeTab === 'letter' && <section className="page writing-page">
          <div className="eyebrow">SEALED WITH A LITTLE SELF-BELIEF</div><h1 className="inner-title">Dear future <em>me.</em></h1>
          <p className="subtext">A note from who you are today to the person you're becoming. Make it honest. Make it yours.</p>
          <div className="letter-wrap"><div className="letter-meta"><span>TO: ME, DECEMBER 2027</span><span>FROM: ME, RIGHT NOW</span></div><div className="letter-title">A little reminder<br/><i>of what matters.</i></div><textarea value={letter} onChange={e => setLetter(e.target.value)} /><div className="letter-foot"><span><LockKeyhole size={13}/> JUST BETWEEN YOU & YOU</span><span>AUTO-SAVED ✳</span></div></div>
          <p className="tiny-note">Your letter stays in this browser on this device. You can edit it whenever you need a reminder.</p>
        </section>}
      </main>

      {showAdd && <div className="modal-backdrop" onClick={() => setShowAdd(false)}><form className="modal" onSubmit={addGoal} onClick={e => e.stopPropagation()}><div className="modal-head"><div><div className="eyebrow">MAKE IT OFFICIAL</div><h3>Add a new <em>dream.</em></h3></div><button type="button" className="icon-btn" onClick={() => setShowAdd(false)}><X size={18}/></button></div><label>THE DREAM<input autoFocus value={newTitle} onChange={e => setNewTitle(e.target.value)} placeholder="e.g. Launch my own app" required/></label><label>THE CATEGORY<select value={newCategory} onChange={e => setNewCategory(e.target.value)}><option>Career</option><option>Skills</option><option>Money</option><option>Experiences</option><option>Wellbeing</option><option>Personal</option></select></label><label>PICTURE THE MOMENT<textarea value={newScene} onChange={e => setNewScene(e.target.value)} placeholder="What does achieving this look and feel like?"/></label><button className="button-primary full" type="submit">Add to my universe <ArrowUpRight size={16}/></button></form></div>}

      {selectedGoal && <div className="modal-backdrop" onClick={() => setSelected(null)}><div className="detail-modal" onClick={e => e.stopPropagation()}><button className="icon-btn close-detail" onClick={() => setSelected(null)}><X size={18}/></button><div className={`detail-art ${visual[selectedGoal.image] || 'photo-growth'}`}><span>{selectedGoal.tag}</span><b>THE<br/>VISION.</b></div><div className="detail-content"><div className="eyebrow">{selectedGoal.category} / 2027 MISSION</div><h2>{selectedGoal.title}</h2><p>{selectedGoal.scene}</p><button className={selectedGoal.done ? 'button-secondary full' : 'button-primary full'} onClick={() => toggleGoal(selectedGoal.id)}>{selectedGoal.done ? <><Check size={16}/> Mark as in progress</> : <><Trophy size={16}/> Mark mission complete</>}</button><button className="delete-link" onClick={() => deleteGoal(selectedGoal.id)}><Trash2 size={13}/> Remove this dream</button></div></div></div>}

      {toast && <div className="toast"><Sparkles size={15}/>{toast}</div>}
    </div>
  );
}

function DreamCard({ goal, onOpen, onToggle, large = false }) {
  const imageClass = visual[goal.image] || 'photo-growth';
  return <article className={`dream-card ${large ? 'large' : ''} ${goal.done ? 'is-done' : ''}`} onClick={onOpen} role="button" tabIndex={0} onKeyDown={e => e.key === 'Enter' && onOpen()}>
    <div className={`dream-image ${imageClass}`}><div className="image-overlay"/><span className="image-category">{goal.category}</span><button className="complete-toggle" title={goal.done ? 'Mark in progress' : 'Complete mission'} onClick={e => { e.stopPropagation(); onToggle(); }}>{goal.done ? <Check size={15}/> : <Circle size={15}/>}</button><span className="image-index">2027 / {String(goal.id).slice(-2).padStart(2, '0')}</span></div>
    <div className="dream-info"><div><span className="dream-tag">{goal.tag}</span><h4>{goal.title}</h4></div><ArrowUpRight size={16} className="card-arrow"/></div>
    {goal.done && <div className="done-ribbon">MISSION UNLOCKED ✦</div>}
  </article>;
}

export default App;