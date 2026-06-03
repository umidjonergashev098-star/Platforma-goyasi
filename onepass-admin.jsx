import { useState, useEffect, useRef } from "react";
import {
  LayoutDashboard, Users, Building2, Wallet, Megaphone,
  Headphones, Settings, LogOut, Bell, Search, Plus,
  Eye, EyeOff, CheckCircle, XCircle, Clock, CreditCard,
  Send, Trash2, Star, AlertCircle, QrCode, X,
  TrendingUp, ArrowDownLeft, BarChart3, DollarSign,
  Zap, Lock, Phone, Edit2, Check, Menu, Activity,
  Wifi, Radio, UserX, Cpu, ShieldOff
} from "lucide-react";
import {
  AreaChart, Area, XAxis, YAxis, Tooltip,
  ResponsiveContainer, BarChart, Bar, CartesianGrid
} from "recharts";

/* ═══════════════════════════════════════════
   DESIGN TOKENS
═══════════════════════════════════════════ */
const T = {
  bg:          "#07071A",
  sidebar:     "#090918",
  gold:        "#C9A84C",
  goldLight:   "#E0C06A",
  goldBg:      "rgba(201,168,76,0.08)",
  goldBorder:  "rgba(201,168,76,0.18)",
  goldActive:  "rgba(201,168,76,0.30)",
  muted:       "#6868A0",
  text:        "#DDDDF8",
  textDim:     "#8888B8",
  green:       "#4CB87A",
  greenBg:     "rgba(76,184,122,0.10)",
  red:         "#D95555",
  redBg:       "rgba(217,85,85,0.10)",
  orange:      "#D08040",
  orangeBg:    "rgba(208,128,64,0.10)",
  blue:        "#4A8FD9",
  blueBg:      "rgba(74,143,217,0.10)",
};
const gls = {
  background:          "rgba(18,18,42,0.65)",
  backdropFilter:      "blur(24px)",
  WebkitBackdropFilter:"blur(24px)",
  border:              `1px solid ${T.goldBorder}`,
  borderRadius:        "16px",
};
const card = (extra={}) => ({ ...gls, padding:"24px", ...extra });

/* ═══════════════════════════════════════════
   MOCK DATA
═══════════════════════════════════════════ */
const CHART = [
  {m:"Yan",c:1.2,b:2.4},{m:"Fev",c:1.8,b:3.1},
  {m:"Mar",c:2.4,b:2.8},{m:"Apr",c:2.1,b:3.6},
  {m:"May",c:3.2,b:4.2},{m:"Iyn",c:2.8,b:3.9},
  {m:"Iyl",c:4.1,b:5.2},{m:"Avg",c:3.7,b:4.8},
];
const QR_CHART = [
  {d:"Du",v:142},{d:"Se",v:98},{d:"Ch",v:215},
  {d:"Pa",v:178},{d:"Ju",v:324},{d:"Sh",v:289},{d:"Ya",v:87},
];
const USERS_D = [
  {id:1,name:"Alisher Karimov",    phone:"+998 90 123 45 67",plan:"Premium",  st:"active", date:"15.01.24",paid:"49 000"},
  {id:2,name:"Dilnoza Yusupova",   phone:"+998 91 123 45 67",plan:"VIP",      st:"active", date:"20.02.24",paid:"99 000"},
  {id:3,name:"Jasur Toshmatov",    phone:"+998 90 111 11 11",plan:"Standart", st:"blocked",date:"01.03.24",paid:"29 000"},
  {id:4,name:"Malika Rahimova",    phone:"+998 90 123 45 89",plan:"Exclusive",st:"active", date:"05.01.24",paid:"199 000"},
  {id:5,name:"Bobur Nazarov",      phone:"+998 91 234 56 78",plan:"Premium",  st:"active", date:"10.03.24",paid:"49 000"},
  {id:6,name:"Sarvinoz Ergasheva", phone:"+998 93 456 78 90",plan:"VIP",      st:"active", date:"12.04.24",paid:"99 000"},
  {id:7,name:"Ozodbek Mirzayev",   phone:"+998 94 567 89 01",plan:"Standart", st:"active", date:"22.04.24",paid:"29 000"},
  {id:8,name:"Kamola Xasanova",    phone:"+998 97 678 90 12",plan:"VIP",      st:"blocked",date:"03.05.24",paid:"99 000"},
];
const BIZ_D = [
  {id:1,name:"Baraka Cafe",    cat:"Kafe",    addr:"Markaziy ko'cha 45",st:"verified",rating:4.8,cust:234,fee:"350 000"},
  {id:2,name:"Style Salon",    cat:"Salon",   addr:"Yangi hayot 12",    st:"pending", rating:4.5,cust:156,fee:"200 000"},
  {id:3,name:"Medplus Klinika",cat:"Klinika", addr:"Darvoza 8",         st:"verified",rating:4.9,cust:512,fee:"500 000"},
  {id:4,name:"Fresh Market",   cat:"Do'kon",  addr:"Asaka ko'cha 23",   st:"verified",rating:4.2,cust:89, fee:"150 000"},
  {id:5,name:"FitZone Gym",    cat:"Sport",   addr:"Mustaqillik 67",    st:"rejected",rating:3.8,cust:67, fee:"200 000"},
  {id:6,name:"TasteHub",       cat:"Restoran",addr:"Navoi ko'cha 5",    st:"verified",rating:4.6,cust:312,fee:"400 000"},
];
const TXN_C = [
  {id:1,from:"Alisher Karimov",   amount:49000, type:"Premium obuna",  date:"01.06.24",st:"success"},
  {id:2,from:"Dilnoza Yusupova",  amount:99000, type:"VIP obuna",      date:"02.06.24",st:"success"},
  {id:3,from:"Malika Rahimova",   amount:199000,type:"Exclusive obuna",date:"03.06.24",st:"success"},
  {id:4,from:"Bobur Nazarov",     amount:49000, type:"Premium obuna",  date:"04.06.24",st:"pending"},
  {id:5,from:"Sarvinoz Ergasheva",amount:99000, type:"VIP obuna",      date:"05.06.24",st:"success"},
  {id:6,from:"Ozodbek Mirzayev",  amount:29000, type:"Standart obuna", date:"06.06.24",st:"success"},
];
const TXN_B = [
  {id:1,from:"Baraka Cafe",    amount:350000,type:"Reklama",      date:"01.06.24",st:"success"},
  {id:2,from:"Style Salon",    amount:200000,type:"Tarif to'lovi",date:"02.06.24",st:"success"},
  {id:3,from:"Medplus Klinika",amount:500000,type:"Reklama",      date:"03.06.24",st:"success"},
  {id:4,from:"Fresh Market",   amount:150000,type:"Tarif to'lovi",date:"04.06.24",st:"pending"},
  {id:5,from:"TasteHub",       amount:400000,type:"Reklama",      date:"05.06.24",st:"success"},
];
const TICKETS_D = [
  {id:1,user:"Alisher Karimov",  issue:"QR kod ishlamayapti",       pri:"high",  st:"open",    date:"03.06.24"},
  {id:2,user:"Dilnoza Yusupova", issue:"Obuna to'lanmadi",          pri:"high",  st:"resolved",date:"02.06.24"},
  {id:3,user:"Jasur Toshmatov",  issue:"Biznes profili ko'rinmaydi",pri:"medium",st:"open",    date:"04.06.24"},
  {id:4,user:"Bobur Nazarov",    issue:"Rasm yuklanmayapti",        pri:"low",   st:"open",    date:"05.06.24"},
  {id:5,user:"Malika Rahimova",  issue:"Statistika xato",           pri:"medium",st:"pending", date:"01.06.24"},
];
const CAMPAIGNS = [
  {id:1,name:"Yoz aksiyasi",     type:"Banner",views:"12,450",clicks:"1,234",ctr:"9.9%", st:"active",dates:"01–30 Iyn"},
  {id:2,name:"VIP taklif",       type:"Push",  views:"8,900", clicks:"920",  ctr:"10.3%",st:"active",dates:"15–25 Iyn"},
  {id:3,name:"Ramadan kampaniya",type:"Storis",views:"34,200",clicks:"2,100",ctr:"6.1%", st:"ended", dates:"11 Mar–09 Apr"},
  {id:4,name:"Yangi bizneslar",  type:"Banner",views:"—",     clicks:"—",    ctr:"—",    st:"pending",dates:"01–15 Iyl"},
];
const FEED_POOL = [
  {type:"qr", user:"Alisher K.",   biz:"Baraka Cafe",    msg:"QR skan muvaffaqiyatli",     ok:true},
  {type:"pay",user:"Dilnoza Y.",   biz:"",               msg:"VIP obuna to'landi +99 000",  ok:true},
  {type:"qr", user:"Malika R.",    biz:"Medplus Klinika",msg:"QR skan muvaffaqiyatli",     ok:true},
  {type:"err",user:"Jasur T.",     biz:"FitZone Gym",    msg:"Geo-xato — joylashuv mos emas",ok:false},
  {type:"pay",user:"Bobur N.",     biz:"",               msg:"Premium obuna +49 000",        ok:true},
  {type:"qr", user:"Sarvinoz E.",  biz:"TasteHub",       msg:"QR skan muvaffaqiyatli",     ok:true},
  {type:"err",user:"Kamola X.",    biz:"",               msg:"5x noto'g'ri parol urinishi", ok:false},
  {type:"qr", user:"Ozodbek M.",   biz:"Fresh Market",   msg:"QR skan muvaffaqiyatli",     ok:true},
  {type:"err",user:"Noma'lum",     biz:"",               msg:"Fraud urinish (89.233.x.x)",  ok:false},
  {type:"pay",user:"Sarvinoz E.",  biz:"",               msg:"VIP obuna yangilandi +99 000", ok:true},
  {type:"qr", user:"Alisher K.",   biz:"Style Salon",    msg:"QR skan muvaffaqiyatli",     ok:true},
  {type:"err",user:"Jasur T.",     biz:"",               msg:"VPN orqali kirish urinishi",  ok:false},
];
const ERROR_USERS = [
  {id:1,name:"Jasur Toshmatov",  phone:"+998 90 111 11 11",issue:"3x geo-xato",          count:3,last:"04.06.24 14:32",st:"blocked"},
  {id:2,name:"Kamola Xasanova",  phone:"+998 97 678 90 12",issue:"Noto'g'ri parol (5x)", count:5,last:"03.06.24 09:15",st:"blocked"},
  {id:3,name:"Noma'lum foyda.",  phone:"—",                issue:"Fraud urinish",         count:1,last:"05.06.24 22:47",st:"fraud"},
  {id:4,name:"Ozodbek Mirzayev", phone:"+998 94 567 89 01",issue:"VPN orqali kirish",    count:2,last:"05.06.24 18:03",st:"warning"},
];

