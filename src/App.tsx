import { useState } from 'react';
import { Activity, ArrowDownLeft, ArrowUpLeft, Bell, ChartNoAxesCombined, CircleHelp, CreditCard, LayoutDashboard, Menu, Plus, Settings, ShieldCheck, Wallet, X } from 'lucide-react';
import { toman } from './lib/format';

type Page = 'dashboard' | 'transactions' | 'accounts' | 'budgets' | 'debts' | 'goals' | 'reports' | 'settings';
const nav: {id: Page; label: string; icon: typeof LayoutDashboard}[] = [
  {id:'dashboard',label:'داشبورد',icon:LayoutDashboard},{id:'transactions',label:'تراکنش‌ها',icon:Activity},{id:'accounts',label:'حساب‌های من',icon:Wallet},{id:'budgets',label:'بودجه‌بندی',icon:ChartNoAxesCombined},{id:'debts',label:'بدهی و طلب',icon:CreditCard},{id:'goals',label:'اهداف پس‌انداز',icon:ShieldCheck},{id:'reports',label:'گزارش‌ها',icon:ChartNoAxesCombined},{id:'settings',label:'تنظیمات',icon:Settings}
];
const titles: Record<Page,string> = {dashboard:'نمای کلی',transactions:'تراکنش‌ها',accounts:'حساب‌های من',budgets:'بودجه‌بندی',debts:'بدهی و طلب',goals:'اهداف پس‌انداز',reports:'گزارش‌های مالی',settings:'تنظیمات'};

