import { useNavigate } from "react-router-dom";
import { motion } from "framer-motion";
import { UserPlus, ArrowRight, Search, GraduationCap, ShieldAlert } from "lucide-react";
import AnimatedPage from "./AnimatedPage";

function Teacher() {
  const navigate = useNavigate();

  const fields = [
    { id: "firstName", label: "اسم المعلم", placeholder: "أدخل اسم المعلم" },
    { id: "lastName", label: "الكنية", placeholder: "أدخل كنية المعلم" },
    { id: "grade", label: "المرحلة", placeholder: "مثال: الإعدادية" },
    { id: "section", label: "المادة", placeholder: "مثال: رياضيات" },
    { id: "phone", label: "رقم الهاتف", placeholder: "مثال: 099" },
    { id: "address", label: "العنوان", placeholder: "مثال: دمشق" },
    { id: "password", label: "كلمة السر", placeholder: "مثال: ***", type: "password" },
    { id: "teacherId", label: "الرقم الوظيفي (ID)", placeholder: "مثال: 123" },
  ];

  const teacherRows = Array(15).fill({ name: "محمد محمد", grade: "السابع", section: "العلوم" });

  const containerVariants = {
    hidden: { opacity: 0 },
    show: { opacity: 1, transition: { staggerChildren: 0.1 } }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 300, damping: 24 } }
  };

  return (
    <AnimatedPage className="relative min-h-screen bg-[#020617] text-slate-50 selection:bg-fuchsia-500/30" dir="rtl">
      {/* Dynamic Background */}
      <div className="fixed inset-0 overflow-hidden pointer-events-none">
        <div className="absolute top-[-10%] right-[-5%] w-[500px] h-[500px] bg-fuchsia-900/20 rounded-full blur-[120px] mix-blend-screen"></div>
        <div className="absolute bottom-[-10%] left-[-5%] w-[600px] h-[600px] bg-purple-900/10 rounded-full blur-[120px] mix-blend-screen"></div>
      </div>

      <div className="relative z-10 mx-auto w-full max-w-7xl px-4 py-8 md:px-8">
        
        {/* Header & Back Button */}
        <motion.div 
          initial={{ opacity: 0, x: 20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center gap-4 mb-8"
        >
          <button 
            onClick={() => navigate('/Main')}
            className="p-3 bg-white/5 hover:bg-white/10 rounded-xl border border-white/10 transition-all hover:-translate-x-1"
          >
            <ArrowRight className="w-5 h-5 text-slate-300" />
          </button>
          <div>
            <h1 className="text-3xl font-bold bg-gradient-to-r from-white via-fuchsia-100 to-slate-400 bg-clip-text text-transparent">
              إدارة المعلمين
            </h1>
            <p className="text-slate-400 text-sm mt-1">إضافة وعرض سجلات الكادر التدريسي</p>
          </div>
        </motion.div>

        <div className="grid gap-8 lg:grid-cols-[1fr_1.5fr] items-start">
          
          {/* Add Teacher Form */}
          <motion.section 
            variants={containerVariants}
            initial="hidden"
            animate="show"
            className="glass-panel rounded-3xl p-6 md:p-8"
          >
            <div className="flex items-center gap-3 mb-8">
              <div className="p-3 bg-fuchsia-500/20 rounded-xl border border-fuchsia-500/20">
                <UserPlus className="w-6 h-6 text-fuchsia-400" />
              </div>
              <h2 className="text-xl font-bold">إضافة معلم جديد</h2>
            </div>

            <form className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-1 gap-5">
              {fields.map((field, idx) => (
                <motion.div variants={itemVariants} key={idx} className="space-y-1.5">
                  <label htmlFor={field.id} className="text-xs font-semibold text-slate-300 ml-1">
                    {field.label}
                  </label>
                  <input
                    id={field.id}
                    type={field.type || "text"}
                    placeholder={field.placeholder}
                    className="w-full rounded-xl border border-white/10 bg-black/20 py-3 px-4 text-sm text-white placeholder:text-slate-600 outline-none transition-all focus:border-fuchsia-400/50 focus:bg-slate-900/80 focus:ring-4 focus:ring-fuchsia-400/10"
                  />
                </motion.div>
              ))}

              <motion.div variants={itemVariants} className="pt-4 md:col-span-2 lg:col-span-1">
                <button
                  type="button"
                  className="w-full rounded-xl bg-fuchsia-500 hover:bg-fuchsia-400 text-slate-950 py-4 font-bold transition-all hover:shadow-[0_0_20px_rgba(217,70,239,0.4)] focus:scale-[0.98] active:scale-95"
                >
                  حفظ السجل
                </button>
              </motion.div>
            </form>

            <motion.div variants={itemVariants} className="mt-8 rounded-2xl bg-amber-500/10 border border-amber-500/20 p-4 flex gap-3">
              <ShieldAlert className="w-5 h-5 text-amber-400 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold text-amber-200">تنبيه هام</p>
                <p className="text-xs text-amber-200/70 mt-1 leading-relaxed">
                  الرجاء التأكد من صحة الاختصاص والمرحلة الدراسية لضمان توزيع الجدول بشكل صحيح.
                </p>
              </div>
            </motion.div>
          </motion.section>

          {/* Teachers List */}
          <motion.section 
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: 0.2, duration: 0.6 }}
            className="glass-panel rounded-3xl p-6 md:p-8 flex flex-col h-[850px]"
          >
            <div className="flex flex-col md:flex-row md:items-center justify-between gap-4 mb-6">
              <div className="flex items-center gap-3">
                <div className="p-3 bg-purple-500/20 rounded-xl border border-purple-500/20">
                  <GraduationCap className="w-6 h-6 text-purple-400" />
                </div>
                <h2 className="text-xl font-bold">سجل المعلمين</h2>
              </div>
              
              <div className="relative w-full md:w-64">
                <Search className="absolute right-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-500" />
                <input 
                  type="text" 
                  placeholder="بحث عن معلم..." 
                  className="w-full bg-black/20 border border-white/10 rounded-xl py-2.5 pr-10 pl-4 text-sm outline-none focus:border-fuchsia-500/50 transition-colors"
                />
              </div>
            </div>

            <div className="flex-1 overflow-auto pr-2 custom-scrollbar">
              <table className="w-full text-right border-collapse">
                <thead className="sticky top-0 bg-[#060f22]/90 backdrop-blur-md z-10">
                  <tr className="border-b border-white/5 text-sm text-slate-400">
                    <th className="py-4 pr-4 font-medium">اسم المعلم</th>
                    <th className="py-4 pr-4 font-medium">المرحلة</th>
                    <th className="py-4 pr-4 font-medium">المادة</th>
                  </tr>
                </thead>
                <tbody className="text-sm">
                  {teacherRows.map((row, idx) => (
                    <motion.tr 
                      key={idx}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      transition={{ delay: idx * 0.05 }}
                      whileHover={{ backgroundColor: 'rgba(255,255,255,0.03)' }}
                      className="border-b border-white/5 last:border-0 transition-colors cursor-pointer"
                    >
                      <td className="py-4 pr-4 font-medium text-slate-200">{row.name}</td>
                      <td className="py-4 pr-4 text-slate-400">{row.grade}</td>
                      <td className="py-4 pr-4 text-fuchsia-300/80">{row.section}</td>
                    </motion.tr>
                  ))}
                </tbody>
              </table>
            </div>
          </motion.section>

        </div>
      </div>
      
      <style>{`
        .custom-scrollbar::-webkit-scrollbar {
          width: 6px;
        }
        .custom-scrollbar::-webkit-scrollbar-track {
          background: rgba(0,0,0,0.1);
        }
        .custom-scrollbar::-webkit-scrollbar-thumb {
          background: rgba(255,255,255,0.1);
          border-radius: 10px;
        }
        .custom-scrollbar::-webkit-scrollbar-thumb:hover {
          background: rgba(217,70,239,0.3); /* fuchsia-400 opacity */
        }
      `}</style>
    </AnimatedPage>
  );
}

export default Teacher;