/* ═══════════════════════════════════════════
   UTILS
═══════════════════════════════════════════ */
const num = (n) => Number(n).toLocaleString("ru-RU");
const maskCard = (n) => `**** **** **** ${String(n).slice(-4)}`;
const PLAN_COLOR = {Standart:T.muted,Premium:T.blue,VIP:T.gold,Exclusive:T.goldLight};
const STATUS_MAP = {
  active:   {label:"Faol",         bg:T.greenBg, color:T.green},
  blocked:  {label:"Bloklangan",   bg:T.redBg,   color:T.red},
  verified: {label:"Tasdiqlangan", bg:T.greenBg, color:T.green},
  pending:  {label:"Kutilmoqda",   bg:T.orangeBg,color:T.orange},
  rejected: {label:"Rad etilgan",  bg:T.redBg,   color:T.red},
  success:  {label:"Muvaffaqiyat", bg:T.greenBg, color:T.green},
  open:     {label:"Ochiq",        bg:T.redBg,   color:T.red},
  resolved: {label:"Yechildi",     bg:T.greenBg, color:T.green},
  ended:    {label:"Tugadi",       bg:T.redBg,   color:T.red},
  high:     {label:"Yuqori",       bg:T.redBg,   color:T.red},
  medium:   {label:"O'rta",        bg:T.orangeBg,color:T.orange},
  low:      {label:"Past",         bg:T.blueBg,  color:T.blue},
  fraud:    {label:"Fraud",        bg:T.redBg,   color:T.red},
  warning:  {label:"Ogohlantr.",   bg:T.orangeBg,color:T.orange},
};

function Badge({ v }) {
  const s = STATUS_MAP[v] || {label:v, bg:T.goldBg, color:T.gold};
  return (
    <span style={{background:s.bg,color:s.color,padding:"3px 10px",
      borderRadius:"20px",fontSize:"12px",fontWeight:700,whiteSpace:"nowrap"}}>
      {s.label}
    </span>
  );
}

function Input({ label, value, onChange, type="text", placeholder="" }) {
  return (
    <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
      {label && <label style={{color:T.muted,fontSize:"13px",fontWeight:600}}>{label}</label>}
      <input
        type={type} value={value} onChange={e=>onChange(e.target.value)}
        placeholder={placeholder}
        style={{background:"rgba(10,10,30,0.6)",border:`1px solid ${T.goldBorder}`,
          borderRadius:"10px",padding:"11px 14px",color:T.text,fontSize:"14px",
          outline:"none",width:"100%",boxSizing:"border-box"}}
      />
    </div>
  );
}

function Btn({ children, onClick, variant="gold", size="md", full=false }) {
  const V = {
    gold:   {background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,color:"#0A0A1A",border:"none"},
    ghost:  {background:"transparent",color:T.gold,border:`1px solid ${T.goldBorder}`},
    danger: {background:T.redBg,color:T.red,border:`1px solid rgba(217,85,85,0.3)`},
    success:{background:T.greenBg,color:T.green,border:`1px solid rgba(76,184,122,0.3)`},
    subtle: {background:"rgba(255,255,255,0.04)",color:T.text,border:`1px solid rgba(255,255,255,0.07)`},
  };
  const S = {sm:"6px 13px",md:"10px 20px",lg:"13px 28px"};
  return (
    <button onClick={onClick} style={{...V[variant],padding:S[size],borderRadius:"10px",
      fontWeight:700,fontSize:size==="sm"?"12px":"14px",cursor:"pointer",
      width:full?"100%":"auto",whiteSpace:"nowrap",display:"inline-flex",
      alignItems:"center",gap:"6px"}}>
      {children}
    </button>
  );
}