export default function App(){
  const [page,setPage]=useState<Page>('dashboard'); const [menu,setMenu]=useState(false); const [hidden,setHidden]=useState(false);
  const mask=(n:number)=>hidden?'••••••':toman(n);
  return <div className="app-shell">
    <aside className={`sidebar ${menu?'open':''}`}>
      <div className="brand"><div className="brand-mark">ح</div><div><strong>حساب‌یار</strong><small>مدیریت مالی شخصی</small></div><button className="close-menu" onClick={()=>setMenu(false)} aria-label="بستن منو"><X size={20}/></button></div>
      <div className="nav-caption">فضای مالی</div><nav>{nav.map(item=>{const Icon=item.icon;return <button key={item.id} className={`nav-item ${page===item.id?'active':''}`} onClick={()=>{setPage(item.id);setMenu(false)}}><Icon size={19}/><span>{item.label}</span></button>})}</nav>
      <div className="sidebar-bottom"><div className="privacy-note"><ShieldCheck size={18}/><span>اطلاعات مالی روی دستگاه شما نگهداری می‌شود.</span></div><small>نسخه ۰.۱.۰ · حساب‌یار</small></div>
    </aside>
    {menu&&<button className="scrim" onClick={()=>setMenu(false)} aria-label="بستن منو"/>}
    <main className="main-area">
      <header className="topbar"><div className="topbar-title"><button className="menu-button" onClick={()=>setMenu(true)} aria-label="باز کردن منو"><Menu/></button><div><span className="eyebrow">فضای شخصی شما</span><h1>{titles[page]}</h1></div></div><div className="top-actions"><span className="today">امروز · {new Intl.DateTimeFormat('fa-IR',{dateStyle:'long'}).format(new Date())}</span><button className="icon-button" onClick={()=>setHidden(v=>!v)} title={hidden?'نمایش موجودی':'مخفی کردن موجودی'}><ShieldCheck size={19}/></button><button className="icon-button" title="اعلان‌ها"><Bell size={19}/></button><div className="avatar">ح</div></div></header>
      {page==='dashboard'?<section className="content">
        <div className="welcome-row"><div><h2>سلام، خوش آمدید</h2><p>وضعیت مالی شما در یک نگاه</p></div><button className="primary-button" onClick={()=>setPage('transactions')}><Plus size={18}/> ثبت تراکنش</button></div>
        <div className="summary-grid">
          <article className="balance-card"><div className="card-top"><span>موجودی کل</span><span className="card-icon"><Wallet size={19}/></span></div><strong className="balance-value">{mask(48250000)}</strong><div className="balance-foot"><span>مجموع حساب‌های شما</span><span className="trend">به‌روز</span></div></article>
          <article className="metric-card"><div className="metric-head"><span>درآمد این ماه</span><span className="metric-icon income"><ArrowDownLeft size={19}/></span></div><strong>{mask(32500000)}</strong><small>از ابتدای ماه جاری</small></article>
          <article className="metric-card"><div className="metric-head"><span>هزینه این ماه</span><span className="metric-icon expense"><ArrowUpLeft size={19}/></span></div><strong>{mask(18750000)}</strong><small>از ابتدای ماه جاری</small></article>
          <article className="metric-card"><div className="metric-head"><span>پس‌انداز این ماه</span><span className="metric-icon saving"><ShieldCheck size={19}/></span></div><strong>{mask(13750000)}</strong><small>درآمد منهای هزینه</small></article>
        </div>
        <div className="dashboard-grid"><article className="panel chart-panel"><div className="panel-heading"><div><h3>جریان مالی</h3><p>مرور درآمد و هزینه در ماه جاری</p></div><span className="period-chip">ماه جاری</span></div><div className="chart-placeholder"><div className="chart-lines"><i/><i/><i/><i/></div><div className="chart-bars">{[42,66,50,78,58,88,64,74,48,82,60,92].map((h,i)=><div className="bar-pair" key={i}><span style={{height:`${h}%`}}/><span style={{height:`${Math.max(14,h-27)}%`}}/></div>)}</div><div className="chart-labels"><span>هفته اول</span><span>هفته دوم</span><span>هفته سوم</span><span>هفته چهارم</span></div></div><div className="legend"><span><i className="dot income-dot"/> درآمد</span><span><i className="dot expense-dot"/> هزینه</span></div></article>
          <article className="panel budget-panel"><div className="panel-heading"><div><h3>وضعیت بودجه</h3><p>مصرف بودجه ماهانه</p></div><button className="text-button" onClick={()=>setPage('budgets')}>مشاهده همه</button></div><div className="budget-total"><strong>{mask(18750000)}</strong><span>از {mask(30000000)}</span></div><div className="progress-track"><div className="progress-fill"/></div><div className="budget-foot"><span>۶۲٪ مصرف شده</span><b>۱۱٬۲۵۰٬۰۰۰ تومان باقی‌مانده</b></div><div className="budget-hint"><ShieldCheck size={17}/> هزینه‌ها در محدوده بودجه هستند.</div></article></div>
        <article className="panel recent-panel"><div className="panel-heading"><div><h3>تراکنش‌های اخیر</h3><p>آخرین تغییرات حساب‌های شما</p></div><button className="text-button" onClick={()=>setPage('transactions')}>همه تراکنش‌ها</button></div><div className="empty-state"><div className="empty-icon"><Activity size={23}/></div><strong>هنوز تراکنشی ثبت نشده است</strong><p>با ثبت اولین درآمد یا هزینه، فعالیت‌های مالی شما اینجا نمایش داده می‌شود.</p><button className="secondary-button" onClick={()=>setPage('transactions')}><Plus size={16}/> افزودن تراکنش</button></div></article>
      </section>:<section className="content"><div className="placeholder-page"><div className="placeholder-icon"><CircleHelp size={28}/></div><h2>بخش {titles[page]}</h2><p>زیرساخت و پوسته این بخش آماده است و قابلیت‌های آن در مراحل بعدی توسعه اضافه می‌شود.</p><button className="secondary-button" onClick={()=>setPage('dashboard')}>بازگشت به داشبورد</button></div></section>}
      <footer className="footer"><span>حساب‌یار · مدیریت مالی خصوصی</span><span>اطلاعات شما فقط روی همین دستگاه ذخیره خواهد شد.</span></footer>
    </main>
    <nav className="mobile-nav">{nav.slice(0,5).map(item=>{const Icon=item.icon;return <button key={item.id} className={page===item.id?'selected':''} onClick={()=>setPage(item.id)}><Icon size={19}/><span>{item.label}</span></button>})}</nav>
  </div>
}
