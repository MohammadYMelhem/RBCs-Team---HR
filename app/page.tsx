"use client";

import { useState } from "react";
import {
  Activity, Bell, Building2, CheckCircle2, ChevronLeft, ClipboardList,
  FileBarChart2, GitBranch, Lightbulb, LockKeyhole, Menu, MessageSquare,
  Plus, Search, ShieldCheck, Users, X, ArrowRight, Send, Eye, EyeOff
} from "lucide-react";

type Area = "structure" | "reviews" | "hr-reviews" | "creative";
type Node = { id: string; title: string; subtitle?: string; people?: string[]; children?: Node[] };

const universities: Node[] = Array.from({ length: 14 }, (_, i) => ({
  id: `university-${i + 1}`,
  title: `الجامعة ${i + 1} — يضاف الاسم`,
  subtitle: "مسؤول الموارد البشرية وقائمة الأعضاء",
  people: ["مسؤول/ة الجامعة — يضاف الاسم", "عضو — يضاف الاسم"],
}));

const committees: Node[] = [
  { id: "scientific", title: "اللجنة العلمية", people: ["مسؤولة اللجنة: Sidra", "أعضاء اللجنة — تضاف الأسماء"] },
  { id: "medications", title: "لجنة الأدوية", people: ["مسؤول/ة اللجنة — يضاف الاسم", "أعضاء اللجنة — تضاف الأسماء"] },
  { id: "cosmetics", title: "لجنة التجميل", people: ["مسؤولة اللجنة: Al-Lujain", "أعضاء اللجنة — تضاف الأسماء"] },
];

const departments: Node[] = [
  { id: "oversight", title: "قسم مراقبة المسؤولين", subtitle: "المسؤولون والأعضاء", people: ["مسؤول/ة القسم — يضاف الاسم", "الأعضاء — تضاف الأسماء"] },
  { id: "hr", title: "قسم الموارد البشرية", subtitle: "الإدارة والتوزيع على الجهات", people: ["مسؤول الموارد البشرية — أنت", "نائبة المسؤول: Tala Marashdeh", "نائبة المسؤول: Maryam Al-Taha", "18 مسؤول موارد بشرية موزعين على الجهات"] },
  { id: "universities", title: "قسم الجامعات", subtitle: "14 جامعة", children: universities },
  { id: "committees", title: "قسم اللجان", subtitle: "3 لجان", children: committees },
  { id: "volunteering", title: "قسم الشؤون التطوعية", subtitle: "المسؤولون والأعضاء", people: ["مسؤول/ة القسم — يضاف الاسم", "الأعضاء — تضاف الأسماء"] },
  { id: "relations", title: "قسم العلاقات", subtitle: "المسؤولون والأعضاء", people: ["مسؤول/ة القسم — يضاف الاسم", "الأعضاء — تضاف الأسماء"] },
  { id: "media", title: "القسم الإعلامي", subtitle: "المسؤولون والأعضاء", people: ["مسؤولة الإعلام: Leen Al-Mulqi", "الأعضاء — تضاف الأسماء"] },
];

const nav: { id: Area; title: string; desc: string; icon: typeof GitBranch }[] = [
  { id: "structure", title: "هيكل الفريق", desc: "التسلسل الإداري والأعضاء", icon: GitBranch },
  { id: "reviews", title: "التقييمات والتقارير", desc: "تقييم الجهات التابعة", icon: ClipboardList },
  { id: "hr-reviews", title: "تقييم أعضاء HR", desc: "متابعة أداء فريق الموارد البشرية", icon: FileBarChart2 },
  { id: "creative", title: "القسم الإبداعي", desc: "أفكار ومقترحات ومبادرات", icon: Lightbulb },
];

