import { useNavigate } from "react-router-dom";
import { motion, AnimatePresence } from "framer-motion";
import { Building2, MapPin, Phone, Calendar, Clock, FileText } from "lucide-react";
import AnimatedPage from "./AnimatedPage";
import { useState } from "react";

function Mana() {
  const navigate = useNavigate();
  const [activeTab, setActiveTab] = useState("برنامج الصباح");

  const schoolInfo = {
    name: "مدرسة النجاح الاعدادية",
    address: "شارع المالكي , مدينة دمشق",
    phone: "01234567890"
  };

  const customSchedules = {
    "برنامج الصباح": [
      { day: "الأحد", periods: [{ subject: "رياضيات", teacher: "أ. علي السعدي" }, { subject: "لغة عربية", teacher: "أ. سارة النور" }, { subject: "علوم", teacher: "أ. محمد الراشد" }] },
      { day: "الإثنين", periods: [{ subject: "لغة إنجليزية", teacher: "أ. ليلى كرم" }, { subject: "تاريخ", teacher: "أ. هاني عبد الله" }, { subject: "حوسبة", teacher: "أ. وسيم خالد" }] },
      { day: "الثلاثاء", periods: [{ subject: "تربية إسلامية", teacher: "أ. هند يوسف" }, { subject: "رياضيات", teacher: "أ. علي السعدي" }, { subject: "لغة عربية", teacher: "أ. سارة النور" }] },
      { day: "الأربعاء", periods: [{ subject: "جغرافيا", teacher: "أ. أحمد كريم" }, { subject: "علوم", teacher: "أ. محمد الراشد" }, { subject: "لغة إنجليزية", teacher: "أ. ليلى كرم" }] },
      { day: "الخميس", periods: [{ subject: "رياضيات", teacher: "أ. علي السعدي" }, { subject: "مهارات حياتية", teacher: "أ. ريم صالح" }, { subject: "تاريخ", teacher: "أ. هاني عبد الله" }] }
    ],
    "برنامج بعد الظهر": [
      { day: "الأحد", periods: [{ subject: "فنون", teacher: "أ. مريم خضر" }, { subject: "رياضة", teacher: "أ. سامي شريف" }, { subject: "علوم", teacher: "أ. رائد صالح" }] },
      { day: "الإثنين", periods: [{ subject: "موسيقى", teacher: "أ. ندى الخطيب" }, { subject: "تاريخ", teacher: "أ. نور علي" }, { subject: "لغة فرنسية", teacher: "أ. ليلى سعيد" }] },
      { day: "الثلاثاء", periods: [{ subject: "رياضيات", teacher: "أ. محمد علي" }, { subject: "فيزياء", teacher: "أ. معن خالد" }, { subject: "فنون", teacher: "أ. مريم خضر" }] },
      { day: "الأربعاء", periods: [{ subject: "لغة فرنسية", teacher: "أ. ليلى سعيد" }, { subject: "رياضة", teacher: "أ. سامي شريف" }, { subject: "حاسوب", teacher: "أ. وسيم خالد" }] },
      { day: "الخميس", periods: [{ subject: "موسيقى", teacher: "أ. ندى الخطيب" }, { subject: "علوم", teacher: "أ. رائد صالح" }, { subject: "تربية وطنية", teacher: "أ. ريم صالح" }] }
    ],
    "برنامج المساء": [
      { day: "الأحد", periods: [{ subject: "نقاش مفتوح", teacher: "أ. فاطمة حسن" }, { subject: "مشروع علمي", teacher: "أ. محمد علي" }, { subject: "توعية بيئية", teacher: "أ. سارة محمود" }] },
      { day: "الإثنين", periods: [{ subject: "كتابة إبداعية", teacher: "أ. هند يوسف" }, { subject: "تقنيات رقمية", teacher: "أ. وسيم خالد" }, { subject: "قصة اليوم", teacher: "أ. سارة محمود" }] },
      { day: "الثلاثاء", periods: [{ subject: "فلسفة وتفكير", teacher: "أ. فاطمة حسن" }, { subject: "مشروع علمي", teacher: "أ. محمد علي" }, { subject: "توعية بيئية", teacher: "أ. سارة محمود" }] },
      { day: "الأربعاء", periods: [{ subject: "كتابة إبداعية", teacher: "أ. هند يوسف" }, { subject: "نقاش مفتوح", teacher: "أ. فاطمة حسن" }, { subject: "تقنيات رقمية", teacher: "أ. وسيم خالد" }] },
      { day: "الخميس", periods: [{ subject: "قصة اليوم", teacher: "أ. سارة محمود" }, { subject: "مشروع علمي", teacher: "أ. محمد علي" }, { subject: "فلسفة وتفكير", teacher: "أ. فاطمة حسن" }] }
    ]
  };

  const examSchedule = [
    { date: "2023-10-15", subject: "رياضيات", time: "9:00 ص", type: "شهري", room: "قاعة 101" },
    { date: "2023-10-17", subject: "فيزياء", time: "11:00 ص", type: "نهائي", room: "قاعة 102" },
    { date: "2023-10-20", subject: "كيمياء", time: "1:00 م", type: "شهري", room: "قاعة 103" },
    { date: "2023-10-22", subject: "عربي", time: "9:00 ص", type: "نهائي", room: "قاعة 104" },
    { date: "2023-10-25", subject: "إنجليزي", time: "11:00 ص", type: "شهري", room: "قاعة 105" }
  ];

  const tableContainerVariants = {
    hidden: { opacity: 0 },
    show: {
      opacity: 1,
      transition: {
        staggerChildren: 0.15,
        delayChildren: 0.1
      }
    }
  };

  const rowVariants = {
    hidden: { opacity: 0, x: -30, scale: 0.95 },
    show: { 
      opacity: 1, 
      x: 0, 
      scale: 1,
      transition: { type: "spring", stiffness: 200, damping: 20 }
    }
  };

  const tabVariants = {
    hidden: { opacity: 0, y: 10 },
    show: { opacity: 1, y: 0, transition: { duration: 0.3 } },
    exit: { opacity: 0, y: -10, transition: { duration: 0.2 } }
  };

  return (
    <AnimatedPage className="relative min-h-screen bg-[#020617] text-slate-50 selection:bg-cyan-500/30" dir="rtl">
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[10%] right-[10%] w-[600px] h-[600px] bg-cyan-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-[10%] left-[10%] w-[500px] h-[500px] bg-fuchsia-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
        <div className="absolute top-[40%] left-[40%] w-[400px] h-[400px] bg-blue-900/10 rounded-full blur-[100px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
        
        <motion.nav 
          initial={{ opacity: 0, y: -20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-10 flex flex-col md:flex-row md:items-center justify-between gap-6 glass-panel rounded-2xl p-4 md:p-6"
        >
          <div className="flex items-center gap-4">
            <div className="p-3 bg-gradient-to-br from-cyan-500/20 to-fuchsia-500/20 rounded-xl border border-white/5">
              <Building2 className="w-6 h-6 text-cyan-400" />
            </div>
            <div>
              <h1 className="text-2xl font-bold bg-gradient-to-r from-white via-cyan-100 to-slate-400 bg-clip-text text-transparent">
                لوحة الإدارة
              </h1>
              <p className="text-xs text-slate-400 mt-1">البرامج الأسبوعية والامتحانية وبيانات المدرسة</p>
            </div>
          </div>

          <ul className="flex flex-wrap gap-3">
            {[
              { label: 'الرئيسية', path: '/Main', active: false },
              { label: 'الطلاب', path: '/Students', active: false },
              { label: 'المعلمين', path: '/Teacher', active: false },
              { label: 'الإدارة', path: '/Mana', active: true }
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

        <motion.section 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="mb-12 glass-panel rounded-3xl p-8 hover:border-cyan-500/30 transition-colors duration-500"
        >
          <div className="grid gap-6 md:grid-cols-3">
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors cursor-pointer">
              <div className="p-3 bg-cyan-500/20 rounded-xl group-hover:scale-110 transition-transform">
                <Building2 className="w-5 h-5 text-cyan-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">اسم المدرسة</p>
                <p className="font-bold text-slate-200">{schoolInfo.name}</p>
              </div>
            </div>
            
            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors cursor-pointer">
              <div className="p-3 bg-fuchsia-500/20 rounded-xl group-hover:scale-110 transition-transform">
                <MapPin className="w-5 h-5 text-fuchsia-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">العنوان</p>
                <p className="font-bold text-slate-200">{schoolInfo.address}</p>
              </div>
            </div>

            <div className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/5 group hover:bg-white/10 transition-colors cursor-pointer">
              <div className="p-3 bg-amber-500/20 rounded-xl group-hover:scale-110 transition-transform">
                <Phone className="w-5 h-5 text-amber-400" />
              </div>
              <div>
                <p className="text-xs text-slate-400 mb-1">رقم الهاتف</p>
                <p className="font-bold text-slate-200" dir="ltr">{schoolInfo.phone}</p>
              </div>
            </div>
          </div>
        </motion.section>

        <section className="mb-16">
          <div className="flex items-center gap-3 mb-8">
            <motion.div 
              initial={{ rotate: -180, scale: 0 }}
              animate={{ rotate: 0, scale: 1 }}
              transition={{ type: "spring", stiffness: 200 }}
              className="p-2 bg-blue-500/20 rounded-lg border border-blue-500/20"
            >
              <Calendar className="w-6 h-6 text-blue-400" />
            </motion.div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-blue-200 bg-clip-text text-transparent">البرامج الأسبوعية</h2>
          </div>

          <div className="flex gap-4 mb-8 overflow-x-auto pb-2 custom-scrollbar">
            {Object.keys(customSchedules).map((tab) => (
              <button
                key={tab}
                onClick={() => setActiveTab(tab)}
                className={`relative px-6 py-3 rounded-xl font-bold whitespace-nowrap transition-all duration-300 ${
                  activeTab === tab 
                    ? 'text-cyan-400' 
                    : 'text-slate-400 hover:text-white bg-white/5 hover:bg-white/10 border border-white/5'
                }`}
              >
                {activeTab === tab && (
                  <motion.div
                    layoutId="activeTabIndicator"
                    className="absolute inset-0 bg-cyan-500/10 border border-cyan-500/30 rounded-xl"
                    transition={{ type: "spring", bounce: 0.2, duration: 0.6 }}
                  />
                )}
                <span className="relative z-10">{tab}</span>
              </button>
            ))}
          </div>

          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              variants={tabVariants}
              initial="hidden"
              animate="show"
              exit="exit"
              className="glass-panel rounded-3xl p-6 md:p-8 overflow-hidden hover:border-cyan-500/40 transition-colors duration-500"
            >
              <div className="overflow-x-auto custom-scrollbar pb-2">
                <table className="w-full text-right border-collapse min-w-[600px]">
                  <thead>
                    <tr className="border-b border-white/10 text-slate-400 text-sm">
                      <th className="py-4 pr-4 font-semibold w-24">اليوم</th>
                      <th className="py-4 pr-4 font-semibold">الحصة 1</th>
                      <th className="py-4 pr-4 font-semibold">الحصة 2</th>
                      <th className="py-4 pr-4 font-semibold">الحصة 3</th>
                    </tr>
                  </thead>
                  <motion.tbody 
                    variants={tableContainerVariants}
                    initial="hidden"
                    animate="show"
                  >
                    {customSchedules[activeTab].map((row, idx) => (
                      <motion.tr 
                        key={idx}
                        variants={rowVariants}
                        whileHover={{ 
                          scale: 1.01, 
                          backgroundColor: 'rgba(34,211,238,0.05)', 
                          boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                        }}
                        className="border-b border-white/5 last:border-0 cursor-pointer rounded-xl overflow-hidden"
                      >
                        <td className="py-5 pr-4 font-bold text-slate-200">
                          <span className="bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">{row.day}</span>
                        </td>
                        {row.periods.map((period, pIdx) => (
                          <td key={pIdx} className="py-5 pr-4 align-top">
                            <motion.div 
                              whileHover={{ x: -5 }}
                              className="flex flex-col gap-1.5"
                            >
                              <span className="text-sm font-bold text-white">{period.subject}</span>
                              <span className="text-xs text-cyan-400/80">{period.teacher}</span>
                            </motion.div>
                          </td>
                        ))}
                      </motion.tr>
                    ))}
                  </motion.tbody>
                </table>
              </div>
            </motion.div>
          </AnimatePresence>
        </section>

        <motion.section 
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, margin: "-100px" }}
          transition={{ duration: 0.8, type: "spring" }}
        >
          <div className="flex items-center gap-3 mb-8">
            <motion.div 
              initial={{ rotate: 180, scale: 0 }}
              whileInView={{ rotate: 0, scale: 1 }}
              viewport={{ once: true }}
              transition={{ type: "spring", stiffness: 200, delay: 0.2 }}
              className="p-2 bg-fuchsia-500/20 rounded-lg border border-fuchsia-500/20"
            >
              <FileText className="w-6 h-6 text-fuchsia-400" />
            </motion.div>
            <h2 className="text-2xl font-bold bg-gradient-to-r from-white to-fuchsia-200 bg-clip-text text-transparent">البرنامج الامتحاني</h2>
          </div>

          <div className="glass-panel rounded-3xl p-6 md:p-8 hover:border-fuchsia-500/40 transition-colors duration-500">
            <div className="overflow-x-auto custom-scrollbar">
              <table className="w-full text-right border-collapse min-w-[700px]">
                <thead>
                  <tr className="border-b border-white/10 text-slate-400 text-sm">
                    <th className="py-4 pr-4 font-semibold">التاريخ</th>
                    <th className="py-4 pr-4 font-semibold">المادة</th>
                    <th className="py-4 pr-4 font-semibold">الوقت</th>
                    <th className="py-4 pr-4 font-semibold">النوع</th>
                    <th className="py-4 pr-4 font-semibold">القاعة</th>
                  </tr>
                </thead>
                <motion.tbody
                  variants={tableContainerVariants}
                  initial="hidden"
                  whileInView="show"
                  viewport={{ once: true }}
                >
                  {examSchedule.map((row, idx) => (
                    <motion.tr 
                      key={idx}
                      variants={rowVariants}
                      whileHover={{ 
                        scale: 1.01, 
                        backgroundColor: 'rgba(217,70,239,0.05)',
                        boxShadow: '0 4px 15px rgba(0,0,0,0.1)'
                      }}
                      className="border-b border-white/5 last:border-0 cursor-pointer"
                    >
                      <td className="py-5 pr-4 text-sm font-bold text-slate-300">
                         <span className="bg-white/5 px-3 py-1.5 rounded-lg border border-white/5">{row.date}</span>
                      </td>
                      <td className="py-5 pr-4 text-base font-bold text-white">{row.subject}</td>
                      <td className="py-5 pr-4 text-sm">
                        <span className="flex items-center gap-1.5 text-amber-300 bg-amber-500/10 w-fit px-2 py-1 rounded-md border border-amber-500/20">
                          <Clock className="w-4 h-4" />
                          {row.time}
                        </span>
                      </td>
                      <td className="py-5 pr-4">
                        <span className={`px-3 py-1.5 rounded-md text-xs font-bold shadow-sm ${row.type === 'نهائي' ? 'bg-fuchsia-500/20 text-fuchsia-300 border border-fuchsia-500/30' : 'bg-emerald-500/20 text-emerald-300 border border-emerald-500/30'}`}>
                          {row.type}
                        </span>
                      </td>
                      <td className="py-5 pr-4 text-sm text-purple-300 font-medium">
                         <span className="bg-purple-500/10 px-2 py-1 rounded border border-purple-500/20">{row.room}</span>
                      </td>
                    </motion.tr>
                  ))}
                </motion.tbody>
              </table>
            </div>
          </div>
        </motion.section>

      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          height: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(34,211,238,0.3);
        }
      `}</style>
    </AnimatedPage>
  );
}

export default Mana;