import { useState, useEffect } from "react";
import {
  Home, CheckSquare, BookOpen, ClipboardList, HardDrive, BarChart2, Tent,
  ExternalLink, Plus, X, Check, ChevronDown, ChevronRight, Play, Download,
  FileText, Clock, GraduationCap, RefreshCw, AlertCircle
} from "lucide-react";

const C = {
  bg: "#07091a", surface: "#0d1225", card: "#131c35", cardH: "#18253f",
  border: "#1e2d4a", borderL: "#253550",
  accent: "#f0b429", accentD: "#f0b42914", accentB: "#f0b42940",
  blue: "#5ba8ff", green: "#2dd4a0", red: "#f87171",
  purple: "#c084fc", teal: "#22d3ee", orange: "#fb923c",
  text: "#dce8ff", muted: "#3d5070", mutedL: "#7a90b5", mutedM: "#5a7296",
};

const SUBJECTS = [
  { id: "btech",  name: "Building Technology",       code: "ENCE 255", credits: 3, color: C.blue,
    topics: ["Built Environment & History","Building Classification","Loads on Building","Orientation & Planning","Lighting & Thermal Performance","Ventilation & Air Conditioning","Sound & Acoustics","Sub-structure & Foundation","Load Bearing Structure","Wall Finishes","RCC Frame Structure","Steel Construction","Joint Types","Doors & Windows","Horizontal & Vertical Circulation","Flooring","Roof","Plumbing Services","Electrification","Shoring & Scaffolding","Fire Protection","Damp Proofing","Anti-Termite Treatment","Thermal Insulation","Sound Insulation","Seismic Safety","Repair & Retrofitting","Demolition","Sustainable Building Concepts","Sustainable Construction Methods"] },
  { id: "eng",    name: "Communication English",      code: "ENSH 251", credits: 3, color: C.teal,
    topics: ["Technical Communication Basics","Professional Ethics","Principles of Technical Writing","Grammar & Sentence Construction","Bias-Free Language","Technical Proposals","Research Proposals & Reports","Technical Reports","Manuscript for Journal","Citation & Referencing","Formal Letters","E-mails","Notice, Minutes & Memos","Resume & Cover Letter","Press Release","Tender Documents","Active Listening","Effective Speaking","Oral Presentation Skills","Group Discussions","Public Speaking","Tables","Graphs","Charts","Diagrams"] },
  { id: "hydro",  name: "Hydraulics",                 code: "ENCE 251", credits: 4, color: C.accent,
    topics: ["Pipe Flow Regimes","Reynolds Experiment","Laminar Flow in Circular Pipes","Turbulent Flow","Shear Stress in Turbulent Flow","Smooth & Rough Boundaries","Darcy-Weisbach & Friction Factor","Minor Head Losses","HGL & TEL","Pipes in Series & Parallel","Siphons","Three Reservoir Problems","Pipe Network (Hardy-Cross)","Unsteady Flow Concept","Water Hammer","Pressure Wave Equations","Valve Closure Analysis","Uniform Flow Classification","Flow Resistance Equations","Manning's Roughness","Velocity Distribution","Best Hydraulic Sections","Specific Energy & Critical Flow","Critical Depth Computation","Depth-Discharge Relationship","Channel with Hump & Transitions","Momentum Principle","Stilling Basin & Gates","Rapidly Varied Flow","Hydraulic Jump","Gradually Varied Flow","Water Surface Profiles","GVF Computation Methods"] },
  { id: "prob",   name: "Probability & Statistics",   code: "ENSH 253", credits: 3, color: C.purple,
    topics: ["Intro to Statistics","Central Tendency & Variation","Graphical Representation","Basic Probability","Conditional Probability & Bayes' Theorem","Random Variables","Expectation & Variance","Discrete Distributions (Binomial, Poisson)","Continuous Distributions (Normal, Gamma)","Sampling Distribution","Central Limit Theorem","Point Estimation","Confidence Intervals","Hypothesis Testing","Two-Sample Tests & Paired t-test","Chi-Square & KS Tests","Correlation Analysis","Simple Regression","Multiple Regression","Statistical Quality Control","Control Charts","Six Sigma"] },
  { id: "soil",   name: "Soil Mechanics",             code: "ENCE 253", credits: 4, color: C.orange,
    topics: ["Soil Formation & History","Soil Structures & Clay Minerals","Phase Relationships","Index Properties","Soil Classification Systems","Field Identification","Soil Water & Capillarity","Darcy's Law & Permeability","Factors Affecting Permeability","Stratified Soil Permeability","2D Flow & Laplace Equation","Flow Net Construction","Seepage through Earth Dam","Piping Failure","Effective Stress Principle","Quick Sand Condition","Boussinesq's & Westergaard's Solution","Newmark's Chart","Consolidation Process","One-Dimensional Consolidation","Oedometer Test","Settlement Calculation","Normally & Over-consolidated Clay","Mohr Circle & Mohr-Coulomb Theory","Direct Shear Test","Triaxial Test","Vane Shear Test","Cyclic Shear Strength","Soil Compaction Tests","Compaction Specification"] },
  { id: "tos2",   name: "Theory of Structures II",    code: "ENCE 252", credits: 4, color: C.green,
    topics: ["Indeterminate Structures","Boundary Conditions & DOF","Static & Kinematic Indeterminacy","Structure Idealization","Castigliano's Theorems","BMD & SFD for Frames","Force Method Basics","Compatibility Equations","Flexibility Matrix Method","Graph Multiplication","Three Moment Theorem","Two-Hinged Arches","Fixed Arches","Arch Influence Lines","Slope Deflection Method","Fixed End Moments","Slope Deflection in Frames","Moment Distribution Method","MDM in Frames with Sway","Stiffness Matrix Method","Member Stiffness Matrices","2D Truss Analysis","Beam & Frame by Stiffness","Space Truss Analysis","Influence Lines for Beams","Muller Breslau Principle","Plastic Analysis Basics","Plastic Hinge & Load Factor","Collapse Loads","Plastic Analysis of Frames"] },
  { id: "wse",    name: "Water Supply Engineering",   code: "ENCE 254", credits: 3, color: C.red,
    topics: ["Intro & WASH","History of Water Supply","Water Supply System Types","Surface Water Sources","Groundwater Sources","Alternative Sources","Reservoir Capacity (Mass Curve)","Water Yield & Selection","Per Capita Demand","Population Forecasting","Water Demand Types","Peak Factors","Water Impurities","Water-Related Diseases","Physical Water Quality","Chemical Water Quality","Biological Water Quality","Water Quality Standards","Intake Types & Selection","Screening & Sedimentation","Theory of Particle Settlement","Filtration Types & Design","Aeration","Coagulation & Flocculation","Disinfection & Chlorination","Softening","Advanced Treatment (Membranes, Arsenic)","Service Reservoir Design","Distribution System Types","EPANET & WaterGems","Pipe Materials & Joints","Valves & Fittings","Operation & Maintenance"] },
];