function Structure() {
  const [selected, setSelected] = useState<Node | null>(null);
  const [expanded, setExpanded] = useState<string | null>(null);
  const openNode = (node: Node) => {
    if (node.children) setExpanded(expanded === node.id ? null : node.id);
    else setSelected(node);
  };
  return <div className="module">
    <div className="module-head"><div><span className="eyebrow">ORGANIZATIONAL STRUCTURE</span><h1>هيكل الفريق</h1><p>اضغط على أي قسم أو جهة لعرض التقسيمات والأعضاء.</p></div><span className="soft-pill"><GitBranch size={14}/> مخطط تفاعلي</span></div>
    <div className="org-wrap">
      <div className="org-top"><span className="org-role">الرئيس</span><b>رئيس الفريق</b></div>
      <div className="org-connector"/>
      <div className="org-top deputy"><span className="org-role">النائب</span><b>نائب الرئيس</b></div>
      <div className="org-connector"/>
      <div className="org-grid">{departments.map((d) => <button key={d.id} className={`org-card ${expanded === d.id ? "org-active" : ""}`} onClick={() => openNode(d)}><span className="org-card-icon"><Users size={18}/></span><b>{d.title}</b><small>{d.subtitle}</small><span className="org-open">{d.children ? (expanded === d.id ? "إخفاء الجهات" : "عرض الجهات") : "عرض الأعضاء"} <ChevronLeft size={14}/></span></button>)}</div>
      {expanded && <div className="subtree"><div className="subtree-head"><b>{departments.find(x => x.id === expanded)?.title}</b><span>اختر الجهة لعرض أعضائها</span></div><div className="subtree-grid">{departments.find(x => x.id === expanded)?.children?.map((child) => <button className="subtree-card" key={child.id} onClick={() => setSelected(child)}><Building2 size={17}/><b>{child.title}</b><small>{child.subtitle || "عرض الأعضاء"}</small><ChevronLeft size={15}/></button>)}</div></div>}
    </div>
    {selected && <div className="detail-panel"><div className="detail-head"><div><span className="eyebrow">MEMBERS DIRECTORY</span><h2>{selected.title}</h2></div><button className="icon-close" onClick={() => setSelected(null)} aria-label="إغلاق"><X size={18}/></button></div><div className="people-list">{(selected.people || []).map((p, i) => <div className="person-row" key={i}><span className="person-avatar">{i + 1}</span><span>{p}</span></div>)}</div><p className="hint">الأسماء والمناصب الموضوعة بصيغة «يضاف الاسم» حقول أولية قابلة للتعبئة، ولم تتم إضافة أسماء غير مؤكدة.</p></div>}
  </div>;
}

function Reviews({ hrOnly = false }: { hrOnly?: boolean }) {
  const [entity, setEntity] = useState("الجامعات");
  const [month, setMonth] = useState("ديسمبر 2026");
  return <div className="module"><div className="module-head"><div><span className="eyebrow">{hrOnly ? "HR TEAM PERFORMANCE" : "PERFORMANCE & REPORTING"}</span><h1>{hrOnly ? "تقييم أعضاء الموارد البشرية" : "التقييمات والتقارير"}</h1><p>{hrOnly ? "مساحة مخصصة لمتابعة وتقييم أعضاء HR." : "توزيع التقييمات حسب الجهة، مع حفظ الدرجات والملاحظات والتقارير الشهرية."}</p></div><span className="soft-pill"><ShieldCheck size={14}/> صلاحيات مقيّدة</span></div>
    <div className="permission-note"><LockKeyhole size={19}/><div><b>{hrOnly ? "الإدارة والتعديل لمسؤول HR فقط" : "كل مسؤول HR يقيّم الجهة المخصصة له فقط"}</b><p>{hrOnly ? "أنت وحدك تستطيع إضافة تقييمات أعضاء HR أو تعديلها؛ بقية المستخدمين للعرض فقط." : "يُسند لكل مسؤول HR نطاق واضح، ولا يمكنه تقييم أعضاء خارج الجهة المسندة إليه."}</p></div></div>
    <div className="filter-row"><label>الجهة<select value={entity} onChange={e => setEntity(e.target.value)}><option>الجامعات</option><option>اللجان</option><option>الشؤون التطوعية</option><option>العلاقات</option><option>الإعلام</option><option>أعضاء HR</option></select></label><label>دورة التقييم<select value={month} onChange={e => setMonth(e.target.value)}><option>ديسمبر 2026</option><option>نوفمبر 2026</option><option>أكتوبر 2026</option></select></label></div>
    <div className="empty-state"><ClipboardList size={29}/><b>لم تتم إضافة تقييمات بعد</b><p>ستظهر هنا سجلات التقييم، اسم المقيّم، العضو، الجهة، المعايير، الدرجات، الملاحظات والتاريخ.</p><span className="soft-pill">واجهة أولية — بانتظار قاعدة البيانات</span></div>
    <div className="allocation-grid"><div><b>14</b><span>مسؤول HR للجامعات</span></div><div><b>1</b><span>مسؤول HR للجان الثلاث</span></div><div><b>1</b><span>مسؤول HR للشؤون التطوعية</span></div><div><b>1</b><span>مسؤول HR للعلاقات</span></div><div><b>1</b><span>مسؤول HR للإعلام</span></div></div>
  </div>;
}

