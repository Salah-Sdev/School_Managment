import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { Users, GraduationCap, CalendarX2, Percent, LayoutDashboard, Settings } from "lucide-react";
import AnimatedPage from "./AnimatedPage";

function Main() {
  const navigate = useNavigate();

  const studentRows = [
    { name: "محمد محمد", grade: "السابع", section: "الأولى", status: "مكتمل" },
    { name: "أحمد تحسين", grade: "الثامن", section: "الثانية", status: "قيد المراجعة" },
    { name: "حسين محمد", grade: "السابع", section: "الأولى", status: "مكتمل" },
  ];

  const teacherRows = [
    { name: "سارة خالد", grade: "السابع", section: "الأولى", subject: "رياضيات" },
    { name: "محمود كريم", grade: "الثامن", section: "الثانية", subject: "عربي" },
    { name: "نور علي", grade: "التاسع", section: "الثالثة", subject: "علوم" },
  ];

  const stats = [
    { title: "إجمالي الطلاب", value: "312", icon: Users, color: "text-cyan-400", bg: "bg-cyan-400/10" },
    { title: "إجمالي المعلمين", value: "27", icon: GraduationCap, color: "text-fuchsia-400", bg: "bg-fuchsia-400/10" },
    { title: "غيابات اليوم", value: "8", icon: CalendarX2, color: "text-amber-400", bg: "bg-amber-400/10" },
    { title: "نسبة الحضور", value: "97%", icon: Percent, color: "text-emerald-400", bg: "bg-emerald-400/10" },
  ];

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <AnimatedPage className="relative min-h-screen bg-[#020617] text-slate-50 selection:bg-cyan-500/30" dir="rtl">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-0 right-[20%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-0 left-[10%] w-[500px] h-[500px] bg-fuchsia-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
        {/* Navbar */}
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 glass-panel rounded-2xl p-4 md:p-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 rounded-xl border border-white/5">
              <LayoutDashboard className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-cyan-100 to-slate-400 bg-clip-text text-transparent">
                لوحة التحكم
              </h1>
              <p className="text-xs text-slate-400 mt-1">نظرة عامة على الإحصائيات اليومية</p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-3">
            {[
              { label: 'الرئيسية', path: '/Main', active: true },
              { label: 'الطلاب', path: '/Students', active: false },
              { label: 'المعلمين', path: '/Teacher', active: false },
              { label: 'الإدارة', path: '/Mana', active: false }
            ].map((item, idx) => (
              <li key={idx}>
                <button 
                  onClick={() => navigate(item.path)}
                  className={`px-5 py-2.5 rounded-xl text-sm font-medium transition-all duration-300 ${
                    item.active 
                      ? 'bg-cyan-500 text-slate-950 shadow-[0_0_20px_rgba(34,211,238,0.3)]' 
                      : 'bg-white/5 hover:bg-white/10 hover:shadow-lg text-slate-300 hover:text-white border border-white/5 hover:border-cyan-500/30'
                  }`}
                >
                  {item.label}
                </button>
              </li>
            ))}
          </ul>
        </motion.nav>

        {/* Stats Grid */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-6 sm:grid-cols-2 lg:grid-cols-4 mb-10"
        >
          {stats.map((stat, idx) => {
            const Icon = stat.icon;
            return (
              <motion.div 
                key={idx}
                variants={itemVariants}
                whileHover={{ y: -5, scale: 1.02 }}
                className="glass-panel group relative rounded-2xl p-6 overflow-hidden transition-all duration-300 hover:border-cyan-500/30"
              >
                {/* Glow effect on hover */}
                <div className="absolute inset-0 bg-gradient-to-br from-cyan-500/0 via-cyan-500/0 to-cyan-500/0 group-hover:from-cyan-500/5 group-hover:to-transparent transition-all duration-500"></div>
                
                <div className="relative flex justify-between items-start">
                  <div>
                    <p className="text-sm font-medium text-slate-400 mb-2">{stat.title}</p>
                    <h3 className={`text-4xl font-bold tracking-tight ${stat.color}`}>
                      {stat.value}
                    </h3>
                  </div>
                  <div className={`p-3 rounded-xl ${stat.bg} ${stat.color} ring-1 ring-white/5`}>
                    <Icon className="w-6 h-6" />
                  </div>
                </div>
              </motion.div>
            );
          })}
        </motion.section>

        {/* Tables Section */}
        <motion.section 
          variants={containerVariants}
          initial="hidden"
          animate="show"
          className="grid gap-8 lg:grid-cols-2"
        >
          {/* Students Table */}
          <motion.article variants={itemVariants} className="glass-panel rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <Users className="w-5 h-5 text-cyan-400" />
                أحدث الطلاب المضافين
              </h3>
              <button onClick={() => navigate('/Students')} className="text-xs font-medium text-cyan-400 hover:text-cyan-300 bg-cyan-400/10 px-3 py-1.5 rounded-lg transition-colors">
                عرض الكل
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-sm text-slate-400">
                    <th className="pb-4 pr-4 font-medium">الاسم</th>
                    <th className="pb-4 pr-4 font-medium">الصف</th>
                    <th className="pb-4 pr-4 font-medium">الشعبة</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {studentRows.map((row, idx) => (
                    <motion.tr 
                      key={idx}
                      whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="border-b border-white/5 last:border-0 transition-colors"
                    >
                      <td className="py-4 pr-4 font-medium text-white">{row.name}</td>
                      <td className="py-4 pr-4 text-slate-300">
                        <span className="bg-slate-800 px-2 py-1 rounded-md text-xs border border-slate-700">{row.grade}</span>
                      </td>
                      <td className="py-4 pr-4 text-slate-300">{row.section}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.article>

          {/* Teachers Table */}
          <motion.article variants={itemVariants} className="glass-panel rounded-2xl p-6 flex flex-col">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-xl font-bold flex items-center gap-2">
                <GraduationCap className="w-5 h-5 text-fuchsia-400" />
                الكادر التدريسي
              </h3>
              <button onClick={() => navigate('/Teacher')} className="text-xs font-medium text-fuchsia-400 hover:text-fuchsia-300 bg-fuchsia-400/10 px-3 py-1.5 rounded-lg transition-colors">
                عرض الكل
              </button>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-right border-collapse">
                <thead>
                  <tr className="border-b border-white/5 text-sm text-slate-400">
                    <th className="pb-4 pr-4 font-medium">الاسم</th>
                    <th className="pb-4 pr-4 font-medium">الاختصاص</th>
                    <th className="pb-4 pr-4 font-medium">القسم</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {teacherRows.map((row, idx) => (
                    <motion.tr 
                      key={idx}
                      whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="border-b border-white/5 last:border-0 transition-colors"
                    >
                      <td className="py-4 pr-4 font-medium text-white">{row.name}</td>
                      <td className="py-4 pr-4 text-slate-300">
                        <span className="bg-fuchsia-900/30 text-fuchsia-200 px-2 py-1 rounded-md text-xs border border-fuchsia-800/50">{row.subject}</span>
                      </td>
                      <td className="py-4 pr-4 text-slate-300">{row.grade}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.article>
        </motion.section>

      </div>
    </AnimatedPage>
  );
}

export default Main;