const TODAY_SCHEDULE = {
  0: [{ t:"7:00", s:"Hydraulics", r:"C-101" },{ t:"8:00", s:"Theory of Structures II", r:"A-301" },{ t:"9:00", s:"Soil Mechanics", r:"B-201" }],
  1: [{ t:"7:00", s:"Prob. & Statistics", r:"A-302" },{ t:"8:00", s:"Building Technology", r:"D-102" },{ t:"9:00", s:"Communication English Lab", r:"Lang. Lab" }],
  2: [{ t:"7:00", s:"Theory of Structures II", r:"A-301" },{ t:"8:00", s:"Hydraulics", r:"C-101" },{ t:"9:00", s:"Water Supply Engineering", r:"A-302" }],
  3: [{ t:"7:00", s:"Soil Mechanics", r:"B-201" },{ t:"8:00", s:"Prob. & Statistics", r:"A-302" },{ t:"9:00", s:"Hydraulics Lab", r:"Hyd. Lab" }],
  4: [{ t:"7:00", s:"Building Technology", r:"D-102" },{ t:"8:00", s:"Theory of Structures II", r:"A-301" },{ t:"9:00", s:"Water Supply Engineering", r:"A-302" }],
  5: [{ t:"7:00", s:"Soil Mechanics Lab", r:"Soil Lab" },{ t:"9:00", s:"Theory of Structures II Lab", r:"Struct. Lab" },{ t:"10:00", s:"Prob. & Statistics", r:"A-302" }],
  6: [{ t:"7:00", s:"Communication English", r:"A-302" },{ t:"8:00", s:"Hydraulics", r:"C-101" },{ t:"9:00", s:"Water Supply Engineering Lab", r:"WS Lab" }],
};

const DRIVE_FILES = [
  { name:"Hydraulics Notes Unit 1–3", ext:"PDF", size:"2.4 MB", date:"May 5" },
  { name:"Soil Mechanics Lab Report Template", ext:"DOCX", size:"156 KB", date:"Apr 28" },
  { name:"Theory of Structures II Past Papers 2078–2080", ext:"PDF", size:"8.1 MB", date:"Mar 15" },
  { name:"Building Technology Reference Notes", ext:"PDF", size:"3.2 MB", date:"May 1" },
  { name:"Water Supply Engineering Design Guide", ext:"PDF", size:"5.4 MB", date:"Apr 22" },
  { name:"Probability & Statistics Formula Sheet", ext:"PDF", size:"890 KB", date:"Feb 28" },
  { name:"Hydraulics Lab Manual 2081", ext:"PDF", size:"5.6 MB", date:"Jan 10" },
  { name:"Mid-Semester Question Papers 2081", ext:"PDF", size:"1.2 MB", date:"Apr 30" },
  { name:"Survey Camp Data Collection Sheets", ext:"XLSX", size:"234 KB", date:"May 3" },
  { name:"Communication English Prescribed Texts", ext:"PDF", size:"4.8 MB", date:"Feb 10" },
];