function Creative() {
  const [kind, setKind] = useState("اقتراح أو فكرة");
  const [title, setTitle] = useState("");
  const [body, setBody] = useState("");
  const [sent, setSent] = useState(false);
  return <div className="module"><div className="module-head"><div><span className="eyebrow">CREATIVE SPACE</span><h1>القسم الإبداعي</h1><p>مساحة آمنة لتقديم الأفكار والمقترحات والمبادرات وملاحظات التطوير.</p></div><span className="soft-pill"><Lightbulb size={14}/> مشاركة الفريق</span></div>
    <div className="creative-layout"><section className="form-panel"><div className="panel-title"><div><h2>إرسال مشاركة جديدة</h2><p>جميع أعضاء الفريق يمكنهم الكتابة والإرسال.</p></div><Send size={19}/></div>
      {sent ? <div className="success-state"><CheckCircle2 size={28}/><b>تم تجهيز المشاركة في النموذج التجريبي</b><p>لن تُحفظ المشاركة فعلياً قبل ربط قاعدة البيانات.</p><button className="primary-btn" onClick={() => {setSent(false);setTitle("");setBody("");}}>إضافة مشاركة أخرى</button></div> : <><label>نوع المشاركة<select value={kind} onChange={e => setKind(e.target.value)}><option>اقتراح أو فكرة</option><option>شكوى</option><option>خطة أو مبادرة</option><option>ملاحظة أو توصية</option></select></label><label>عنوان المشاركة<input value={title} onChange={e => setTitle(e.target.value)} placeholder="اكتب عنواناً واضحاً"/></label><label>التفاصيل<textarea value={body} onChange={e => setBody(e.target.value)} rows={5} placeholder="اكتب مشاركتك بالتفصيل..."/></label><button className="primary-btn" disabled={!title.trim() || !body.trim()} onClick={() => setSent(true)}><Send size={16}/> إرسال المشاركة</button></>}
    </section><aside className="privacy-panel"><div className="privacy-icon"><LockKeyhole size={23}/></div><h2>خصوصية المشاركات</h2><p>الكتابة متاحة لجميع أعضاء الفريق، لكن الاطلاع على محتوى المشاركات محصور بمسؤول الموارد البشرية ونائبيه الاثنين فقط.</p><div className="privacy-line"><Eye size={17}/><span><b>المسموح لهم بالمشاهدة</b><small>مسؤول HR + النائبان</small></span></div><div className="privacy-line"><EyeOff size={17}/><span><b>بقية أعضاء الفريق</b><small>إرسال المشاركات فقط، دون الاطلاع على المحتوى</small></span></div><div className="privacy-warning">سيتم فرض هذه الخصوصية من خلال صلاحيات قاعدة البيانات والـ Backend، وليس الواجهة وحدها.</div></aside></div>
  </div>;
}

export default function Home() {
  const [active, setActive] = useState<Area>("structure");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const current = nav.find(n => n.id === active)!;
  const Icon = current.icon;
  return <div className="app-shell">
    {sidebarOpen && <button className="mobile-scrim" onClick={() => setSidebarOpen(false)} aria-label="إغلاق القائمة"/>}
    <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}><div className="brand"><div className="brand-symbol">R</div><div><b>RBCs <span>TEAM</span></b><small>HUMAN RESOURCES</small></div><button className="close-sidebar" onClick={() => setSidebarOpen(false)}><X size={18}/></button></div><div className="workspace-label">إدارة الفريق</div><nav className="nav-list">{nav.map(item => {const I = item.icon;return <button key={item.id} className={`nav-link ${active === item.id ? "selected" : ""}`} onClick={() => {setActive(item.id);setSidebarOpen(false);}}><I size={18}/><span>{item.title}</span>{active === item.id && <i/>}</button>;})}</nav><div className="sidebar-bottom"><div className="help-card"><ShieldCheck size={18}/><div><b>مساحة إدارية خاصة</b><small>RBCs Team · HR</small></div></div><div className="profile"><div className="avatar">HR</div><div><b>إدارة الموارد البشرية</b><small>مسؤول HR ونائباه</small></div></div></div></aside>
    <main className="main-area"><header className="topbar"><div className="topbar-start"><button className="menu-button" onClick={() => setSidebarOpen(true)}><Menu size={21}/></button><div className="breadcrumb">RBCs Team <ChevronLeft size={14}/><b>{current.title}</b></div></div><div className="topbar-actions"><div className="search-box"><Search size={16}/> ابحث في النظام</div><button className="icon-button" aria-label="الإشعارات"><Bell size={19}/></button><div className="top-avatar">HR</div></div></header><div className="page-content">
      {active === "structure" && <Structure/>}
      {active === "reviews" && <Reviews/>}
      {active === "hr-reviews" && <Reviews hrOnly/>}
      {active === "creative" && <Creative/>}
    </div><footer>RBCs Team <span>•</span> Human Resources Management <span>•</span> 2026</footer></main>
  </div>;
}
