import { useState } from 'react';
import { useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import axios from "axios";
function Loading() {
  const [username1, setUsername1] = useState('');
  const [password1, setpassword1] = useState('');
  const [message, setMessage] = useState('');
  const navigate4  = useNavigate();
  // دالة معالجة إرسال النموذج
  const handleSubmit = async (event) => {
  event.preventDefault();

  if (!username1.trim() || !password1.trim()) {
    setMessage('يرجى إدخال اسم المستخدم وكلمة المرور.');
    return;
  }
  else{
    navigate4('/Main')
  }

// try {
//   const response = await axios.post('http://127.0.0.1:8000/api/admin/login', {
//     User_Name: username1,
//     password: password1
//   });
//   if (response.status === 200) {
//     navigate4('/Main');
//   }
// } catch (error) {
//   setMessage('اسم المستخدم أو كلمة المرور غير صحيحة.');
// }
    // else{
    //   const response = axios.post('http://127.0.0.1:8000/api',{
    //     User_Name : username1,
    //     password : password1,
    //   });
    //   if(response.status === 200){
    //     console.log('success')
    //   }
          
    }
    // رسالة تجريبية توضح نجاح الإدخال (بدون ربط Backend)
  function Show(){
    setShowes(true);
  }
  
  return (
    
    // حاوية الصفحة كاملة بخلفية متحركة بعنوان SCHOOL MANAGEMENT
    <main className="relative min-h-screen overflow-hidden bg-gradient-to-br from-[#140b2d] via-[#1a2f63] to-[#082f49] text-white">
      {/* توهج ملون لإبراز الخلفية النصية */}
      <div className="pointer-events-none absolute -left-24 top-8 h-72 w-72 rounded-full bg-[#ff4fd8]/35 blur-3xl animate-floatSlow" />
      <div className="pointer-events-none absolute -right-20 bottom-0 h-80 w-80 rounded-full bg-[#46e4ff]/35 blur-3xl animate-floatReverse" />

      <div className="pointer-events-none absolute inset-0 flex flex-col justify-center gap-5 overflow-hidden px-6 opacity-55">
        <p className="bg-gradient-to-r from-[#ff84f4] via-[#86f7ff] to-[#d8ff7a] bg-clip-text text-center text-4xl font-black tracking-[0.35em] text-transparent md:text-6xl animate-textSlideLeft">
          SCHOOL MANAGEMENT
        </p>
        <p className="bg-gradient-to-r from-[#ffd37a] via-[#ff92df] to-[#9ea8ff] bg-clip-text text-center text-3xl font-extrabold tracking-[0.3em] text-transparent md:text-5xl animate-textSlideRight">
          SCHOOL MANAGEMENT
        </p>
        <p className="bg-gradient-to-r from-[#8be0ff] via-[#8fffd8] to-[#c6a0ff] bg-clip-text text-center text-4xl font-black tracking-[0.35em] text-transparent md:text-6xl animate-textSlideLeftDelay">
          SCHOOL MANAGEMENT
        </p>
        <p className="bg-gradient-to-r from-[#ff9fb8] via-[#89fffb] to-[#ffe18a] bg-clip-text text-center text-3xl font-extrabold tracking-[0.3em] text-transparent md:text-5xl animate-textPulseIn">
          SCHOOL MANAGEMENT
        </p>
      </div>

      {/* Vignette خفيف على الأطراف للتركيز على البطاقة في الوسط */}
      <div className="pointer-events-none absolute inset-0 bg-[radial-gradient(circle_at_center,transparent_34%,rgba(2,6,23,0.68)_100%)]" />

      
      <section className="relative z-10 mx-auto flex min-h-screen w-full max-w-6xl items-center justify-center px-6 py-10">
        
        <div className="w-full max-w-md rounded-3xl border border-white/25 bg-white/12 p-8 shadow-2xl shadow-fuchsia-900/25 backdrop-blur-xl animate-cardIn">
          
          <div className="mb-8 text-center">
            <span className="mb-3 inline-flex items-center gap-2 rounded-full border border-[#7ceeff]/50 bg-[#7ceeff]/15 px-4 py-1 text-sm font-medium text-[#c8f8ff]">
              
              <span className=" h-2 w-2 rounded-full bg-[#7ceeff] animate-pulse" />
              School Management
            </span>

            <h1 className="text-3xl font-bold tracking-tight ">تسجيل الدخول</h1>

            
            <p className="mt-2 text-sm text-slate-200/80">
              أدخل اسم المستخدم وكلمة المرور للوصول إلى لوحة إدارة المدرسة
            </p>
          </div>

          {/* هون بالفورم كان في تايب يساوي سابميت اذا حبيت الغي زر الاستدعاء تبع التسجيل */}
          <form onSubmit={handleSubmit} className="space-y-5">
            <div className="group">
              <label htmlFor="username1" className="mb-2 block text-sm font-medium text-slate-100/90">
                اسم المستخدم
              </label>
              <input
                id="username1"
                type="text"
                value={username1}
                onChange={(event) => setUsername1(event.target.value)}
                placeholder="أدخل اسم المستخدم"
                className="w-full rounded-xl border border-white/20 bg-slate-900/45 px-4 py-3 text-sm text-white placeholder:text-slate-300/60 outline-none transition-all duration-300 focus:border-[#87f8ff]/90 focus:ring-2 focus:ring-[#87f8ff]/35 group-hover:border-white/35"
              />
            </div>
            <div className="group">
               <label htmlFor="password1" className="mb-2 block text-sm font-medium text-slate-100/90">
                كلمة المرور
              </label>
              <input
                id="password1"
                type="password1"
                value={password1}
                onChange={(event) => setpassword1(event.target.value)}
                placeholder="أدخل كلمة المرور"
                className="w-full rounded-xl border border-white/20 bg-slate-900/45 px-4 py-3 text-sm text-white placeholder:text-slate-300/60 outline-none transition-all duration-300 focus:border-[#87f8ff]/90 focus:ring-2 focus:ring-[#87f8ff]/35 group-hover:border-white/35"
              />
            </div>
            <button
              type="submit"
              className="w-full rounded-xl bg-gradient-to-r from-[#67f7ff] via-[#7aa2ff] to-[#d06bff] px-4 py-3 font-semibold text-slate-950 shadow-lg shadow-fuchsia-500/35 transition-all duration-300 hover:-translate-y-0.5 hover:shadow-indigo-400/45 active:translate-y-0"
            >
              دخول إلى النظام
            </button>
          </form>
          {message && (
            <p className="mt-5 rounded-xl border border-white/20 bg-white/10 px-4 py-3 text-center text-sm text-slate-100 animate-fadeInUp">
              {message}
            </p>
          )}
        </div>
    
      </section>

      {/* تعريف keyframes مخصصة للحركات بدون مكتبات خارجية */}
      <style>{`
        @keyframes floatSlow {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(-18px) translateX(8px); }
        }

        @keyframes floatReverse {
          0%, 100% { transform: translateY(0px) translateX(0px); }
          50% { transform: translateY(16px) translateX(-10px); }
        }

        @keyframes textSlideLeft {
          0% {
            opacity: 0;
            transform: translateX(60px);
            filter: blur(4px);
          }
          25% {
            opacity: 1;
            filter: blur(0px);
          }
          50% {
            transform: translateX(-30px);
          }
          100% {
            opacity: 0.7;
            transform: translateX(40px);
          }
        }

        @keyframes textSlideRight {
          0% {
            opacity: 0;
            transform: translateX(-60px);
            filter: blur(4px);
          }
          25% {
            opacity: 1;
            filter: blur(0px);
          }
          50% {
            transform: translateX(30px);
          }
          100% {
            opacity: 0.7;
            transform: translateX(-40px);
          }
        }

        @keyframes textSlideLeftDelay {
          0%, 10% {
            opacity: 0;
            transform: translateX(70px);
          }
          35% {
            opacity: 1;
            transform: translateX(-20px);
          }
          70% {
            opacity: 0.95;
            transform: translateX(20px);
          }
          100% {
            opacity: 0.6;
            transform: translateX(-30px);
          }
        }

        @keyframes textPulseIn {
          0%, 15% {
            opacity: 0;
            transform: scale(0.92);
          }
          40% {
            opacity: 1;
            transform: scale(1.02);
          }
          70% {
            opacity: 0.95;
            transform: scale(1);
          }
          100% {
            opacity: 0.7;
            transform: scale(0.98);
          }
        }

        @keyframes cardIn {
          0% {
            opacity: 0;
            transform: translateY(18px) scale(0.98);
          }
          100% {
            opacity: 1;
            transform: translateY(0) scale(1);
          }
        }

        @keyframes fadeInUp {
          from {
            opacity: 0;
            transform: translateY(8px);
          }
          to {
            opacity: 1;
            transform: translateY(0);
          }
        }

        .animate-floatSlow {
          animation: floatSlow 7s ease-in-out infinite;
        }

        .animate-floatReverse {
          animation: floatReverse 8s ease-in-out infinite;
        }

        .animate-textSlideLeft {
          animation: textSlideLeft 11s ease-in-out infinite;
        }

        .animate-textSlideRight {
          animation: textSlideRight 12s ease-in-out infinite;
        }

        .animate-textSlideLeftDelay {
          animation: textSlideLeftDelay 13s ease-in-out infinite;
        }

        .animate-textPulseIn {
          animation: textPulseIn 10s ease-in-out infinite;
        }

        .animate-cardIn {
          animation: cardIn 700ms ease-out both;
        }

        .animate-fadeInUp {
          animation: fadeInUp 400ms ease-out both;
        } 

      `}</style>
    </main>
  );
}

export default Loading;
