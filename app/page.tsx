"use client";

import { useState } from "react";
import {
  Activity, ArrowDownLeft, ArrowUpLeft, Bell, BriefcaseBusiness, Building2,
  CalendarDays, ChartNoAxesCombined, ChevronLeft, CircleHelp, ClipboardCheck,
  FileBarChart, GitBranch, LayoutDashboard, Menu, Search, Settings, ShieldCheck,
  UserPlus, Users, X
} from "lucide-react";

type Section = "dashboard" | "structure" | "members" | "recruitment" | "evaluation" | "reports" | "settings";

const navItems: { id: Section; label: string; icon: typeof LayoutDashboard }[] = [
  { id: "dashboard", label: "الرئيسية", icon: LayoutDashboard },
  { id: "structure", label: "الهيكل التنظيمي", icon: GitBranch },
  { id: "members", label: "إدارة الأعضاء", icon: Users },
  { id: "recruitment", label: "الاستقطاب والتعيين", icon: UserPlus },
  { id: "evaluation", label: "تقييم الأداء", icon: ClipboardCheck },
  { id: "reports", label: "التقارير والتحليلات", icon: FileBarChart },
  { id: "settings", label: "الإعدادات والصلاحيات", icon: Settings },
];

const activity = [
  { title: "مساحة مخصصة لمتابعة آخر تحديثات القسم", detail: "ستظهر هنا التعيينات والتحديثات والأنشطة الأخيرة", time: "بانتظار ربط البيانات" },
  { title: "التقييم الشهري", detail: "إدارة دورات التقييم ومتابعة إنجازها", time: "قريباً" },
  { title: "الهيكل التنظيمي", detail: "عرض الجامعات واللجان والأقسام ومسؤوليها", time: "قريباً" },
];

function Dashboard() {
  return (
    <>
      <div className="welcome">
        <div>
          <div className="eyebrow">مساحة العمل الإدارية</div>
          <h1>مرحباً بك في إدارة الموارد البشرية</h1>
          <p>من هنا تبدأ إدارة الفريق، متابعة الأداء، وتنظيم العمل عبر الجامعات والأقسام.</p>
        </div>
        <div className="welcome-mark"><ShieldCheck size={34} strokeWidth={1.5} /></div>
      </div>

      <div className="stats-grid">
        <article className="stat-card">
          <div className="stat-top"><span>الجامعات</span><span className="stat-icon blue"><Building2 size={19}/></span></div>
          <div className="stat-value">14</div>
          <div className="stat-note">ضمن نطاق متابعة الموارد البشرية</div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>اللجان</span><span className="stat-icon violet"><BriefcaseBusiness size={19}/></span></div>
          <div className="stat-value">3</div>
          <div className="stat-note">اللجان الرئيسية</div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>دورة التقييم</span><span className="stat-icon green"><ClipboardCheck size={19}/></span></div>
          <div className="stat-value">شهري</div>
          <div className="stat-note">نظام تقييم دوري للأعضاء</div>
        </article>
        <article className="stat-card">
          <div className="stat-top"><span>حالة النظام</span><span className="stat-icon amber"><Activity size={19}/></span></div>
          <div className="stat-value status-value"><i/> قيد الإعداد</div>
          <div className="stat-note">سيتم تفعيل البيانات والصلاحيات تدريجياً</div>
        </article>
      </div>

      <div className="content-grid">
        <section className="panel main-panel">
          <div className="panel-heading">
            <div><h2>نظرة عامة</h2><p>المساحات الأساسية لإدارة الموارد البشرية</p></div>
            <span className="subtle-tag">الإصدار الأول</span>
          </div>
          <div className="quick-grid">
            <div className="quick-item"><span className="quick-icon"><GitBranch size={20}/></span><div><b>الهيكل التنظيمي</b><small>استعراض التسلسل الإداري</small></div><ChevronLeft size={17}/></div>
            <div className="quick-item"><span className="quick-icon"><Users size={20}/></span><div><b>ملفات الأعضاء</b><small>بيانات ومسؤوليات الفريق</small></div><ChevronLeft size={17}/></div>
            <div className="quick-item"><span className="quick-icon"><ClipboardCheck size={20}/></span><div><b>تقييم الأداء</b><small>معايير ونتائج وملاحظات</small></div><ChevronLeft size={17}/></div>
            <div className="quick-item"><span className="quick-icon"><ChartNoAxesCombined size={20}/></span><div><b>التقارير</b><small>متابعة الأداء والمؤشرات</small></div><ChevronLeft size={17}/></div>
          </div>
        </section>
        <section className="panel activity-panel">
          <div className="panel-heading"><div><h2>آخر المستجدات</h2><p>متابعة نشاط النظام</p></div><span className="activity-dot"/></div>
          <div className="activity-list">
            {activity.map((item) => <div className="activity-item" key={item.title}><span className="activity-line"/><div><b>{item.title}</b><p>{item.detail}</p><small>{item.time}</small></div></div>)}
          </div>
        </section>
      </div>
      <section className="panel roadmap">
        <div className="panel-heading"><div><h2>مراحل بناء النظام</h2><p>سيتم تطوير الوحدات وربطها تدريجياً</p></div><span className="subtle-tag">خارطة الطريق</span></div>
        <div className="roadmap-steps">
          <div className="roadmap-step active"><span>01</span><b>الواجهة الأساسية</b><small>قيد التنفيذ</small></div>
          <div className="roadmap-step"><span>02</span><b>الهيكل والأعضاء</b><small>المرحلة التالية</small></div>
          <div className="roadmap-step"><span>03</span><b>الحسابات والصلاحيات</b><small>لاحقاً</small></div>
          <div className="roadmap-step"><span>04</span><b>التقييم والتقارير</b><small>لاحقاً</small></div>
        </div>
      </section>
    </>
  );
}