const DEFAULT_ASSIGNMENTS = {
  todo: [
    { id:"a1", title:"Hydraulics Lab Report — Open Channel Flow", subject:"Hydraulics", due:"May 15" },
    { id:"a2", title:"Soil Mechanics Triaxial Test Report", subject:"Soil Mechanics", due:"May 18" },
    { id:"a3", title:"Water Supply Design Assignment", subject:"Water Supply Engineering", due:"May 20" },
  ],
  doing: [
    { id:"a4", title:"Theory of Structures II Assignment II", subject:"Theory of Structures II", due:"May 13" },
    { id:"a5", title:"Statistics Data Analysis — SPSS", subject:"Probability & Statistics", due:"May 14" },
  ],
  done: [
    { id:"a6", title:"Building Technology Tutorial 1", subject:"Building Technology", due:"May 5" },
    { id:"a7", title:"Hydraulics Open Channel Calculations", subject:"Hydraulics", due:"May 8" },
  ],
};

async function ls(key, fb) {
  try { const r = await window.storage.get(key); return r ? JSON.parse(r.value) : fb; }
  catch { return fb; }
}
async function ss(key, val) {
  try { await window.storage.set(key, JSON.stringify(val)); } catch {}
}

const px = {
  app: { display:"flex", height:"100vh", background:C.bg, color:C.text, fontFamily:"'DM Sans',sans-serif", overflow:"hidden" },
  side: { width:224, background:C.surface, borderRight:`1px solid ${C.border}`, display:"flex", flexDirection:"column", flexShrink:0 },
  main: { flex:1, overflowY:"auto", background:C.bg },
  card: { background:C.card, border:`1px solid ${C.border}`, borderRadius:12, padding:"20px 22px" },
  input: { padding:"9px 13px", background:C.bg, border:`1px solid ${C.border}`, borderRadius:8, color:C.text, fontSize:13, fontFamily:"'DM Sans',sans-serif", outline:"none", width:"100%" },
  btn: (bg, col) => ({ padding:"9px 18px", background:bg, border:"none", borderRadius:8, cursor:"pointer", color:col, fontFamily:"'DM Sans',sans-serif", fontSize:13, fontWeight:600, display:"flex", alignItems:"center", gap:6 }),
};

const NAV = [
  { id:"dash",  label:"Dashboard",    Icon:Home },
  { id:"daily", label:"Daily Focus",  Icon:CheckSquare },
  { id:"syl",   label:"Syllabus",     Icon:BookOpen },
  { id:"asn",   label:"Assignments",  Icon:ClipboardList },
  { id:"vault", label:"The Vault",    Icon:HardDrive },
  { id:"gpa",   label:"IoE GPA",       Icon:BarChart2 },
  { id:"camp",  label:"Survey Camp",  Icon:Tent },
];

function Sidebar({ page, setPage }) {
  const now = new Date();
  const date = now.toLocaleDateString("en-US", { weekday:"long", month:"short", day:"numeric" });
  return (
    <div style={px.side}>
      <div style={{ padding:"22px 16px 18px" }}>
        <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:14 }}>
          <div style={{ width:34, height:34, background:C.accent, borderRadius:9, display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
            <GraduationCap size={18} color={C.bg} strokeWidth={2.2} />
          </div>
          <div>
            <div style={{ fontFamily:"'Playfair Display',serif", fontSize:17, fontWeight:700, lineHeight:1.1 }}>EduHub</div>
            <div style={{ fontSize:10, color:C.muted, letterSpacing:"0.9px", textTransform:"uppercase", fontWeight:600 }}>Academic OS</div>
          </div>
        </div>
        <div style={{ fontSize:11, color:C.mutedM, background:C.bg, borderRadius:8, padding:"8px 12px", lineHeight:1.5 }}>{date}</div>
      </div>

      <nav style={{ padding:"4px 8px", flex:1 }}>
        {NAV.map(({ id, label, Icon }) => {
          const a = page === id;
          return (
            <button key={id} onClick={() => setPage(id)} style={{
              display:"flex", alignItems:"center", gap:10, width:"100%",
              padding:"10px 12px", borderRadius:9, border:"none", cursor:"pointer",
              marginBottom:2, background:a ? C.accentD : "transparent",
              color:a ? C.accent : C.mutedL, fontFamily:"'DM Sans',sans-serif",
              fontSize:13, fontWeight:a ? 600 : 400, transition:"background 0.12s",
              borderLeft:a ? `2px solid ${C.accent}` : "2px solid transparent",
            }}>
              <Icon size={15} strokeWidth={a ? 2.4 : 1.8} /> {label}
            </button>
          );
        })}
      </nav>

      <div style={{ padding:"14px 16px", borderTop:`1px solid ${C.border}` }}>
        <div style={{ fontSize:12, color:C.text, fontWeight:600, textAlign:"center", marginBottom:4 }}>Kaushal Ghimire</div>
        <div style={{ fontSize:11, color:C.muted, textAlign:"center", lineHeight:1.7 }}>
          IoE Civil Engineering<br />
          <span style={{ color:C.accent, fontWeight:600 }}>5th Semester · 2081</span>
        </div>
      </div>
    </div>
  );
}

function PH({ title, sub }) {
  return (
    <div style={{ marginBottom:24 }}>
      <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:27, fontWeight:700, marginBottom:4 }}>{title}</h1>
      {sub && <p style={{ fontSize:13, color:C.mutedM }}>{sub}</p>}
    </div>
  );
}