function StatCard({ icon:Icon, label, value, sub, color, trend }) {
  return (
    <div style={{...card(),position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"-20px",right:"-20px",width:"80px",height:"80px",
        borderRadius:"50%",background:`${color}12`}}/>
      <div style={{display:"flex",alignItems:"flex-start",justifyContent:"space-between"}}>
        <div style={{width:44,height:44,borderRadius:"12px",background:`${color}15`,
          border:`1px solid ${color}30`,display:"flex",alignItems:"center",justifyContent:"center"}}>
          <Icon size={20} color={color}/>
        </div>
        {trend!=null && (
          <span style={{color:trend>=0?T.green:T.red,fontSize:"12px",fontWeight:700}}>
            {trend>=0?"+":""}{trend}%
          </span>
        )}
      </div>
      <div style={{marginTop:"14px"}}>
        <div style={{color:T.muted,fontSize:"11px",fontWeight:700,letterSpacing:"0.8px",textTransform:"uppercase"}}>{label}</div>
        <div style={{color:T.text,fontSize:"24px",fontWeight:800,marginTop:"4px"}}>{value}</div>
        {sub && <div style={{color:T.muted,fontSize:"12px",marginTop:"4px"}}>{sub}</div>}
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SIDEBAR
═══════════════════════════════════════════ */
const NAV = [
  {id:"dashboard",  Icon:LayoutDashboard, label:"Dashboard",          live:false},
  {id:"monitoring", Icon:Activity,        label:"Real-time Monitor",  live:true},
  {id:"users",      Icon:Users,           label:"Foydalanuvchilar",   live:false},
  {id:"businesses", Icon:Building2,       label:"Bizneslar",          live:false},
  {id:"finance",    Icon:Wallet,          label:"Moliya & Hisoblar",  live:false},
  {id:"marketing",  Icon:Megaphone,       label:"Marketing",          live:false},
  {id:"callcenter", Icon:Headphones,      label:"Call Center",        live:false},
  {id:"settings",   Icon:Settings,        label:"Sozlamalar",         live:false},
];

function Sidebar({ page, setPage, onLogout, col }) {
  return (
    <div style={{width:col?"68px":"228px",minHeight:"100vh",background:T.sidebar,
      borderRight:`1px solid ${T.goldBorder}`,display:"flex",flexDirection:"column",
      transition:"width 0.25s",position:"sticky",top:0,flexShrink:0,zIndex:20}}>
      {/* Logo */}
      <div style={{padding:"22px 14px 18px",borderBottom:`1px solid ${T.goldBorder}`}}>
        <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
          <div style={{width:36,height:36,borderRadius:"10px",flexShrink:0,
            background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontWeight:900,fontSize:"15px",color:"#0A0A1A"}}>OP</div>
          {!col && (
            <div>
              <div style={{color:T.gold,fontWeight:800,fontSize:"13px",letterSpacing:"0.5px"}}>ONEPASS</div>
              <div style={{color:T.muted,fontSize:"11px"}}>NASIB Admin</div>
            </div>
          )}
        </div>
      </div>
      {/* Nav */}
      <nav style={{flex:1,padding:"10px 8px"}}>
        {NAV.map(({id,Icon,label,live}) => {
          const active = page===id;
          return (
            <div key={id} onClick={()=>setPage(id)} title={label}
              style={{display:"flex",alignItems:"center",gap:"10px",padding:"11px 12px",
                borderRadius:"10px",cursor:"pointer",marginBottom:"2px",
                background:active?T.goldBg:"transparent",
                borderLeft:active?`3px solid ${T.gold}`:"3px solid transparent"}}>
              <Icon size={18} color={active?T.gold:T.muted}/>
              {!col && (
                <span style={{color:active?T.gold:T.muted,fontWeight:active?700:500,
                  fontSize:"13.5px",flex:1}}>{label}</span>
              )}
              {!col && live && (
                <span style={{width:7,height:7,borderRadius:"50%",background:T.red,
                  flexShrink:0,display:"inline-block",
                  boxShadow:`0 0 6px ${T.red}`}}/>
              )}
            </div>
          );
        })}
      </nav>
      {/* Logout */}
      <div style={{padding:"10px 8px",borderTop:`1px solid ${T.goldBorder}`}}>
        <div onClick={onLogout}
          style={{display:"flex",alignItems:"center",gap:"10px",padding:"11px 12px",
            borderRadius:"10px",cursor:"pointer"}}>
          <LogOut size={18} color={T.red}/>
          {!col && <span style={{color:T.red,fontSize:"13.5px",fontWeight:600}}>Chiqish</span>}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   TOPBAR
═══════════════════════════════════════════ */
function TopBar({ title, subtitle, onToggle }) {
  return (
    <div style={{display:"flex",alignItems:"center",justifyContent:"space-between",
      padding:"16px 26px",borderBottom:`1px solid ${T.goldBorder}`,
      background:"rgba(7,7,26,0.85)",backdropFilter:"blur(12px)",
      position:"sticky",top:0,zIndex:10}}>
      <div style={{display:"flex",alignItems:"center",gap:"14px"}}>
        <button onClick={onToggle}
          style={{background:"transparent",border:"none",cursor:"pointer",padding:"4px"}}>
          <Menu size={20} color={T.muted}/>
        </button>
        <div>
          <div style={{color:T.text,fontWeight:700,fontSize:"17px"}}>{title}</div>
          {subtitle && <div style={{color:T.muted,fontSize:"12px"}}>{subtitle}</div>}
        </div>
      </div>
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(255,255,255,0.04)",
          border:`1px solid ${T.goldBorder}`,borderRadius:"10px",padding:"7px 13px"}}>
          <Search size={14} color={T.muted}/>
          <input placeholder="Qidirish..." style={{background:"transparent",border:"none",
            outline:"none",color:T.text,fontSize:"13px",width:"150px"}}/>
        </div>
        <div style={{width:36,height:36,borderRadius:"50%",background:T.goldBg,
          border:`1px solid ${T.goldBorder}`,display:"flex",alignItems:"center",
          justifyContent:"center",cursor:"pointer",position:"relative"}}>
          <Bell size={16} color={T.gold}/>
          <span style={{position:"absolute",top:"-2px",right:"-2px",width:8,height:8,
            background:T.red,borderRadius:"50%"}}/>
        </div>
        <div style={{display:"flex",alignItems:"center",gap:"8px",background:T.goldBg,
          border:`1px solid ${T.goldBorder}`,borderRadius:"10px",padding:"6px 12px",cursor:"pointer"}}>
          <div style={{width:28,height:28,borderRadius:"50%",
            background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontWeight:800,fontSize:"12px",color:"#0A0A1A"}}>A</div>
          <span style={{color:T.text,fontSize:"13px",fontWeight:600}}>Admin</span>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   DASHBOARD
═══════════════════════════════════════════ */
function Dashboard() {
  return (
    <div style={{padding:"26px",display:"flex",flexDirection:"column",gap:"22px"}}>
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"14px"}}>
        <StatCard icon={Users}       label="Foydalanuvchilar" value="4,821"  sub="Bu oy +234 yangi"   color={T.blue}   trend={12}/>
        <StatCard icon={Building2}   label="Bizneslar"        value="318"    sub="47 ta kutilmoqda"   color={T.gold}   trend={8}/>
        <StatCard icon={QrCode}      label="QR Skanlar"       value="12,450" sub="Bugun 1,234 ta"     color={T.green}  trend={21}/>
        <StatCard icon={DollarSign}  label="Umumiy daromad"   value="17.2M"  sub="UZS ushbu oy"       color={T.orange} trend={15}/>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"2fr 1fr",gap:"14px"}}>
        <div style={card()}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px"}}>
            <div>
              <div style={{color:T.text,fontWeight:700,fontSize:"15px"}}>Daromad dinamikasi</div>
              <div style={{color:T.muted,fontSize:"12px"}}>Mijozlar vs Bizneslar (mln UZS)</div>
            </div>
            <div style={{display:"flex",gap:"14px"}}>
              {[{c:T.gold,l:"Mijozlar"},{c:T.blue,l:"Bizneslar"}].map(x=>(
                <span key={x.l} style={{display:"flex",alignItems:"center",gap:"5px",fontSize:"12px",color:T.muted}}>
                  <span style={{width:8,height:8,borderRadius:"50%",background:x.c,display:"inline-block"}}/>
                  {x.l}
                </span>
              ))}
            </div>
          </div>
          <ResponsiveContainer width="100%" height={190}>
            <AreaChart data={CHART}>
              <defs>
                <linearGradient id="gc" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.gold} stopOpacity={0.25}/>
                  <stop offset="95%" stopColor={T.gold} stopOpacity={0}/>
                </linearGradient>
                <linearGradient id="gb" x1="0" y1="0" x2="0" y2="1">
                  <stop offset="5%" stopColor={T.blue} stopOpacity={0.2}/>
                  <stop offset="95%" stopColor={T.blue} stopOpacity={0}/>
                </linearGradient>
              </defs>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="m" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:"#1A1A2E",border:`1px solid ${T.goldBorder}`,borderRadius:"10px",color:T.text}}/>
              <Area type="monotone" dataKey="c" stroke={T.gold} fill="url(#gc)" strokeWidth={2} name="Mijozlar"/>
              <Area type="monotone" dataKey="b" stroke={T.blue} fill="url(#gb)" strokeWidth={2} name="Bizneslar"/>
            </AreaChart>
          </ResponsiveContainer>
        </div>
        <div style={card()}>
          <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"4px"}}>QR Skanlar</div>
          <div style={{color:T.muted,fontSize:"12px",marginBottom:"18px"}}>Haftalik statistika</div>
          <ResponsiveContainer width="100%" height={190}>
            <BarChart data={QR_CHART} barSize={13}>
              <CartesianGrid strokeDasharray="3 3" stroke="rgba(255,255,255,0.04)"/>
              <XAxis dataKey="d" tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <YAxis tick={{fill:T.muted,fontSize:11}} axisLine={false} tickLine={false}/>
              <Tooltip contentStyle={{background:"#1A1A2E",border:`1px solid ${T.goldBorder}`,borderRadius:"10px",color:T.text}}/>
              <Bar dataKey="v" fill={T.gold} radius={[4,4,0,0]} name="Skanlar"/>
            </BarChart>
          </ResponsiveContainer>
        </div>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"14px"}}>
        <div style={card()}>
          <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"14px"}}>So'nggi foydalanuvchilar</div>
          {USERS_D.slice(0,5).map(u=>(
            <div key={u.id} style={{display:"flex",alignItems:"center",gap:"10px",
              padding:"9px 0",borderBottom:`1px solid rgba(255,255,255,0.04)`}}>
              <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,background:T.goldBg,
                border:`1px solid ${T.goldBorder}`,display:"flex",alignItems:"center",
                justifyContent:"center",fontWeight:700,fontSize:"13px",color:T.gold}}>{u.name[0]}</div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{color:T.text,fontSize:"13px",fontWeight:600,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{u.name}</div>
                <div style={{color:T.muted,fontSize:"11px"}}>{u.phone}</div>
              </div>
              <span style={{color:PLAN_COLOR[u.plan]||T.muted,fontSize:"12px",fontWeight:700}}>{u.plan}</span>
            </div>
          ))}
        </div>
        <div style={card()}>
          <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"14px"}}>So'nggi tranzaksiyalar</div>
          {[...TXN_C.slice(0,3),...TXN_B.slice(0,2)].map((t,i)=>(
            <div key={i} style={{display:"flex",alignItems:"center",gap:"10px",
              padding:"9px 0",borderBottom:`1px solid rgba(255,255,255,0.04)`}}>
              <div style={{width:34,height:34,borderRadius:"50%",flexShrink:0,
                background:T.greenBg,border:"1px solid rgba(76,184,122,0.2)",
                display:"flex",alignItems:"center",justifyContent:"center"}}>
                <ArrowDownLeft size={15} color={T.green}/>
              </div>
              <div style={{flex:1,minWidth:0}}>
                <div style={{color:T.text,fontSize:"13px",fontWeight:600,
                  overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{t.from}</div>
                <div style={{color:T.muted,fontSize:"11px"}}>{t.type} · {t.date}</div>
              </div>
              <div style={{color:T.green,fontWeight:700,fontSize:"13px",whiteSpace:"nowrap"}}>
                +{num(t.amount)}
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MONITORING
═══════════════════════════════════════════ */
function QRVisual({ seed }) {
  const SIZE = 17;
  let s = seed;
  const rnd = () => { s=(s*1664525+1013904223)&0xffffffff; return (s>>>16)&1; };
  const cells = [];
  for (let r=0;r<SIZE;r++) for (let c=0;c<SIZE;c++) cells.push({r,c,v:rnd()});
  const corner = (r,c) => {
    const tl = r<=5 && c<=5;
    const tr = r<=5 && c>=SIZE-6;
    const bl = r>=SIZE-6 && c<=5;
    if (!tl&&!tr&&!bl) return -1;
    const lr = tl?r : tr?r : r-(SIZE-6);
    const lc = tl?c : tr?c-(SIZE-6) : c;
    const edge = lr===0||lr===5||lc===0||lc===5;
    const inner = lr>=2&&lr<=3&&lc>=2&&lc<=3;
    return (edge||inner)?1:0;
  };
  return (
    <div style={{padding:8,background:"#fff",borderRadius:8,display:"inline-block"}}>
      <div style={{display:"grid",gridTemplateColumns:`repeat(${SIZE},7px)`,gap:"1px"}}>
        {cells.map(({r,c,v},i)=>{
          const cv = corner(r,c);
          const fill = cv>=0 ? cv : v;
          return <div key={i} style={{width:7,height:7,background:fill?"#0A0A1A":"#fff",borderRadius:1}}/>;
        })}
      </div>
    </div>
  );
}

function MonitoringSection() {
  const getTime = () => new Date().toLocaleTimeString("uz-UZ",{hour:"2-digit",minute:"2-digit",second:"2-digit"});
  const [stats,setStats] = useState({online:234,scans:45,bizActive:89,errors:4});
  const [feed,setFeed] = useState(()=>
    FEED_POOL.slice(0,8).map((ev,i)=>({...ev,id:i,time:getTime()}))
  );
  const [qrTimer,setQrTimer] = useState(15);
  const [qrSeed,setQrSeed] = useState(42837);
  const [sessions,setSessions] = useState([
    {id:1,user:"Malika Rahimova",   biz:"Medplus Klinika",t:15},
    {id:2,user:"Sarvinoz Ergasheva",biz:"TasteHub",       t:11},
    {id:3,user:"Bobur Nazarov",     biz:"Baraka Cafe",    t:7},
  ]);
  const feedIdx = useRef(8);

  useEffect(()=>{
    const iv = setInterval(()=>{
      const ev = {...FEED_POOL[feedIdx.current % FEED_POOL.length],id:Date.now(),time:getTime()};
      feedIdx.current++;
      setFeed(prev=>[ev,...prev.slice(0,19)]);
      setStats(prev=>({
        online:Math.max(200,prev.online+(Math.random()>0.5?1:-1)),
        scans:prev.scans+(ev.type==="qr"?1:0),
        bizActive:prev.bizActive,
        errors:prev.errors+(!ev.ok?1:0),
      }));
    },2500);
    return ()=>clearInterval(iv);
  },[]);

  useEffect(()=>{
    const iv = setInterval(()=>{
      setQrTimer(prev=>{
        if (prev<=1){
          setQrSeed(Math.floor(Math.random()*99999)+1);
          setSessions(s=>s.map(x=>({...x,t:15})));
          return 15;
        }
        setSessions(s=>s.map(x=>({...x,t:Math.max(0,x.t-1)})));
        return prev-1;
      });
    },1000);
    return ()=>clearInterval(iv);
  },[]);

  const circ = 2*Math.PI*20;
  const pct  = qrTimer/15;

  return (
    <div style={{padding:"26px",display:"flex",flexDirection:"column",gap:"20px"}}>
      {/* Header */}
      <div style={{display:"flex",alignItems:"center",gap:"10px"}}>
        <span style={{width:9,height:9,borderRadius:"50%",background:T.red,
          display:"inline-block",boxShadow:`0 0 8px ${T.red}`}}/>
        <span style={{color:T.red,fontWeight:800,fontSize:"13px",letterSpacing:"1px"}}>JONLI KUZATUV</span>
        <span style={{color:T.muted,fontSize:"12px"}}>Barcha tizim jarayonlari real vaqtda</span>
      </div>

      {/* Stats */}
      <div style={{display:"grid",gridTemplateColumns:"repeat(4,1fr)",gap:"14px"}}>
        {[
          {Icon:Wifi,     label:"Onlayn foydalanuvchilar",val:stats.online,    color:T.green},
          {Icon:QrCode,   label:"QR skanlar (sessiya)",   val:stats.scans,     color:T.gold},
          {Icon:Building2,label:"Aktiv bizneslar",        val:stats.bizActive, color:T.blue},
          {Icon:ShieldOff,label:"Xato / Fraud",           val:stats.errors,    color:T.red},
        ].map(s=>(
          <div key={s.label} style={{...card(),display:"flex",alignItems:"center",gap:"14px"}}>
            <div style={{width:42,height:42,borderRadius:"11px",background:`${s.color}15`,
              border:`1px solid ${s.color}30`,display:"flex",alignItems:"center",
              justifyContent:"center",flexShrink:0}}>
              <s.Icon size={18} color={s.color}/>
            </div>
            <div>
              <div style={{color:T.muted,fontSize:"11px",fontWeight:700}}>{s.label}</div>
              <div style={{color:s.color,fontSize:"22px",fontWeight:800}}>{s.val}</div>
            </div>
          </div>
        ))}
      </div>

      {/* Feed + QR panel */}
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"18px"}}>
        {/* Live feed */}
        <div style={{...card({padding:0}),overflow:"hidden"}}>
          <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`,
            display:"flex",alignItems:"center",gap:"8px"}}>
            <span style={{width:7,height:7,borderRadius:"50%",background:T.red,display:"inline-block"}}/>
            <span style={{color:T.text,fontWeight:700,fontSize:"14px"}}>Jonli faoliyat lentasi</span>
          </div>
          <div style={{maxHeight:"360px",overflowY:"auto"}}>
            {feed.map((ev,i)=>(
              <div key={ev.id} style={{display:"flex",alignItems:"flex-start",gap:"10px",
                padding:"10px 18px",borderBottom:`1px solid rgba(255,255,255,0.04)`,
                background:i===0?"rgba(255,255,255,0.025)":"transparent"}}>
                <span style={{fontSize:"15px",flexShrink:0,marginTop:"1px"}}>
                  {ev.type==="qr"?"📱":ev.type==="pay"?"💳":"⚠️"}
                </span>
                <div style={{flex:1,minWidth:0}}>
                  <div style={{display:"flex",alignItems:"center",gap:"6px",flexWrap:"wrap"}}>
                    <span style={{color:ev.ok?T.text:T.red,fontWeight:600,fontSize:"13px"}}>{ev.user}</span>
                    {ev.biz && <span style={{color:T.muted,fontSize:"12px"}}>→ {ev.biz}</span>}
                    <span style={{marginLeft:"auto",color:ev.ok?T.green:T.red,fontSize:"11px",
                      fontWeight:700,background:ev.ok?T.greenBg:T.redBg,
                      padding:"1px 7px",borderRadius:"20px",flexShrink:0}}>
                      {ev.ok?"✓ OK":"✗ XATO"}
                    </span>
                  </div>
                  <div style={{color:T.muted,fontSize:"12px",marginTop:"2px"}}>{ev.msg}</div>
                </div>
                <span style={{color:T.muted,fontSize:"11px",flexShrink:0,fontFamily:"monospace"}}>{ev.time}</span>
              </div>
            ))}
          </div>
        </div>

        {/* Right column */}
        <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
          {/* QR Countdown */}
          <div style={card()}>
            <div style={{display:"flex",alignItems:"center",gap:"16px"}}>
              <div style={{position:"relative",width:64,height:64,flexShrink:0}}>
                <svg width="64" height="64" style={{transform:"rotate(-90deg)"}}>
                  <circle cx="32" cy="32" r="20" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="4"/>
                  <circle cx="32" cy="32" r="20" fill="none"
                    stroke={qrTimer<=5?T.red:T.gold} strokeWidth="4"
                    strokeDasharray={circ} strokeDashoffset={circ*(1-pct)}
                    strokeLinecap="round" style={{transition:"stroke-dashoffset 0.9s linear"}}/>
                </svg>
                <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",
                  justifyContent:"center",color:qrTimer<=5?T.red:T.gold,fontWeight:800,fontSize:"17px"}}>
                  {qrTimer}
                </div>
              </div>
              <div style={{flex:1}}>
                <div style={{color:T.text,fontWeight:700,fontSize:"14px"}}>QR Yangilanish</div>
                <div style={{color:T.muted,fontSize:"12px",marginBottom:"6px"}}>Har 15 soniyada yangi QR</div>
                <div style={{color:T.gold,fontSize:"11px",fontFamily:"monospace",
                  background:T.goldBg,padding:"3px 9px",borderRadius:"6px",display:"inline-block"}}>
                  #{qrSeed.toString(16).toUpperCase().padStart(5,"0")}
                </div>
              </div>
              <QRVisual seed={qrSeed}/>
            </div>
          </div>

          {/* Active sessions */}
          <div style={card()}>
            <div style={{color:T.text,fontWeight:700,fontSize:"14px",marginBottom:"14px",
              display:"flex",alignItems:"center",gap:"8px"}}>
              <Radio size={15} color={T.green}/> Aktiv QR Sessiyalar
            </div>
            {sessions.map(s=>{
              const sc=2*Math.PI*13;
              return (
                <div key={s.id} style={{display:"flex",alignItems:"center",gap:"10px",
                  padding:"10px 0",borderBottom:`1px solid rgba(255,255,255,0.04)`}}>
                  <div style={{width:32,height:32,borderRadius:"50%",background:T.goldBg,
                    border:`1px solid ${T.goldBorder}`,display:"flex",alignItems:"center",
                    justifyContent:"center",color:T.gold,fontWeight:700,fontSize:"12px",flexShrink:0}}>
                    {s.user[0]}
                  </div>
                  <div style={{flex:1,minWidth:0}}>
                    <div style={{color:T.text,fontSize:"13px",fontWeight:600,
                      overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{s.user}</div>
                    <div style={{color:T.muted,fontSize:"11px"}}>{s.biz}</div>
                  </div>
                  <div style={{position:"relative",width:34,height:34,flexShrink:0}}>
                    <svg width="34" height="34" style={{transform:"rotate(-90deg)"}}>
                      <circle cx="17" cy="17" r="13" fill="none" stroke="rgba(255,255,255,0.06)" strokeWidth="3"/>
                      <circle cx="17" cy="17" r="13" fill="none"
                        stroke={s.t<=5?T.red:T.green} strokeWidth="3"
                        strokeDasharray={sc} strokeDashoffset={sc*(1-s.t/15)}
                        strokeLinecap="round" style={{transition:"stroke-dashoffset 0.9s linear"}}/>
                    </svg>
                    <div style={{position:"absolute",inset:0,display:"flex",alignItems:"center",
                      justifyContent:"center",color:s.t<=5?T.red:T.green,fontWeight:800,fontSize:"11px"}}>
                      {s.t}
                    </div>
                  </div>
                </div>
              );
            })}
          </div>

          {/* System health */}
          <div style={card()}>
            <div style={{color:T.text,fontWeight:700,fontSize:"14px",marginBottom:"12px",
              display:"flex",alignItems:"center",gap:"8px"}}>
              <Cpu size={15} color={T.blue}/> Tizim holati
            </div>
            {[
              {label:"API Server",        val:"12ms"},
              {label:"Ma'lumotlar bazasi", val:"4ms"},
              {label:"QR Service",         val:"8ms"},
              {label:"To'lov servis",      val:"23ms"},
            ].map(h=>(
              <div key={h.label} style={{display:"flex",justifyContent:"space-between",
                alignItems:"center",padding:"7px 0",borderBottom:`1px solid rgba(255,255,255,0.04)`}}>
                <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                  <span style={{width:6,height:6,borderRadius:"50%",background:T.green,display:"inline-block"}}/>
                  <span style={{color:T.muted,fontSize:"12px"}}>{h.label}</span>
                </div>
                <span style={{color:T.green,fontSize:"12px",fontWeight:700,fontFamily:"monospace"}}>{h.val}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Error users */}
      <div style={{...card({padding:0}),overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`,
          display:"flex",alignItems:"center",gap:"8px"}}>
          <UserX size={15} color={T.red}/>
          <span style={{color:T.text,fontWeight:700,fontSize:"14px"}}>Xato / Fraud foydalanuvchilar</span>
          <span style={{marginLeft:"auto",background:T.redBg,color:T.red,padding:"2px 10px",
            borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{ERROR_USERS.length} ta</span>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:"700px"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Foydalanuvchi","Telefon","Muammo","Urinish","Oxirgi","Holat","Amal"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {ERROR_USERS.map((u,i)=>(
                <tr key={u.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}>
                  <td style={{padding:"12px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"12px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                      <div style={{width:30,height:30,borderRadius:"50%",background:T.redBg,
                        border:"1px solid rgba(217,85,85,0.2)",display:"flex",alignItems:"center",
                        justifyContent:"center",color:T.red,fontWeight:700,fontSize:"11px"}}>{u.name[0]}</div>
                      <span style={{color:T.text,fontSize:"13px",fontWeight:600}}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{padding:"12px 15px",color:T.muted,fontSize:"12px",fontFamily:"monospace"}}>{u.phone}</td>
                  <td style={{padding:"12px 15px",color:T.red,fontSize:"13px"}}>{u.issue}</td>
                  <td style={{padding:"12px 15px"}}>
                    <span style={{background:T.redBg,color:T.red,padding:"2px 9px",
                      borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{u.count}x</span>
                  </td>
                  <td style={{padding:"12px 15px",color:T.muted,fontSize:"12px",fontFamily:"monospace"}}>{u.last}</td>
                  <td style={{padding:"12px 15px"}}><Badge v={u.st}/></td>
                  <td style={{padding:"12px 15px"}}>
                    <Btn variant="subtle" size="sm"><Eye size={12}/> Ko'rish</Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   USERS
═══════════════════════════════════════════ */
function UsersSection() {
  const [users,setUsers] = useState(USERS_D);
  const [search,setSearch] = useState("");
  const filtered = users.filter(u=>
    u.name.toLowerCase().includes(search.toLowerCase())||u.phone.includes(search)
  );
  const toggle = (id) => setUsers(us=>us.map(u=>u.id===id?{...u,st:u.st==="active"?"blocked":"active"}:u));
  return (
    <div style={{padding:"26px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
        <div>
          <div style={{color:T.text,fontWeight:800,fontSize:"18px"}}>Foydalanuvchilar</div>
          <div style={{color:T.muted,fontSize:"13px"}}>{users.length} ta foydalanuvchi</div>
        </div>
        <Btn><Plus size={14}/> Qo'shish</Btn>
      </div>
      <div style={{...gls,padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(10,10,30,0.5)",
            border:`1px solid ${T.goldBorder}`,borderRadius:"10px",padding:"8px 13px",maxWidth:"300px"}}>
            <Search size={14} color={T.muted}/>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Ism yoki telefon..."
              style={{background:"transparent",border:"none",outline:"none",color:T.text,fontSize:"13px",width:"100%"}}/>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:"700px"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Ism","Telefon","Tarif","Holat","Sana","To'lov","Amal"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((u,i)=>(
                <tr key={u.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,168,76,0.03)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"9px"}}>
                      <div style={{width:32,height:32,borderRadius:"50%",background:T.goldBg,
                        border:`1px solid ${T.goldBorder}`,display:"flex",alignItems:"center",
                        justifyContent:"center",fontWeight:700,fontSize:"12px",color:T.gold,flexShrink:0}}>
                        {u.name[0]}
                      </div>
                      <span style={{color:T.text,fontSize:"13px",fontWeight:600}}>{u.name}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px",color:T.textDim,fontSize:"13px"}}>{u.phone}</td>
                  <td style={{padding:"13px 15px"}}>
                    <span style={{color:PLAN_COLOR[u.plan]||T.muted,fontWeight:700,fontSize:"12px",
                      background:`${PLAN_COLOR[u.plan]||T.muted}15`,padding:"3px 9px",borderRadius:"20px"}}>
                      {u.plan}
                    </span>
                  </td>
                  <td style={{padding:"13px 15px"}}><Badge v={u.st}/></td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px"}}>{u.date}</td>
                  <td style={{padding:"13px 15px",color:T.green,fontWeight:700,fontSize:"13px"}}>{u.paid} UZS</td>
                  <td style={{padding:"13px 15px"}}>
                    <Btn variant={u.st==="active"?"danger":"success"} size="sm" onClick={()=>toggle(u.id)}>
                      {u.st==="active"?<><XCircle size={12}/> Bloklash</>:<><CheckCircle size={12}/> Faollashtirish</>}
                    </Btn>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   BUSINESSES
═══════════════════════════════════════════ */
function BusinessesSection() {
  const [bizs,setBizs] = useState(BIZ_D);
  const [search,setSearch] = useState("");
  const filtered = bizs.filter(b=>
    b.name.toLowerCase().includes(search.toLowerCase())||
    b.cat.toLowerCase().includes(search.toLowerCase())
  );
  const setSt = (id,st) => setBizs(bs=>bs.map(b=>b.id===id?{...b,st}:b));
  return (
    <div style={{padding:"26px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
        <div>
          <div style={{color:T.text,fontWeight:800,fontSize:"18px"}}>Bizneslar</div>
          <div style={{color:T.muted,fontSize:"13px"}}>{bizs.filter(b=>b.st==="pending").length} ta moderatsiya kutmoqda</div>
        </div>
        <Btn><Plus size={14}/> Qo'shish</Btn>
      </div>
      <div style={{...gls,padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(10,10,30,0.5)",
            border:`1px solid ${T.goldBorder}`,borderRadius:"10px",padding:"8px 13px",maxWidth:"300px"}}>
            <Search size={14} color={T.muted}/>
            <input value={search} onChange={e=>setSearch(e.target.value)}
              placeholder="Biznes nomi yoki kategoriya..."
              style={{background:"transparent",border:"none",outline:"none",color:T.text,fontSize:"13px",width:"100%"}}/>
          </div>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:"800px"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Biznes","Kategoriya","Manzil","Holat","Reyting","Mijozlar","To'lov","Amal"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {filtered.map((b,i)=>(
                <tr key={b.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,168,76,0.03)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"9px"}}>
                      <div style={{width:34,height:34,borderRadius:"10px",background:T.goldBg,
                        border:`1px solid ${T.goldBorder}`,display:"flex",alignItems:"center",
                        justifyContent:"center",color:T.gold,fontWeight:700,fontSize:"13px"}}>{b.name[0]}</div>
                      <span style={{color:T.text,fontWeight:600,fontSize:"13px"}}>{b.name}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px"}}>{b.cat}</td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px",maxWidth:"130px",
                    overflow:"hidden",textOverflow:"ellipsis",whiteSpace:"nowrap"}}>{b.addr}</td>
                  <td style={{padding:"13px 15px"}}><Badge v={b.st}/></td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"4px"}}>
                      <Star size={12} color={T.gold} fill={T.gold}/>
                      <span style={{color:T.text,fontSize:"13px",fontWeight:600}}>{b.rating}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px",color:T.text,fontSize:"13px"}}>{b.cust}</td>
                  <td style={{padding:"13px 15px",color:T.green,fontWeight:700,fontSize:"13px"}}>{b.fee} UZS</td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",gap:"5px"}}>
                      {b.st==="pending"&&<>
                        <Btn variant="success" size="sm" onClick={()=>setSt(b.id,"verified")}><Check size={12}/>Tasdiqlash</Btn>
                        <Btn variant="danger"  size="sm" onClick={()=>setSt(b.id,"rejected")}><X size={12}/>Rad</Btn>
                      </>}
                      {b.st==="verified"&&<Btn variant="danger" size="sm" onClick={()=>setSt(b.id,"rejected")}><XCircle size={12}/>Bloklash</Btn>}
                      {b.st==="rejected"&&<Btn variant="success" size="sm" onClick={()=>setSt(b.id,"verified")}><CheckCircle size={12}/>Faollashtirish</Btn>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   FINANCE
═══════════════════════════════════════════ */
const CBAL = 4823000;
const BBAL = 12450000;

function FinanceSection() {
  const [tab,setTab]       = useState("accounts");
  const [showBal,setShowBal] = useState(true);
  const [cards,setCards]   = useState([
    {id:1,number:"4276400012341234",holder:"NASIB ADMIN",expiry:"12/27",primary:true},
    {id:2,number:"4149600056785678",holder:"NASIB ADMIN",expiry:"08/26",primary:false},
  ]);
  const [showAdd,setShowAdd] = useState(false);
  const [cForm,setCForm]   = useState({number:"",holder:"",expiry:""});
  const [wd,setWd]         = useState({from:"customer",cardId:"1",amount:""});
  const [wRes,setWRes]     = useState(null);

  const addCard = () => {
    const raw = cForm.number.replace(/\s/g,"");
    if (raw.length<16||!cForm.holder||!cForm.expiry) return;
    setCards(p=>[...p,{id:Date.now(),number:raw,holder:cForm.holder.toUpperCase(),expiry:cForm.expiry,primary:false}]);
    setCForm({number:"",holder:"",expiry:""});
    setShowAdd(false);
  };
  const delCard   = (id) => setCards(p=>p.filter(c=>c.id!==id));
  const setPrimary= (id) => setCards(p=>p.map(c=>({...c,primary:c.id===id})));
  const doWithdraw= () => {
    const amt=Number(wd.amount);
    if (!amt||amt<10000) return;
    if (amt>(wd.from==="customer"?CBAL:BBAL)){setWRes("error");setTimeout(()=>setWRes(null),3000);return;}
    const c=cards.find(x=>String(x.id)===String(wd.cardId));
    setWRes({amount:amt,card:c});
    setWd(p=>({...p,amount:""}));
    setTimeout(()=>setWRes(null),4000);
  };
  const fmtNum=(v)=>v.replace(/\D/g,"").slice(0,16).replace(/(.{4})/g,"$1 ").trim();
  const fmtExp=(v)=>{let r=v.replace(/\D/g,"").slice(0,4);if(r.length>=3)r=r.slice(0,2)+"/"+r.slice(2);return r;};

  const TABS=[
    {id:"accounts",label:"💳 Hisoblar & Yechish"},
    {id:"ctxn",    label:"👤 Mijozlar tranzaksiyalari"},
    {id:"btxn",    label:"🏢 Biznes tranzaksiyalari"},
    {id:"cards",   label:"🪪 Kartalarim"},
  ];

  return (
    <div style={{padding:"26px"}}>
      <div style={{marginBottom:"18px"}}>
        <div style={{color:T.text,fontWeight:800,fontSize:"18px"}}>Moliya & Hisoblar</div>
        <div style={{color:T.muted,fontSize:"13px"}}>Ichki hisoblar, kartalar va pul yechish</div>
      </div>
      <div style={{display:"flex",gap:"6px",marginBottom:"22px",flexWrap:"wrap"}}>
        {TABS.map(t=>(
          <div key={t.id} onClick={()=>setTab(t.id)}
            style={{padding:"9px 16px",borderRadius:"10px",cursor:"pointer",fontSize:"13px",fontWeight:600,
              background:tab===t.id?T.goldBg:"rgba(255,255,255,0.03)",
              border:`1px solid ${tab===t.id?T.goldActive:T.goldBorder}`,
              color:tab===t.id?T.gold:T.muted}}>
            {t.label}
          </div>
        ))}
      </div>

      {tab==="accounts" && (
        <div style={{display:"flex",flexDirection:"column",gap:"18px"}}>
          <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr",gap:"14px"}}>
            <div style={{borderRadius:"20px",padding:"24px",position:"relative",overflow:"hidden",
              background:"linear-gradient(135deg,#152015,#0A120A)",
              border:"1px solid rgba(76,184,122,0.2)"}}>
              <div style={{position:"absolute",top:"-30px",right:"-30px",width:"110px",height:"110px",
                borderRadius:"50%",background:"rgba(76,184,122,0.07)"}}/>
              <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"}}>
                <ArrowDownLeft size={17} color={T.green}/>
                <span style={{color:T.green,fontWeight:700,fontSize:"12px",letterSpacing:"0.5px"}}>MIJOZLAR HISOBI</span>
              </div>
              <div style={{color:"rgba(255,255,255,0.45)",fontSize:"11px",marginBottom:"4px"}}>Joriy balans</div>
              <div style={{color:"#fff",fontWeight:800,fontSize:"24px"}}>
                {showBal?`${num(CBAL)} UZS`:"•••••••••"}
              </div>
              <div style={{color:"rgba(76,184,122,0.6)",fontSize:"11px",marginTop:"8px"}}>Obuna to'lovlaridan</div>
            </div>
            <div style={{borderRadius:"20px",padding:"24px",position:"relative",overflow:"hidden",
              background:"linear-gradient(135deg,#1A1505,#0D0D03)",border:`1px solid ${T.goldBorder}`}}>
              <div style={{position:"absolute",top:"-30px",right:"-30px",width:"110px",height:"110px",
                borderRadius:"50%",background:T.goldBg}}/>
              <div style={{display:"flex",alignItems:"center",gap:"8px",marginBottom:"14px"}}>
                <Building2 size={17} color={T.gold}/>
                <span style={{color:T.gold,fontWeight:700,fontSize:"12px",letterSpacing:"0.5px"}}>BIZNESLAR HISOBI</span>
              </div>
              <div style={{color:"rgba(255,255,255,0.45)",fontSize:"11px",marginBottom:"4px"}}>Joriy balans</div>
              <div style={{color:"#fff",fontWeight:800,fontSize:"24px"}}>
                {showBal?`${num(BBAL)} UZS`:"•••••••••"}
              </div>
              <div style={{color:`${T.gold}70`,fontSize:"11px",marginTop:"8px"}}>Reklama va tarif to'lovlaridan</div>
            </div>
            <div style={card()}>
              <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"10px"}}>
                <span style={{color:T.muted,fontSize:"11px",fontWeight:700}}>UMUMIY BALANS</span>
                <div onClick={()=>setShowBal(p=>!p)} style={{cursor:"pointer",color:T.muted}}>
                  {showBal?<Eye size={15}/>:<EyeOff size={15}/>}
                </div>
              </div>
              <div style={{color:T.gold,fontWeight:800,fontSize:"22px",marginBottom:"4px"}}>
                {showBal?`${num(CBAL+BBAL)} UZS`:"•••••••••"}
              </div>
              <div style={{color:T.muted,fontSize:"11px",marginBottom:"14px"}}>Barcha hisoblar yig'indisi</div>
              <div style={{paddingTop:"12px",borderTop:`1px solid ${T.goldBorder}`}}>
                {[{l:"Mijozlar",v:CBAL,c:T.green},{l:"Bizneslar",v:BBAL,c:T.gold}].map(r=>(
                  <div key={r.l} style={{display:"flex",justifyContent:"space-between",marginBottom:"6px"}}>
                    <span style={{color:T.muted,fontSize:"12px"}}>{r.l}</span>
                    <span style={{color:r.c,fontWeight:700,fontSize:"12px"}}>
                      {Math.round(r.v/(CBAL+BBAL)*100)}%
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </div>

          <div style={card()}>
            <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"18px",
              display:"flex",alignItems:"center",gap:"8px"}}>
              <Send size={16} color={T.gold}/> Pul Yechish
            </div>
            <div style={{display:"grid",gridTemplateColumns:"1fr 1fr 1fr auto",gap:"12px",alignItems:"flex-end"}}>
              <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                <label style={{color:T.muted,fontSize:"13px",fontWeight:600}}>Qaysi hisobdan</label>
                <select value={wd.from} onChange={e=>setWd(p=>({...p,from:e.target.value}))}
                  style={{background:"rgba(10,10,30,0.6)",border:`1px solid ${T.goldBorder}`,
                    borderRadius:"10px",padding:"11px 12px",color:T.text,fontSize:"13px",
                    outline:"none",cursor:"pointer"}}>
                  <option value="customer">👤 Mijozlar ({num(CBAL)} UZS)</option>
                  <option value="business">🏢 Bizneslar ({num(BBAL)} UZS)</option>
                </select>
              </div>
              <div style={{display:"flex",flexDirection:"column",gap:"6px"}}>
                <label style={{color:T.muted,fontSize:"13px",fontWeight:600}}>Karta tanlang</label>
                <select value={wd.cardId} onChange={e=>setWd(p=>({...p,cardId:e.target.value}))}
                  style={{background:"rgba(10,10,30,0.6)",border:`1px solid ${T.goldBorder}`,
                    borderRadius:"10px",padding:"11px 12px",color:T.text,fontSize:"13px",
                    outline:"none",cursor:"pointer"}}>
                  {cards.map(c=>(
                    <option key={c.id} value={String(c.id)}>
                      VISA **** {c.number.slice(-4)}{c.primary?" ★":""}
                    </option>
                  ))}
                </select>
              </div>
              <Input label="Summa (UZS)" value={wd.amount}
                onChange={v=>setWd(p=>({...p,amount:v.replace(/\D/g,"")}))}
                placeholder="Masalan: 500000"/>
              <Btn size="lg" onClick={doWithdraw}><Send size={14}/> Yechib olish</Btn>
            </div>
            {wRes==="error" && (
              <div style={{marginTop:"12px",padding:"12px 16px",background:T.redBg,
                border:"1px solid rgba(217,85,85,0.25)",borderRadius:"10px",color:T.red,fontSize:"13px"}}>
                ❌ Hisobda yetarli mablag' yo'q!
              </div>
            )}
            {wRes&&wRes!=="error" && (
              <div style={{marginTop:"12px",padding:"12px 16px",background:T.greenBg,
                border:"1px solid rgba(76,184,122,0.25)",borderRadius:"10px",color:T.green,fontSize:"13px"}}>
                ✅ <strong>{num(wRes.amount)} UZS</strong> muvaffaqiyatli VISA **** {wRes.card?.number.slice(-4)} kartasiga yuborildi!
              </div>
            )}
          </div>
        </div>
      )}

      {(tab==="ctxn"||tab==="btxn") && (
        <div style={{...gls,padding:0,overflow:"hidden"}}>
          <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`,
            display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <span style={{color:T.text,fontWeight:700}}>
              {tab==="ctxn"?"Mijozlar":"Bizneslar"} tranzaksiyalari
            </span>
            <span style={{color:tab==="ctxn"?T.green:T.gold,fontWeight:700,fontSize:"14px"}}>
              Jami: +{num((tab==="ctxn"?TXN_C:TXN_B).reduce((a,t)=>a+t.amount,0))} UZS
            </span>
          </div>
          <table style={{width:"100%",borderCollapse:"collapse"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Kim","Miqdor","Tur","Sana","Holat"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {(tab==="ctxn"?TXN_C:TXN_B).map((t,i)=>(
                <tr key={t.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,168,76,0.02)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                      <div style={{width:30,height:30,borderRadius:"50%",background:T.goldBg,
                        display:"flex",alignItems:"center",justifyContent:"center",
                        color:T.gold,fontWeight:700,fontSize:"11px"}}>{t.from[0]}</div>
                      <span style={{color:T.text,fontSize:"13px"}}>{t.from}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px",color:tab==="ctxn"?T.green:T.gold,fontWeight:700,fontSize:"13px"}}>
                    +{num(t.amount)} UZS
                  </td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{t.type}</td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px"}}>{t.date}</td>
                  <td style={{padding:"13px 15px"}}><Badge v={t.st}/></td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}

      {tab==="cards" && (
        <div style={{display:"flex",flexDirection:"column",gap:"16px"}}>
          <div style={{display:"flex",justifyContent:"space-between",alignItems:"center"}}>
            <div style={{color:T.muted,fontSize:"13px"}}>{cards.length} ta karta ro'yxatda</div>
            <Btn onClick={()=>setShowAdd(true)}><Plus size={14}/> Karta qo'shish</Btn>
          </div>
          <div style={{display:"grid",gridTemplateColumns:"repeat(auto-fill,minmax(310px,1fr))",gap:"14px"}}>
            {cards.map(c=>(
              <div key={c.id} style={{borderRadius:"18px",padding:"24px",position:"relative",overflow:"hidden",
                background:c.primary?"linear-gradient(135deg,#2A1C00,#1A1200)":"linear-gradient(135deg,#0E0E22,#080814)",
                border:`1px solid ${c.primary?T.goldActive:T.goldBorder}`}}>
                <div style={{position:"absolute",top:"-35px",right:"-35px",width:"130px",height:"130px",
                  borderRadius:"50%",background:c.primary?T.goldBg:"rgba(255,255,255,0.015)"}}/>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"flex-start",marginBottom:"22px"}}>
                  <div style={{color:c.primary?T.gold:T.muted,fontSize:"11px",fontWeight:700,letterSpacing:"1px"}}>
                    {c.primary?"★ ASOSIY KARTA":"VISA KARTA"}
                  </div>
                  <div style={{fontStyle:"italic",fontWeight:800,fontSize:"20px",color:c.primary?T.gold:T.muted}}>VISA</div>
                </div>
                <div style={{color:T.text,fontSize:"18px",fontWeight:700,letterSpacing:"3px",
                  marginBottom:"18px",fontFamily:"monospace"}}>
                  {maskCard(c.number)}
                </div>
                <div style={{display:"flex",justifyContent:"space-between"}}>
                  <div>
                    <div style={{color:T.muted,fontSize:"10px",marginBottom:"2px"}}>KARTA EGASI</div>
                    <div style={{color:T.text,fontWeight:700,fontSize:"12px"}}>{c.holder}</div>
                  </div>
                  <div>
                    <div style={{color:T.muted,fontSize:"10px",marginBottom:"2px"}}>AMAL QILISH</div>
                    <div style={{color:T.text,fontWeight:700,fontSize:"12px"}}>{c.expiry}</div>
                  </div>
                </div>
                <div style={{display:"flex",gap:"8px",marginTop:"14px",paddingTop:"14px",
                  borderTop:`1px solid rgba(255,255,255,0.06)`}}>
                  {!c.primary && <Btn variant="subtle" size="sm" onClick={()=>setPrimary(c.id)}><Star size={12}/> Asosiy qilish</Btn>}
                  <Btn variant="danger" size="sm" onClick={()=>delCard(c.id)}><Trash2 size={12}/> O'chirish</Btn>
                </div>
              </div>
            ))}
          </div>

          {showAdd && (
            <div style={{position:"fixed",inset:0,background:"rgba(0,0,0,0.75)",
              backdropFilter:"blur(8px)",zIndex:1000,display:"flex",alignItems:"center",justifyContent:"center"}}>
              <div style={{...card(),width:"380px"}}>
                <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"18px"}}>
                  <div style={{color:T.text,fontWeight:700,fontSize:"16px"}}>Yangi karta qo'shish</div>
                  <div onClick={()=>setShowAdd(false)} style={{cursor:"pointer",color:T.muted}}><X size={18}/></div>
                </div>
                <div style={{display:"flex",flexDirection:"column",gap:"14px"}}>
                  <Input label="Karta raqami (16 raqam)"
                    value={cForm.number} onChange={v=>setCForm(p=>({...p,number:fmtNum(v)}))}
                    placeholder="0000 0000 0000 0000"/>
                  <Input label="Karta egasining ismi"
                    value={cForm.holder} onChange={v=>setCForm(p=>({...p,holder:v.toUpperCase()}))}
                    placeholder="TO'LIQ ISM"/>
                  <Input label="Amal qilish muddati"
                    value={cForm.expiry} onChange={v=>setCForm(p=>({...p,expiry:fmtExp(v)}))}
                    placeholder="MM/YY"/>
                  <div style={{display:"flex",gap:"10px",marginTop:"4px"}}>
                    <Btn full onClick={addCard}><CreditCard size={14}/> Saqlash</Btn>
                    <Btn full variant="ghost" onClick={()=>setShowAdd(false)}>Bekor qilish</Btn>
                  </div>
                </div>
              </div>
            </div>
          )}
        </div>
      )}
    </div>
  );
}

/* ═══════════════════════════════════════════
   MARKETING
═══════════════════════════════════════════ */
function MarketingSection() {
  return (
    <div style={{padding:"26px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
        <div>
          <div style={{color:T.text,fontWeight:800,fontSize:"18px"}}>Marketing</div>
          <div style={{color:T.muted,fontSize:"13px"}}>Kampaniyalar va reklamalar boshqaruvi</div>
        </div>
        <Btn><Plus size={14}/> Kampaniya yaratish</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"14px",marginBottom:"22px"}}>
        <StatCard icon={TrendingUp} label="Umumiy ko'rishlar" value="55,550" sub="Bu oy"               color={T.blue}   trend={18}/>
        <StatCard icon={Zap}        label="Kliklar"           value="4,254"  sub="CTR o'rtacha 8.6%"   color={T.gold}   trend={12}/>
        <StatCard icon={BarChart3}  label="Aktiv kampaniyalar"value="2"      sub="4 ta jami"           color={T.green}/>
      </div>
      <div style={{...gls,padding:0,overflow:"hidden"}}>
        <div style={{padding:"14px 18px",borderBottom:`1px solid ${T.goldBorder}`}}>
          <span style={{color:T.text,fontWeight:700}}>Kampaniyalar ro'yxati</span>
        </div>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:"700px"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Nomi","Turi","Ko'rishlar","Kliklar","CTR","Sana","Holat","Amal"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {CAMPAIGNS.map((c,i)=>(
                <tr key={c.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,168,76,0.02)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"13px 15px",color:T.text,fontWeight:600,fontSize:"13px"}}>{c.name}</td>
                  <td style={{padding:"13px 15px"}}>
                    <span style={{background:T.goldBg,color:T.gold,padding:"3px 9px",
                      borderRadius:"20px",fontSize:"12px",fontWeight:700}}>{c.type}</span>
                  </td>
                  <td style={{padding:"13px 15px",color:T.text,fontSize:"13px"}}>{c.views}</td>
                  <td style={{padding:"13px 15px",color:T.blue,fontSize:"13px",fontWeight:600}}>{c.clicks}</td>
                  <td style={{padding:"13px 15px",color:T.gold,fontWeight:700,fontSize:"13px"}}>{c.ctr}</td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px"}}>{c.dates}</td>
                  <td style={{padding:"13px 15px"}}><Badge v={c.st}/></td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",gap:"5px"}}>
                      <Btn variant="subtle" size="sm"><Edit2 size={12}/></Btn>
                      <Btn variant="danger"  size="sm"><Trash2 size={12}/></Btn>
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   CALL CENTER
═══════════════════════════════════════════ */
function CallCenterSection() {
  const [tickets,setTickets] = useState(TICKETS_D);
  const resolve = (id) => setTickets(ts=>ts.map(t=>t.id===id?{...t,st:"resolved"}:t));
  return (
    <div style={{padding:"26px"}}>
      <div style={{display:"flex",justifyContent:"space-between",alignItems:"center",marginBottom:"20px"}}>
        <div>
          <div style={{color:T.text,fontWeight:800,fontSize:"18px"}}>Call Center</div>
          <div style={{color:T.muted,fontSize:"13px"}}>{tickets.filter(t=>t.st==="open").length} ta ochiq tiket</div>
        </div>
        <Btn><Plus size={14}/> Tiket yaratish</Btn>
      </div>
      <div style={{display:"grid",gridTemplateColumns:"repeat(3,1fr)",gap:"14px",marginBottom:"22px"}}>
        <StatCard icon={AlertCircle} label="Ochiq tiketlar" value={tickets.filter(t=>t.st==="open").length}    color={T.red}/>
        <StatCard icon={Clock}       label="Kutilmoqda"     value={tickets.filter(t=>t.st==="pending").length} color={T.orange}/>
        <StatCard icon={CheckCircle} label="Yechilgan"      value={tickets.filter(t=>t.st==="resolved").length}color={T.green}/>
      </div>
      <div style={{...gls,padding:0,overflow:"hidden"}}>
        <div style={{overflowX:"auto"}}>
          <table style={{width:"100%",borderCollapse:"collapse",minWidth:"700px"}}>
            <thead>
              <tr style={{background:"rgba(255,255,255,0.02)"}}>
                {["#","Foydalanuvchi","Muammo","Muhimlik","Sana","Holat","Amal"].map(h=>(
                  <th key={h} style={{padding:"11px 15px",textAlign:"left",color:T.muted,fontSize:"11px",fontWeight:700}}>{h}</th>
                ))}
              </tr>
            </thead>
            <tbody>
              {tickets.map((t,i)=>(
                <tr key={t.id} style={{borderTop:`1px solid rgba(255,255,255,0.04)`}}
                  onMouseEnter={e=>e.currentTarget.style.background="rgba(201,168,76,0.02)"}
                  onMouseLeave={e=>e.currentTarget.style.background="transparent"}>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"13px"}}>{i+1}</td>
                  <td style={{padding:"13px 15px"}}>
                    <div style={{display:"flex",alignItems:"center",gap:"8px"}}>
                      <div style={{width:30,height:30,borderRadius:"50%",background:T.goldBg,
                        display:"flex",alignItems:"center",justifyContent:"center",
                        color:T.gold,fontWeight:700,fontSize:"11px"}}>{t.user[0]}</div>
                      <span style={{color:T.text,fontSize:"13px"}}>{t.user}</span>
                    </div>
                  </td>
                  <td style={{padding:"13px 15px",color:T.text,fontSize:"13px"}}>{t.issue}</td>
                  <td style={{padding:"13px 15px"}}><Badge v={t.pri}/></td>
                  <td style={{padding:"13px 15px",color:T.muted,fontSize:"12px"}}>{t.date}</td>
                  <td style={{padding:"13px 15px"}}><Badge v={t.st}/></td>
                  <td style={{padding:"13px 15px"}}>
                    {t.st!=="resolved" && (
                      <Btn variant="success" size="sm" onClick={()=>resolve(t.id)}>
                        <Check size={12}/> Yechildi
                      </Btn>
                    )}
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   SETTINGS
═══════════════════════════════════════════ */
function SettingsSection() {
  const [form,setForm] = useState({name:"Admin",email:"admin@onepass.uz",phone:"+998 90 000 00 00",oldPw:"",newPw:"",confPw:""});
  const [saved,setSaved] = useState(false);
  const save = () => { setSaved(true); setTimeout(()=>setSaved(false),2500); };
  return (
    <div style={{padding:"26px"}}>
      <div style={{color:T.text,fontWeight:800,fontSize:"18px",marginBottom:"6px"}}>Sozlamalar</div>
      <div style={{color:T.muted,fontSize:"13px",marginBottom:"22px"}}>Admin profili va xavfsizlik</div>
      <div style={{display:"grid",gridTemplateColumns:"1fr 1fr",gap:"18px"}}>
        <div style={card()}>
          <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"18px"}}>Profil ma'lumotlari</div>
          <div style={{display:"flex",alignItems:"center",gap:"14px",marginBottom:"18px"}}>
            <div style={{width:60,height:60,borderRadius:"50%",
              background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
              display:"flex",alignItems:"center",justifyContent:"center",
              fontWeight:900,fontSize:"22px",color:"#0A0A1A"}}>A</div>
            <div>
              <div style={{color:T.text,fontWeight:700,fontSize:"15px"}}>Super Admin</div>
              <div style={{color:T.muted,fontSize:"12px"}}>OnePass Nasib</div>
            </div>
          </div>
          <div style={{display:"flex",flexDirection:"column",gap:"13px"}}>
            <Input label="Ism"    value={form.name}  onChange={v=>setForm(p=>({...p,name:v}))}/>
            <Input label="Email"  value={form.email} onChange={v=>setForm(p=>({...p,email:v}))}/>
            <Input label="Telefon"value={form.phone} onChange={v=>setForm(p=>({...p,phone:v}))}/>
            <Btn full onClick={save}>
              {saved?<><Check size={14}/> Saqlandi!</>:<>Saqlash</>}
            </Btn>
          </div>
        </div>
        <div style={card()}>
          <div style={{color:T.text,fontWeight:700,fontSize:"15px",marginBottom:"18px"}}>Parolni o'zgartirish</div>
          <div style={{display:"flex",flexDirection:"column",gap:"13px"}}>
            <Input label="Joriy parol" value={form.oldPw}  onChange={v=>setForm(p=>({...p,oldPw:v}))}  type="password" placeholder="••••••••"/>
            <Input label="Yangi parol" value={form.newPw}  onChange={v=>setForm(p=>({...p,newPw:v}))}  type="password" placeholder="••••••••"/>
            <Input label="Tasdiqlash"  value={form.confPw} onChange={v=>setForm(p=>({...p,confPw:v}))} type="password" placeholder="••••••••"/>
            <Btn full variant="ghost"><Lock size={14}/> Parolni yangilash</Btn>
          </div>
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   LOGIN
═══════════════════════════════════════════ */
function LoginPage({ onLogin }) {
  const [phone,setPhone]   = useState("");
  const [pw,setPw]         = useState("");
  const [showPw,setShowPw] = useState(false);
  const [loading,setLoading]= useState(false);
  const [err,setErr]       = useState("");
  const login = () => {
    if (!phone||!pw){ setErr("Barcha maydonlarni to'ldiring!"); return; }
    setLoading(true); setErr("");
    setTimeout(()=>{ setLoading(false); onLogin(); },1200);
  };
  return (
    <div style={{minHeight:"100vh",background:T.bg,display:"flex",alignItems:"center",
      justifyContent:"center",position:"relative",overflow:"hidden"}}>
      <div style={{position:"absolute",top:"8%",left:"8%",width:"380px",height:"380px",
        borderRadius:"50%",background:`${T.gold}07`,filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{position:"absolute",bottom:"8%",right:"8%",width:"300px",height:"300px",
        borderRadius:"50%",background:`${T.blue}06`,filter:"blur(80px)",pointerEvents:"none"}}/>
      <div style={{...card({padding:"44px 38px",width:"360px",textAlign:"center"})}}>
        <div style={{display:"flex",alignItems:"center",justifyContent:"center",gap:"12px",marginBottom:"6px"}}>
          <div style={{width:46,height:46,borderRadius:"13px",
            background:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
            display:"flex",alignItems:"center",justifyContent:"center",
            fontWeight:900,fontSize:"18px",color:"#0A0A1A"}}>OP</div>
          <div style={{textAlign:"left"}}>
            <div style={{color:T.gold,fontWeight:900,fontSize:"17px",letterSpacing:"2px"}}>ONEPASS</div>
            <div style={{color:T.muted,fontSize:"11px",letterSpacing:"1px"}}>NASIB ADMIN</div>
          </div>
        </div>
        <div style={{color:T.textDim,fontSize:"13px",marginBottom:"28px",marginTop:"10px"}}>
          Admin paneliga kirish
        </div>
        <div style={{display:"flex",flexDirection:"column",gap:"12px",textAlign:"left"}}>
          <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(10,10,30,0.6)",
            border:`1px solid ${T.goldBorder}`,borderRadius:"12px",padding:"12px 15px"}}>
            <Phone size={16} color={T.muted}/>
            <input value={phone} onChange={e=>setPhone(e.target.value)}
              placeholder="+998 90 000 00 00"
              style={{background:"transparent",border:"none",outline:"none",color:T.text,fontSize:"14px",width:"100%"}}/>
          </div>
          <div style={{display:"flex",alignItems:"center",gap:"8px",background:"rgba(10,10,30,0.6)",
            border:`1px solid ${T.goldBorder}`,borderRadius:"12px",padding:"12px 15px"}}>
            <Lock size={16} color={T.muted}/>
            <input value={pw} onChange={e=>setPw(e.target.value)}
              type={showPw?"text":"password"} placeholder="Parol"
              onKeyDown={e=>e.key==="Enter"&&login()}
              style={{background:"transparent",border:"none",outline:"none",color:T.text,fontSize:"14px",flex:1}}/>
            <div onClick={()=>setShowPw(p=>!p)} style={{cursor:"pointer",color:T.muted}}>
              {showPw?<EyeOff size={16}/>:<Eye size={16}/>}
            </div>
          </div>
          {err && <div style={{color:T.red,fontSize:"13px",textAlign:"center"}}>{err}</div>}
          <div onClick={login} style={{
            background:loading?`${T.gold}40`:`linear-gradient(135deg,${T.gold},${T.goldLight})`,
            color:"#0A0A1A",padding:"13px",borderRadius:"12px",cursor:"pointer",
            fontWeight:800,fontSize:"15px",textAlign:"center",transition:"all 0.2s"}}>
            {loading?"Tekshirilmoqda...":"Kirish"}
          </div>
        </div>
        <div style={{color:T.muted,fontSize:"11px",marginTop:"22px"}}>
          © 2024 OOO ONEPASS NASIB | INN: 312748513
        </div>
      </div>
    </div>
  );
}

/* ═══════════════════════════════════════════
   MAIN APP
═══════════════════════════════════════════ */
const PAGE_META = {
  dashboard:  {title:"Dashboard",         sub:"Umumiy ko'rsatkichlar"},
  monitoring: {title:"Real-time Monitor", sub:"Jonli kuzatuv — barcha jarayonlar, QR sessiyalar, xato foydalanuvchilar"},
  users:      {title:"Foydalanuvchilar",  sub:"Barcha foydalanuvchilarni boshqarish"},
  businesses: {title:"Bizneslar",         sub:"Bizneslar moderatsiyasi va verifikatsiyasi"},
  finance:    {title:"Moliya & Hisoblar", sub:"Ichki hisoblar, kartalar va pul yechish"},
  marketing:  {title:"Marketing",         sub:"Kampaniyalar va reklamalar"},
  callcenter: {title:"Call Center",       sub:"Shikoyat va tiketlar boshqaruvi"},
  settings:   {title:"Sozlamalar",        sub:"Profil va xavfsizlik"},
};

export default function OnePassAdmin() {
  const [loggedIn,setLoggedIn] = useState(false);
  const [page,setPage]         = useState("dashboard");
  const [col,setCol]           = useState(false);

  if (!loggedIn) return <LoginPage onLogin={()=>setLoggedIn(true)}/>;
  const meta = PAGE_META[page]||{};
  return (
    <div style={{display:"flex",minHeight:"100vh",background:T.bg,
      fontFamily:"'Segoe UI',system-ui,sans-serif",color:T.text}}>
      <Sidebar page={page} setPage={setPage} onLogout={()=>setLoggedIn(false)} col={col}/>
      <div style={{flex:1,display:"flex",flexDirection:"column",minWidth:0,overflow:"auto"}}>
        <TopBar title={meta.title} subtitle={meta.sub} onToggle={()=>setCol(p=>!p)}/>
        <main style={{flex:1}}>
          {page==="dashboard"  && <Dashboard/>}
          {page==="monitoring" && <MonitoringSection/>}
          {page==="users"      && <UsersSection/>}
          {page==="businesses" && <BusinessesSection/>}
          {page==="finance"    && <FinanceSection/>}
          {page==="marketing"  && <MarketingSection/>}
          {page==="callcenter" && <CallCenterSection/>}
          {page==="settings"   && <SettingsSection/>}
        </main>
      </div>
    </div>
  );
}