function Placeholder({ section }: { section: Section }) {
  const item = navItems.find((n) => n.id === section)!;
  const Icon = item.icon;
  const descriptions: Record<Section, string> = {
    dashboard: "", structure: "سيكون الهيكل تفاعلياً: تختار القسم أو الجامعة لتظهر الوحدات والأعضاء التابعون لها.",
    members: "ملف موحد لكل عضو يتضمن بياناته، جامعته أو قسمه، منصبه، وحالة عضويته.",
    recruitment: "إدارة طلبات الانضمام، المقابلات، معايير الاختيار، والشواغر في الجامعات والأقسام.",
    evaluation: "دورات تقييم شهرية بمعايير واضحة، درجات، ملاحظات، وخطط تطوير للأعضاء.",
    reports: "تقارير دورية قابلة للتصفية حسب الجامعة أو اللجنة أو القسم أو فترة التقييم.",
    settings: "إدارة الحسابات والأدوار والصلاحيات، بحيث يرى كل مستخدم ما تسمح به مسؤوليته.",
  };
  return <section className="placeholder panel"><span className="placeholder-icon"><Icon size={28}/></span><div className="eyebrow">وحدة ضمن النظام</div><h1>{item.label}</h1><p>{descriptions[section]}</p><span className="subtle-tag">سيتم تطوير هذه الوحدة في المرحلة القادمة</span></section>;
}

export default function Home() {
  const [section, setSection] = useState<Section>("dashboard");
  const [sidebarOpen, setSidebarOpen] = useState(false);
  const active = navItems.find((item) => item.id === section)!;

  return (
    <div className="app-shell">
      {sidebarOpen && <button className="mobile-scrim" aria-label="إغلاق القائمة" onClick={() => setSidebarOpen(false)} />}
      <aside className={`sidebar ${sidebarOpen ? "sidebar-open" : ""}`}>
        <div className="brand"><div className="brand-symbol">R</div><div><b>RBCs <span>TEAM</span></b><small>HUMAN RESOURCES</small></div><button className="close-sidebar" onClick={() => setSidebarOpen(false)} aria-label="إغلاق"><X size={18}/></button></div>
        <div className="workspace-label">مساحة العمل</div>
        <nav className="nav-list">
          {navItems.map((item) => { const Icon = item.icon; return <button key={item.id} className={`nav-link ${section === item.id ? "selected" : ""}`} onClick={() => { setSection(item.id); setSidebarOpen(false); }}><Icon size={18}/><span>{item.label}</span>{section === item.id && <i/>}</button>; })}
        </nav>
        <div className="sidebar-bottom"><div className="help-card"><CircleHelp size={18}/><div><b>تحتاج إلى مساعدة؟</b><small>مساحة الدعم ستتوفر لاحقاً</small></div></div><div className="profile"><div className="avatar">HR</div><div><b>إدارة الموارد البشرية</b><small>مساحة الإدارة</small></div><Settings size={17}/></div></div>
      </aside>

      <main className="main-area">
        <header className="topbar">
          <div className="topbar-start"><button className="menu-button" onClick={() => setSidebarOpen(true)} aria-label="فتح القائمة"><Menu size={21}/></button><div className="breadcrumb">RBCs Team <ChevronLeft size={14}/> <b>{active.label}</b></div></div>
          <div className="topbar-actions"><div className="search-box"><Search size={16}/><span>ابحث في النظام</span><kbd>⌘ K</kbd></div><button className="icon-button" aria-label="الإشعارات"><Bell size={19}/><i/></button><div className="top-avatar">HR</div></div>
        </header>
        <div className="page-content">{section === "dashboard" ? <Dashboard/> : <Placeholder section={section}/>}</div>
        <footer>RBCs Team <span>•</span> Human Resources Management <span>•</span> 2026</footer>
      </main>
    </div>
  );
}