function Dashboard({ asn, tasks }) {
  const doneA = asn.done.length;
  const totalA = asn.todo.length + asn.doing.length + asn.done.length;
  const doneTasks = tasks.filter(t => t.done).length;
  const dayIdx = new Date().getDay();
  const dayNames = ["Sunday","Monday","Tuesday","Wednesday","Thursday","Friday","Saturday"];
  const todayClasses = TODAY_SCHEDULE[dayIdx] || [];

  const stats = [
    { l:"Assignments Done",  v:`${doneA}/${totalA}`, s:`${asn.doing.length} currently in progress`, c:C.blue,   I:ClipboardList },
    { l:"Today's Tasks",     v:`${doneTasks}/${tasks.length}`, s:"completed today",            c:C.accent, I:CheckSquare },
    { l:"Active Subjects",   v:"7",           s:"5th Semester · IoE BE Civil",   c:C.purple, I:BookOpen },
    { l:"Upcoming Deadlines",v:`${asn.todo.length}`, s:"assignments pending",           c:C.red,    I:AlertCircle },
  ];

  return (
    <div style={{ padding:"32px 30px 28px" }}>
      <PH title="Dashboard" sub={`Welcome back, Kaushal! Here's your 5th semester overview.`} />

      <div style={{ display:"grid", gridTemplateColumns:"repeat(4,1fr)", gap:14, marginBottom:22 }}>
        {stats.map(({ l, v, s, c, I }) => (
          <div key={l} style={{ ...px.card, borderTop:`2px solid ${c}` }}>
            <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:10 }}>
              <span style={{ fontSize:10, color:C.muted, textTransform:"uppercase", letterSpacing:"0.8px", fontWeight:600 }}>{l}</span>
              <I size={13} color={c} />
            </div>
            <div style={{ fontSize:28, fontWeight:700, fontFamily:"'Playfair Display',serif", color:C.text, marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:11, color:C.muted }}>{s}</div>
          </div>
        ))}
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1.5fr", gap:18, marginBottom:18 }}>
        <div style={px.card}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:16, display:"flex", alignItems:"center", gap:8, color:C.text }}>
            <Clock size={13} color={C.accent} /> {dayNames[dayIdx]}'s Classes
          </div>
          {todayClasses.length === 0 ? (
            <p style={{ fontSize:12, color:C.muted, textAlign:"center", padding:"20px 0" }}>No classes today.</p>
          ) : todayClasses.map((cls, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"10px 0", borderBottom:i < todayClasses.length-1 ? `1px solid ${C.border}` : "none" }}>
              <span style={{ fontSize:11, color:C.muted, fontFamily:"monospace", width:38, flexShrink:0 }}>{cls.t}</span>
              <div>
                <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{cls.s}</div>
                <div style={{ fontSize:11, color:C.muted }}>{cls.r}</div>
              </div>
            </div>
          ))}
        </div>

        <div style={px.card}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:16, display:"flex", alignItems:"center", gap:8, color:C.text }}>
            <BookOpen size={13} color={C.accent} /> Active Subjects
          </div>
          {SUBJECTS.map(sub => (
            <div key={sub.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"9px 0", borderBottom:`1px solid ${C.border}40` }}>
              <div style={{ width:8, height:8, borderRadius:4, background:sub.color, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <div style={{ fontSize:12, fontWeight:600, color:C.text }}>{sub.name}</div>
                <div style={{ fontSize:11, color:C.muted }}>{sub.code} · {sub.credits} credits</div>
              </div>
              <span style={{ fontSize:10, color:sub.color, background:sub.color+"18", padding:"2px 8px", borderRadius:4, fontWeight:600 }}>{sub.topics.length} topics</span>
            </div>
          ))}
        </div>
      </div>

      {asn.todo.length > 0 && (
        <div style={px.card}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14, display:"flex", alignItems:"center", gap:8, color:C.text }}>
            <AlertCircle size={13} color={C.red} /> Upcoming Deadlines
          </div>
          <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:10 }}>
            {asn.todo.slice(0,3).map(a => (
              <div key={a.id} style={{ padding:"10px 14px", background:C.bg, borderRadius:8, borderLeft:`3px solid ${C.red}` }}>
                <div style={{ fontSize:12, fontWeight:600, color:C.text, marginBottom:4, lineHeight:1.3 }}>{a.title}</div>
                <div style={{ fontSize:11, color:C.muted }}>Due: {a.due}</div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}

function DailyFocus({ tasks, setTasks }) {
  const [inp, setInp] = useState("");
  const add = () => {
    if (!inp.trim()) return;
    setTasks(p => [...p, { id:Date.now().toString(), text:inp.trim(), done:false }]);
    setInp("");
  };
  const tog = id => setTasks(p => p.map(t => t.id===id ? {...t,done:!t.done} : t));
  const del = id => setTasks(p => p.filter(t => t.id!==id));
  const done = tasks.filter(t=>t.done).length;

  return (
    <div style={{ padding:"32px 30px" }}>
      <PH title="Daily Focus" sub="Your tasks for today — add, check off, and stay on track." />
      <div style={{ maxWidth:600 }}>
        <div style={px.card}>
          <div style={{ display:"flex", justifyContent:"space-between", alignItems:"center", marginBottom:18, paddingBottom:14, borderBottom:`1px solid ${C.border}` }}>
            <span style={{ fontSize:13, color:C.mutedM }}>{done} of {tasks.length} completed</span>
            <div style={{ display:"flex", gap:4 }}>
              {tasks.map((t,i) => <div key={i} style={{ width:7, height:7, borderRadius:4, background:t.done ? C.green : C.border }} />)}
            </div>
          </div>

          {tasks.length === 0 && (
            <div style={{ textAlign:"center", padding:"28px 0", color:C.muted, fontSize:13 }}>No tasks yet — add one below to get started.</div>
          )}

          {tasks.map(task => (
            <div key={task.id} style={{ display:"flex", alignItems:"center", gap:12, padding:"11px 0", borderBottom:`1px solid ${C.border}`, opacity:task.done ? 0.45 : 1 }}>
              <button onClick={() => tog(task.id)} style={{ width:22, height:22, borderRadius:11, border:`2px solid ${task.done ? C.green : C.borderL}`, background:task.done ? C.green : "transparent", cursor:"pointer", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0, transition:"all 0.15s" }}>
                {task.done && <Check size={12} color={C.bg} strokeWidth={3} />}
              </button>
              <span style={{ flex:1, fontSize:14, color:C.text, textDecoration:task.done ? "line-through" : "none" }}>{task.text}</span>
              <button onClick={() => del(task.id)} style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, padding:4 }}><X size={12} /></button>
            </div>
          ))}

          <div style={{ display:"flex", gap:10, marginTop:16 }}>
            <input value={inp} onChange={e=>setInp(e.target.value)} onKeyDown={e=>e.key==="Enter"&&add()} placeholder="Add a task for today…" style={px.input} />
            <button onClick={add} style={{ ...px.btn(C.accent, C.bg), padding:"9px 14px", flexShrink:0 }}><Plus size={16} /></button>
          </div>
        </div>
      </div>
    </div>
  );
}

function Syllabus() {
  const [open, setOpen] = useState(SUBJECTS[0].id);

  return (
    <div style={{ padding:"32px 30px" }}>
      <PH title="Syllabus Organizer" sub="Browse all topics and chapters for each subject this semester." />
      {SUBJECTS.map(sub => {
        const isO = open === sub.id;
        return (
          <div key={sub.id} style={{ ...px.card, marginBottom:12, overflow:"hidden" }}>
            <div onClick={() => setOpen(isO ? null : sub.id)} style={{ display:"flex", alignItems:"center", gap:14, cursor:"pointer", paddingBottom:isO?16:0, borderBottom:isO?`1px solid ${C.border}`:"none" }}>
              <div style={{ width:4, height:42, borderRadius:2, background:sub.color, flexShrink:0 }} />
              <div style={{ flex:1 }}>
                <div style={{ display:"flex", alignItems:"center", gap:10, marginBottom:4 }}>
                  <span style={{ fontSize:14, fontWeight:600 }}>{sub.name}</span>
                  <span style={{ fontSize:10, color:C.muted, background:C.bg, padding:"2px 8px", borderRadius:4, fontWeight:600, letterSpacing:"0.5px" }}>{sub.code}</span>
                </div>
                <span style={{ fontSize:11, color:C.muted }}>{sub.topics.length} topics · {sub.credits} credits</span>
              </div>
              {isO ? <ChevronDown size={15} color={C.muted} /> : <ChevronRight size={15} color={C.muted} />}
            </div>

            {isO && (
              <div style={{ paddingTop:16 }}>
                {sub.topics.map((topic, i) => (
                  <div key={i} style={{ display:"flex", alignItems:"center", gap:12, padding:"9px 8px", borderRadius:7, marginBottom:2, background:i%2===0 ? C.bg+"60" : "transparent" }}>
                    <div style={{ width:22, height:22, borderRadius:6, background:sub.color+"20", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                      <span style={{ fontSize:10, fontWeight:700, color:sub.color }}>{i+1}</span>
                    </div>
                    <span style={{ fontSize:13, color:C.mutedL }}>{topic}</span>
                  </div>
                ))}
              </div>
            )}
          </div>
        );
      })}
    </div>
  );
}

function Assignments({ asn, setAsn }) {
  const [inp, setInp] = useState({ title:"", subject:SUBJECTS[0].name, due:"" });
  const [show, setShow] = useState(false);

  const add = () => {
    if (!inp.title.trim()) return;
    setAsn(p => ({ ...p, todo:[...p.todo, { id:Date.now().toString(), ...inp }] }));
    setInp({ title:"", subject:SUBJECTS[0].name, due:"" });
    setShow(false);
  };
  const move = (id, from, to) => setAsn(p => {
    const item = p[from].find(a => a.id===id);
    return { ...p, [from]:p[from].filter(a=>a.id!==id), [to]:[...p[to], item] };
  });
  const del = (id, col) => setAsn(p => ({ ...p, [col]:p[col].filter(a=>a.id!==id) }));

  const COLS = [
    { k:"todo",  l:"To Do",      c:C.red,    bg:"#f8717118" },
    { k:"doing", l:"In Progress",c:C.accent, bg:`${C.accent}18` },
    { k:"done",  l:"Completed",  c:C.green,  bg:"#2dd4a018" },
  ];

  return (
    <div style={{ padding:"32px 30px" }}>
      <div style={{ display:"flex", justifyContent:"space-between", alignItems:"flex-start", marginBottom:24 }}>
        <div>
          <h1 style={{ fontFamily:"'Playfair Display',serif", fontSize:27, fontWeight:700, marginBottom:4 }}>Assignment Tracker</h1>
          <p style={{ fontSize:13, color:C.mutedM }}>Kanban board for all academic tasks — move cards as you progress.</p>
        </div>
        <button onClick={() => setShow(!show)} style={px.btn(C.accent, C.bg)}><Plus size={14} /> New Task</button>
      </div>

      {show && (
        <div style={{ ...px.card, marginBottom:22, maxWidth:520 }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>Add Assignment</div>
          <input value={inp.title} onChange={e=>setInp(p=>({...p,title:e.target.value}))} placeholder="Assignment title…" style={{ ...px.input, marginBottom:10 }} />
          <div style={{ display:"flex", gap:10, marginBottom:14 }}>
            <select value={inp.subject} onChange={e=>setInp(p=>({...p,subject:e.target.value}))} style={{ ...px.input, flex:1 }}>
              {SUBJECTS.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
            </select>
            <input value={inp.due} onChange={e=>setInp(p=>({...p,due:e.target.value}))} placeholder="Due date" style={{ ...px.input, width:130 }} />
          </div>
          <div style={{ display:"flex", gap:10 }}>
            <button onClick={add} style={px.btn(C.accent, C.bg)}>Add</button>
            <button onClick={() => setShow(false)} style={px.btn(C.border, C.text)}>Cancel</button>
          </div>
        </div>
      )}

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:18 }}>
        {COLS.map(col => (
          <div key={col.k}>
            <div style={{ display:"flex", alignItems:"center", gap:8, marginBottom:14 }}>
              <div style={{ width:8, height:8, borderRadius:4, background:col.c }} />
              <span style={{ fontSize:13, fontWeight:600 }}>{col.l}</span>
              <span style={{ fontSize:11, color:C.muted, background:C.card, padding:"1px 8px", borderRadius:10, marginLeft:"auto", border:`1px solid ${C.border}` }}>{asn[col.k].length}</span>
            </div>
            <div style={{ minHeight:180 }}>
              {asn[col.k].map(a => (
                <div key={a.id} style={{ ...px.card, marginBottom:10, padding:"14px 16px", borderLeft:`3px solid ${col.c}`, borderRadius:"0 10px 10px 0" }}>
                  <div style={{ display:"flex", justifyContent:"space-between", marginBottom:6 }}>
                    <span style={{ fontSize:12, fontWeight:600, color:C.text, lineHeight:1.4, flex:1, paddingRight:8 }}>{a.title}</span>
                    <button onClick={() => del(a.id, col.k)} style={{ background:"none", border:"none", cursor:"pointer", color:C.muted, padding:0, flexShrink:0 }}><X size={11} /></button>
                  </div>
                  <div style={{ fontSize:11, color:C.mutedM, marginBottom:a.due?6:10 }}>{a.subject}</div>
                  {a.due && <div style={{ fontSize:11, color:col.c, fontWeight:600, marginBottom:10 }}>Due: {a.due}</div>}
                  <div style={{ display:"flex", gap:6 }}>
                    {col.k !== "todo" && <button onClick={() => move(a.id, col.k, col.k==="doing"?"todo":"doing")} style={{ flex:1, padding:"5px 0", background:C.bg, border:`1px solid ${C.border}`, borderRadius:6, cursor:"pointer", color:C.muted, fontSize:11 }}>← Back</button>}
                    {col.k !== "done" && <button onClick={() => move(a.id, col.k, col.k==="todo"?"doing":"done")} style={{ flex:1, padding:"5px 0", background:col.bg, border:"none", borderRadius:6, cursor:"pointer", color:col.c, fontSize:11, fontWeight:600 }}>{col.k==="todo"?"Start →":"Done ✓"}</button>}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

function Vault() {
  const DRIVE = "https://drive.google.com/drive/folders/1lcDIsneBGrSgf3QVBmJY7Ncvd55R8QYq?usp=drive_link";
  const DRIVE_EMBED = "https://drive.google.com/embeddedfolderview?id=1lcDIsneBGrSgf3QVBmJY7Ncvd55R8QYq#list";
  const [view, setView] = useState("embed");
  const EC = { PDF:C.red, DOCX:C.blue, ZIP:C.purple, XLSX:C.green, PPT:C.accent };

  return (
    <div style={{ padding:"32px 30px" }}>
      <PH title="The Vault" sub="5th Semester shared resource library — browse and open files directly below." />

      <div style={{ display:"flex", gap:8, marginBottom:18 }}>
        {[["embed","Browse Files"],["list","File Index"]].map(([k,l]) => (
          <button key={k} onClick={() => setView(k)} style={{ padding:"8px 18px", background:view===k ? C.accent : C.card, border:`1px solid ${view===k ? C.accent : C.border}`, borderRadius:8, cursor:"pointer", color:view===k ? C.bg : C.text, fontSize:13, fontWeight:600 }}>{l}</button>
        ))}
        <a href={DRIVE} target="_blank" rel="noopener noreferrer" style={{ ...px.btn(C.card, C.mutedL), border:`1px solid ${C.border}`, textDecoration:"none", marginLeft:"auto" }}>
          <ExternalLink size={13} /> Open in Drive
        </a>
      </div>

      {view === "embed" ? (
        <div style={{ ...px.card, padding:0, overflow:"hidden" }}>
          <div style={{ padding:"14px 18px", borderBottom:`1px solid ${C.border}`, display:"flex", alignItems:"center", gap:8 }}>
            <HardDrive size={13} color={C.accent} />
            <span style={{ fontSize:13, fontWeight:600 }}>5th Semester Google Drive Folder</span>
            <span style={{ fontSize:11, color:C.muted, marginLeft:4 }}>Click any file to open it here</span>
          </div>
          <iframe
            src={DRIVE_EMBED}
            title="Google Drive Folder"
            style={{ width:"100%", height:560, border:"none", display:"block" }}
          />
        </div>
      ) : (
        <div style={px.card}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:16 }}>Resource Files</div>
          {DRIVE_FILES.map((f, i) => (
            <div key={i} style={{ display:"flex", alignItems:"center", gap:14, padding:"11px 0", borderBottom:i<DRIVE_FILES.length-1?`1px solid ${C.border}`:"none" }}>
              <div style={{ width:34, height:34, borderRadius:7, background:(EC[f.ext]||C.muted)+"22", display:"flex", alignItems:"center", justifyContent:"center", flexShrink:0 }}>
                <span style={{ fontSize:9, fontWeight:800, color:EC[f.ext]||C.muted, letterSpacing:"0.3px" }}>{f.ext}</span>
              </div>
              <div style={{ flex:1 }}>
                <div style={{ fontSize:13, color:C.text, fontWeight:500 }}>{f.name}</div>
                <div style={{ fontSize:11, color:C.muted, marginTop:2 }}>{f.size} · Modified {f.date}</div>
              </div>
              <button onClick={() => setView("embed")} style={{ ...px.btn(C.accentD, C.accent), border:`1px solid ${C.accentB}`, fontSize:11, padding:"6px 12px" }}>
                Browse →
              </button>
            </div>
          ))}
        </div>
      )}
    </div>
  );
}

function GPA() {
  const GPA_URL = "https://ioe.bibeksubedi0001.com.np/";
  const SCALE = [
    { r:"90–100", g:"A+", p:"4.0", c:C.green },{ r:"80–89", g:"A",  p:"3.6", c:C.green },
    { r:"70–79", g:"B+", p:"3.2", c:C.blue  },{ r:"60–69", g:"B",  p:"2.8", c:C.blue  },
    { r:"50–59", g:"C+", p:"2.4", c:C.accent},{ r:"45–49", g:"C",  p:"2.0", c:C.accent},
    { r:"40–44", g:"D",  p:"1.6", c:C.orange},{ r:"< 40",  g:"F",  p:"0.0", c:C.red   },
  ];

  return (
    <div style={{ padding:"32px 30px" }}>
      <PH title="IoE GPA Calculator" sub="Official IoE GPA calculator — compute your semester and cumulative GPA." />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 220px", gap:20, alignItems:"start" }}>
        <div style={{ ...px.card, padding:0, overflow:"hidden" }}>
          <div style={{ padding:"14px 18px", borderBottom:`1px solid ${C.border}`, display:"flex", justifyContent:"space-between", alignItems:"center" }}>
            <div>
              <div style={{ fontSize:13, fontWeight:600 }}>IoE GPA Calculator</div>
              <div style={{ fontSize:11, color:C.muted }}>by bibeksubedi0001.com.np</div>
            </div>
            <a href={GPA_URL} target="_blank" rel="noopener noreferrer" style={{ display:"flex", alignItems:"center", gap:5, fontSize:12, color:C.accent, textDecoration:"none" }}>
              <ExternalLink size={12} /> Open in new tab
            </a>
          </div>
          <iframe src={GPA_URL} title="IoE GPA Calculator" style={{ width:"100%", height:620, border:"none", display:"block" }} />
        </div>

        <div style={px.card}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:14 }}>IoE Grading Scale</div>
          {SCALE.map(row => (
            <div key={row.g} style={{ display:"flex", justifyContent:"space-between", alignItems:"center", padding:"8px 0", borderBottom:`1px solid ${C.border}40` }}>
              <span style={{ fontSize:12, color:C.muted, width:60 }}>{row.r}%</span>
              <span style={{ fontSize:14, fontWeight:800, color:row.c, width:32, textAlign:"center" }}>{row.g}</span>
              <span style={{ fontSize:12, color:C.mutedL }}>{row.p} pts</span>
            </div>
          ))}
          <div style={{ marginTop:16, padding:"12px", background:C.bg, borderRadius:8 }}>
            <div style={{ fontSize:11, color:C.muted, lineHeight:1.7 }}>
              <strong style={{ color:C.mutedL }}>Pass mark:</strong> 40% overall<br />
              <strong style={{ color:C.mutedL }}>Internal:</strong> 40 marks<br />
              <strong style={{ color:C.mutedL }}>Final exam:</strong> 60 marks
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

function SurveyCamp() {
  const TMPL = "https://drive.google.com/drive/folders/14yM6IwcB-BR643xaD2ApGsMOBkI_oDpJ";
  const VIDS = "https://lnkd.in/d5FenKyc";

  return (
    <div style={{ padding:"32px 30px" }}>
      <PH title="Survey Camp" sub="Resources, templates, and tutorial videos for your IoE Survey Camp." />

      <div style={{ display:"grid", gridTemplateColumns:"1fr 1fr", gap:18, marginBottom:20 }}>
        <div style={{ ...px.card, borderTop:`2px solid ${C.accent}` }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:8, display:"flex", alignItems:"center", gap:8 }}>
            <FileText size={15} color={C.accent} /> Excel Template
          </div>
          <p style={{ fontSize:12, color:C.mutedM, lineHeight:1.7, marginBottom:16 }}>
            Senior's Survey Camp Excel template — pre-formatted for field data entry, traverse calculations, and error adjustments.
          </p>
          <a href={TMPL} target="_blank" rel="noopener noreferrer" style={{ ...px.btn(C.accentD, C.accent), border:`1px solid ${C.accentB}`, textDecoration:"none" }}>
            <Download size={14} /> Access Template Folder
          </a>
        </div>

        <div style={{ ...px.card, borderTop:`2px solid ${C.teal}` }}>
          <div style={{ fontSize:13, fontWeight:600, marginBottom:8, display:"flex", alignItems:"center", gap:8 }}>
            <Play size={15} color={C.teal} /> Tutorial Videos
          </div>
          <p style={{ fontSize:12, color:C.mutedM, lineHeight:1.7, marginBottom:16 }}>
            Step-by-step video guides covering fieldwork procedures, template usage, and final report preparation for survey camp.
          </p>
          <a href={VIDS} target="_blank" rel="noopener noreferrer" style={{ ...px.btn(C.teal+"18", C.teal), border:`1px solid ${C.teal}40`, textDecoration:"none" }}>
            <Play size={14} /> Watch Tutorial Videos
          </a>
        </div>
      </div>

      <div style={{ display:"grid", gridTemplateColumns:"repeat(3,1fr)", gap:16 }}>
        {[["Duration","10–14 Days",C.purple],["Credits","3 Credit Hours",C.green],["Equipment","Theodolite + Level",C.accent]].map(([l,v,c]) => (
          <div key={l} style={{ ...px.card, textAlign:"center" }}>
            <div style={{ fontSize:22, fontWeight:700, color:c, fontFamily:"'Playfair Display',serif", marginBottom:4 }}>{v}</div>
            <div style={{ fontSize:12, color:C.muted }}>{l}</div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default function EduHub() {
  const [page, setPage] = useState("dash");
  const [asn, setAsn] = useState(DEFAULT_ASSIGNMENTS);
  const [tasks, setTasks] = useState([]);
  const [ready, setReady] = useState(false);

  useEffect(() => {
    (async () => {
      const [a, t] = await Promise.all([
        ls("eduhub_asn", DEFAULT_ASSIGNMENTS),
        ls("eduhub_tasks", []),
      ]);
      setAsn(a); setTasks(t); setReady(true);
    })();
  }, []);

  useEffect(() => { if (ready) ss("eduhub_asn", asn); }, [asn, ready]);
  useEffect(() => { if (ready) ss("eduhub_tasks", tasks); }, [tasks, ready]);

  if (!ready) return (
    <div style={{ ...px.app, alignItems:"center", justifyContent:"center" }}>
      <style>{`@import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@700&family=DM+Sans:opsz,wght@9..40,400;9..40,600&display=swap');`}</style>
      <RefreshCw size={20} color={C.accent} style={{ animation:"spin 1s linear infinite" }} />
    </div>
  );

  return (
    <div style={px.app}>
      <style>{`
        @import url('https://fonts.googleapis.com/css2?family=Playfair+Display:wght@400;700&family=DM+Sans:opsz,wght@9..40,300;9..40,400;9..40,500;9..40,600&display=swap');
        *{box-sizing:border-box;margin:0;padding:0}
        ::-webkit-scrollbar{width:4px}
        ::-webkit-scrollbar-track{background:transparent}
        ::-webkit-scrollbar-thumb{background:#1e2d4a;border-radius:2px}
        input::placeholder,textarea::placeholder{color:#3d5070}
        select option{background:#131c35;color:#dce8ff}
        @keyframes spin{to{transform:rotate(360deg)}}
        a:hover{opacity:0.85}
        button:active{transform:scale(0.97)}
      `}</style>
      <Sidebar page={page} setPage={setPage} />
      <main style={px.main}>
        {page==="dash"  && <Dashboard asn={asn} tasks={tasks} />}
        {page==="daily" && <DailyFocus tasks={tasks} setTasks={setTasks} />}
        {page==="syl"   && <Syllabus />}
        {page==="asn"   && <Assignments asn={asn} setAsn={setAsn} />}
        {page==="vault" && <Vault />}
        {page==="gpa"   && <GPA />}
        {page==="camp"  && <SurveyCamp />}
      </main>
    </div>
  );
}

