import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import {
  Hand,
  Mic,
  Volume2,
  Building2,
  ArrowRight,
  CheckCircle2,
  Users,
  Globe,
  Shield,
  Zap,
  Heart,
  ChevronDown,
  Menu,
  X,
  Play,
  MessageSquare,
  Ear,
  Smartphone
} from 'lucide-react';

// ============ NAVBAR ============
function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { label: 'Imkoniyatlar', href: '#features' },
    { label: 'Qanday ishlaydi', href: '#how-it-works' },
    { label: 'Foydalanish', href: '#use-cases' },
    { label: 'Biz haqimizda', href: '#about' },
  ];

  return (
    <motion.nav
      initial={{ y: -100 }}
      animate={{ y: 0 }}
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/90 backdrop-blur-lg shadow-lg' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16 md:h-20">
          <a href="#" className="flex items-center gap-2">
            <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
              <Hand className="w-5 h-5 text-white" />
            </div>
            <span className={`text-xl font-bold ${scrolled ? 'text-gray-900' : 'text-white'}`}>
              Imkon <span className="text-blue-500">AI</span>
            </span>
          </a>

          <div className="hidden md:flex items-center gap-8">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                className={`text-sm font-medium transition-colors hover:text-blue-500 ${
                  scrolled ? 'text-gray-700' : 'text-white/90'
                }`}
              >
                {link.label}
              </a>
            ))}
            <a
              href="#demo"
              className="px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white text-sm font-semibold rounded-full hover:shadow-lg hover:shadow-blue-500/25 transition-all"
            >
              Bepul sinash
            </a>
          </div>

          <button
            onClick={() => setMobileOpen(!mobileOpen)}
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-gray-900' : 'text-white'}`}
          >
            {mobileOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
          </button>
        </div>
      </div>

      <AnimatePresence>
        {mobileOpen && (
          <motion.div
            initial={{ opacity: 0, height: 0 }}
            animate={{ opacity: 1, height: 'auto' }}
            exit={{ opacity: 0, height: 0 }}
            className="md:hidden bg-white/95 backdrop-blur-lg border-t"
          >
            <div className="px-4 py-4 space-y-3">
              {navLinks.map((link) => (
                <a
                  key={link.href}
                  href={link.href}
                  onClick={() => setMobileOpen(false)}
                  className="block text-gray-700 font-medium py-2"
                >
                  {link.label}
                </a>
              ))}
              <a
                href="#demo"
                className="block w-full text-center px-5 py-2.5 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full"
              >
                Bepul sinash
              </a>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </motion.nav>
  );
}

// ============ HERO ============
function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden">
      {/* Background */}
      <div className="absolute inset-0 bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950" />
      <div className="absolute inset-0 opacity-30">
        <div className="absolute top-20 left-10 w-72 h-72 bg-blue-500 rounded-full blur-[120px]" />
        <div className="absolute bottom-20 right-10 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] h-[600px] bg-cyan-500 rounded-full blur-[200px] opacity-20" />
      </div>

      {/* Grid pattern */}
      <div className="absolute inset-0 opacity-10" style={{
        backgroundImage: 'radial-gradient(circle at 1px 1px, rgba(255,255,255,0.3) 1px, transparent 0)',
        backgroundSize: '40px 40px'
      }} />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 md:py-40">
        <div className="grid lg:grid-cols-2 gap-12 items-center">
          <motion.div
            initial={{ opacity: 0, x: -50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8 }}
          >
            <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 border border-white/20 mb-6">
              <span className="w-2 h-2 rounded-full bg-green-400 animate-pulse" />
              <span className="text-sm text-white/80">AI texnologiyasi bilan ishlaydi</span>
            </div>

            <h1 className="text-4xl sm:text-5xl lg:text-6xl font-bold text-white leading-tight mb-6">
              Har bir inson uchun{' '}
              <span className="text-gradient">erkin muloqot</span>{' '}
              imkoniyati
            </h1>

            <p className="text-lg text-white/70 mb-8 max-w-lg">
              Eshitish va nutqida cheklovlari bo'lgan insonlar uchun sun'iy intellekt yordamida 
              yaratilgan inklyuziv muloqot platformasi. Imo-ishoralar, ovoz va matn — hammasi bir joyda.
            </p>

            <div className="flex flex-col sm:flex-row gap-4">
              <a
                href="#demo"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-gradient-to-r from-blue-600 to-purple-600 text-white font-semibold rounded-full hover:shadow-xl hover:shadow-blue-500/30 transition-all hover:scale-105"
              >
                <Play className="w-5 h-5" />
                Platformani ko'rish
              </a>
              <a
                href="#features"
                className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border border-white/20 text-white font-semibold rounded-full hover:bg-white/20 transition-all"
              >
                Batafsil ma'lumot
                <ArrowRight className="w-5 h-5" />
              </a>
            </div>

            <div className="flex items-center gap-8 mt-10">
              <div className="text-center">
                <div className="text-2xl font-bold text-white">50K+</div>
                <div className="text-xs text-white/60">Foydalanuvchilar</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">98%</div>
                <div className="text-xs text-white/60">Aniqlik</div>
              </div>
              <div className="w-px h-10 bg-white/20" />
              <div className="text-center">
                <div className="text-2xl font-bold text-white">24/7</div>
                <div className="text-xs text-white/60">Xizmat</div>
              </div>
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 50 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.8, delay: 0.2 }}
            className="hidden lg:block"
          >
            <div className="relative">
              {/* Main illustration card */}
              <div className="relative rounded-3xl overflow-hidden shadow-2xl animate-float">
                <img
                  src="https://image.qwenlm.ai/generated-images/8196586a-80fc-4787-91fc-009a97797190/_result.png"
                  alt="Imkon AI - Inklyuziv muloqot platformasi"
                  className="w-full h-auto rounded-3xl"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-slate-900/50 to-transparent" />
              </div>

              {/* Floating cards */}
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1 }}
                className="absolute -bottom-6 -left-6 glass-card rounded-2xl p-4 flex items-center gap-3"
              >
                <div className="w-10 h-10 rounded-full bg-green-500/20 flex items-center justify-center">
                  <CheckCircle2 className="w-5 h-5 text-green-400" />
                </div>
                <div>
                  <div className="text-sm font-semibold text-white">Tarjima tayyor</div>
                  <div className="text-xs text-white/60">"Salom, sizga qanday yordam bera olaman?"</div>
                </div>
              </motion.div>

              <motion.div
                initial={{ opacity: 0, y: -20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 1.3 }}
                className="absolute -top-4 -right-4 glass-card rounded-2xl p-3 flex items-center gap-2"
              >
                <div className="w-8 h-8 rounded-full bg-purple-500/20 flex items-center justify-center">
                  <Mic className="w-4 h-4 text-purple-400" />
                </div>
                <span className="text-xs font-medium text-white">Ovozni aniqlash...</span>
              </motion.div>
            </div>
          </motion.div>
        </div>
      </div>

      {/* Scroll indicator */}
      <motion.div
        animate={{ y: [0, 10, 0] }}
        transition={{ repeat: Infinity, duration: 2 }}
        className="absolute bottom-8 left-1/2 -translate-x-1/2"
      >
        <ChevronDown className="w-6 h-6 text-white/50" />
      </motion.div>
    </section>
  );
}

// ============ FEATURES ============
function Features() {
  const features = [
    {
      icon: Hand,
      title: 'Imo-ishoradan matnga',
      description: 'Kamera orqali imo-ishoralarni real vaqtda matnga aylantirish. Sun\'iy intellekt yordamida yuqori aniqlikda tanib olish.',
      color: 'from-blue-500 to-cyan-500',
      bgColor: 'bg-blue-50',
      iconColor: 'text-blue-600',
    },
    {
      icon: Mic,
      title: 'Ovozdan matnga',
      description: 'Atrofingizdagi ovozli nutqni matnga aylantirish. Suhbatdoshingiz nima deyayotganini ekranda ko\'ring.',
      color: 'from-purple-500 to-pink-500',
      bgColor: 'bg-purple-50',
      iconColor: 'text-purple-600',
    },
    {
      icon: Volume2,
      title: 'Matndan ovozga',
      description: 'Yozgan matningizni tabiiy ovozli nutqqa aylantirish. O\'zbek tilida tabiiy ovoz bilan gapiring.',
      color: 'from-orange-500 to-red-500',
      bgColor: 'bg-orange-50',
      iconColor: 'text-orange-600',
    },
    {
      icon: Building2,
      title: 'Davlat xizmatlari',
      description: 'Shifoxona, bank va davlat idoralarida to\'siqsiz muloqot. Integratsiya qilingan tizimlar bilan ishlaydi.',
      color: 'from-green-500 to-emerald-500',
      bgColor: 'bg-green-50',
      iconColor: 'text-green-600',
    },
  ];

  return (
    <section id="features" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
            Imkoniyatlar
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            AI quvvati bilan <span className="text-gradient">to'liq muloqot</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Har bir insonning ovozini eshitish va tushunish — bizning asosiy maqsadimiz
          </p>
        </motion.div>

        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-6">
          {features.map((feature, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="group relative bg-white rounded-2xl p-6 shadow-sm hover:shadow-xl transition-all duration-300 hover:-translate-y-2 border border-gray-100"
            >
              <div className={`w-14 h-14 rounded-2xl ${feature.bgColor} flex items-center justify-center mb-5 group-hover:scale-110 transition-transform`}>
                <feature.icon className={`w-7 h-7 ${feature.iconColor}`} />
              </div>
              <h3 className="text-lg font-bold text-gray-900 mb-2">{feature.title}</h3>
              <p className="text-sm text-gray-600 leading-relaxed">{feature.description}</p>
              <div className={`absolute bottom-0 left-0 right-0 h-1 bg-gradient-to-r ${feature.color} rounded-b-2xl opacity-0 group-hover:opacity-100 transition-opacity`} />
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ HOW IT WORKS ============
function HowItWorks() {
  const steps = [
    {
      step: '01',
      title: 'Kamerani yoqing',
      description: 'Qurilmangiz kamerasini yoqing yoki mikrofonni faollashtiring',
      icon: Smartphone,
    },
    {
      step: '02',
      title: 'AI tahlil qiladi',
      description: 'Sun\'iy intellekt imo-ishora yoki ovozni real vaqtda tahlil qiladi',
      icon: Zap,
    },
    {
      step: '03',
      title: 'Natijani oling',
      description: 'Tarjima qilingan matn yoki ovozli javobni bir zumda qabul qiling',
      icon: MessageSquare,
    },
  ];

  return (
    <section id="how-it-works" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-purple-100 text-purple-700 text-sm font-semibold rounded-full mb-4">
            Qanday ishlaydi
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            3 oddiy qadam bilan <span className="text-gradient">muloqot qiling</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Murakkab texnologiya — oddiy foydalanish. Har kim uchun tushunarli interfeys
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {steps.map((step, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.2 }}
              className="relative text-center"
            >
              {index < steps.length - 1 && (
                <div className="hidden md:block absolute top-16 left-[60%] w-[80%] h-0.5 bg-gradient-to-r from-blue-300 to-purple-300" />
              )}
              <div className="relative inline-flex items-center justify-center w-32 h-32 rounded-full bg-gradient-to-br from-blue-50 to-purple-50 mb-6">
                <step.icon className="w-12 h-12 text-blue-600" />
                <div className="absolute -top-2 -right-2 w-10 h-10 rounded-full bg-gradient-to-br from-blue-600 to-purple-600 flex items-center justify-center">
                  <span className="text-sm font-bold text-white">{step.step}</span>
                </div>
              </div>
              <h3 className="text-xl font-bold text-gray-900 mb-2">{step.title}</h3>
              <p className="text-gray-600">{step.description}</p>
            </motion.div>
          ))}
        </div>

        {/* Demo Preview */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          id="demo"
          className="mt-20"
        >
          <div className="bg-gradient-to-br from-slate-900 to-blue-950 rounded-3xl p-8 md:p-12 overflow-hidden relative">
            <div className="absolute inset-0 opacity-20">
              <div className="absolute top-10 right-10 w-40 h-40 bg-blue-500 rounded-full blur-[80px]" />
              <div className="absolute bottom-10 left-10 w-60 h-60 bg-purple-500 rounded-full blur-[100px]" />
            </div>
            <div className="relative grid md:grid-cols-2 gap-8 items-center">
              <div>
                <h3 className="text-2xl md:text-3xl font-bold text-white mb-4">
                  Jonli namoyishni ko'ring
                </h3>
                <p className="text-white/70 mb-6">
                  Imkon AI platformasi qanday ishlashini o'zingiz sinab ko'ring. 
                  Imo-ishoralar, ovozli nutq va matn — barchasini bir platformada sinab ko'ring.
                </p>
                <div className="space-y-3">
                  {['Real vaqtda tarjima', 'O\'zbek tilida ishlaydi', 'Bepul sinov versiyasi'].map((item, i) => (
                    <div key={i} className="flex items-center gap-3">
                      <CheckCircle2 className="w-5 h-5 text-green-400" />
                      <span className="text-white/80">{item}</span>
                    </div>
                  ))}
                </div>
              </div>
              <div className="bg-white/10 backdrop-blur-sm rounded-2xl p-6 border border-white/20">
                <div className="flex items-center gap-3 mb-4">
                  <div className="w-3 h-3 rounded-full bg-red-400" />
                  <div className="w-3 h-3 rounded-full bg-yellow-400" />
                  <div className="w-3 h-3 rounded-full bg-green-400" />
                </div>
                <div className="space-y-4">
                  <div className="flex items-start gap-3">
                    <div className="w-8 h-8 rounded-full bg-blue-500/30 flex items-center justify-center shrink-0">
                      <Hand className="w-4 h-4 text-blue-300" />
                    </div>
                    <div className="bg-white/10 rounded-xl rounded-tl-none p-3">
                      <p className="text-sm text-white/80">👋 Salom! Men eshitish qobiliyati cheklanganman.</p>
                    </div>
                  </div>
                  <div className="flex items-start gap-3 flex-row-reverse">
                    <div className="w-8 h-8 rounded-full bg-purple-500/30 flex items-center justify-center shrink-0">
                      <Volume2 className="w-4 h-4 text-purple-300" />
                    </div>
                    <div className="bg-blue-600/30 rounded-xl rounded-tr-none p-3">
                      <p className="text-sm text-white/80">🔊 "Salom! Sizga qanday yordam bera olaman?"</p>
                    </div>
                  </div>
                  <div className="flex items-center gap-2 px-3 py-2 bg-green-500/20 rounded-lg">
                    <Zap className="w-4 h-4 text-green-400" />
                    <span className="text-xs text-green-300">AI tarjima muvaffaqiyatli — 99.2% aniqlik</span>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============ USE CASES ============
function UseCases() {
  const cases = [
    {
      icon: Building2,
      title: 'Davlat idoralari',
      description: 'Fuqarolar xizmatlari markazlari, pasport bo\'limlari va boshqa davlat tashkilotlarida to\'siqsiz muloqot.',
      items: ['Hujjat rasmiylashtirish', 'Ariza topshirish', 'Maslahat xizmatlari'],
      gradient: 'from-blue-600 to-blue-800',
    },
    {
      icon: Heart,
      title: 'Shifoxonalar',
      description: 'Tibbiy muassasalarda bemor va shifokor o\'rtasidagi muloqotni osonlashtirish.',
      items: ['Qabul va ro\'yxatga olish', 'Shifokor maslahati', 'Dori buyurtmasi'],
      gradient: 'from-rose-600 to-pink-800',
    },
    {
      icon: Shield,
      title: 'Banklar',
      description: 'Moliyaviy xizmatlardan foydalanishda to\'liq inklyuziv muhit yaratish.',
      items: ['Hisob ochish', 'Kredit rasmiylashtirish', 'Maslahat xizmati'],
      gradient: 'from-emerald-600 to-teal-800',
    },
  ];

  return (
    <section id="use-cases" className="py-24 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
          className="text-center mb-16"
        >
          <span className="inline-block px-4 py-1.5 bg-green-100 text-green-700 text-sm font-semibold rounded-full mb-4">
            Foydalanish joylari
          </span>
          <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-4">
            Har bir muassasada <span className="text-gradient">inklyuziv muhit</span>
          </h2>
          <p className="text-lg text-gray-600 max-w-2xl mx-auto">
            Imkon AI davlat xizmatlari, tibbiyot va moliya sohasida to'liq integratsiya qilinishi mumkin
          </p>
        </motion.div>

        <div className="grid md:grid-cols-3 gap-8">
          {cases.map((item, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, y: 30 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.15 }}
              className="group bg-white rounded-3xl overflow-hidden shadow-sm hover:shadow-xl transition-all duration-300"
            >
              <div className={`bg-gradient-to-br ${item.gradient} p-8`}>
                <item.icon className="w-12 h-12 text-white/90 mb-4" />
                <h3 className="text-xl font-bold text-white">{item.title}</h3>
              </div>
              <div className="p-6">
                <p className="text-gray-600 mb-4">{item.description}</p>
                <ul className="space-y-2">
                  {item.items.map((subItem, i) => (
                    <li key={i} className="flex items-center gap-2 text-sm text-gray-700">
                      <CheckCircle2 className="w-4 h-4 text-green-500 shrink-0" />
                      {subItem}
                    </li>
                  ))}
                </ul>
              </div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ STATS ============
function Stats() {
  const stats = [
    { value: '50,000+', label: 'Faol foydalanuvchilar', icon: Users },
    { value: '98%', label: 'Tarjima aniqligi', icon: Zap },
    { value: '15+', label: 'Qo\'llab-quvvatlanadigan tillar', icon: Globe },
    { value: '200+', label: 'Hamkor tashkilotlar', icon: Building2 },
  ];

  return (
    <section className="py-20 bg-gradient-to-br from-slate-900 via-blue-950 to-purple-950 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 left-1/4 w-96 h-96 bg-blue-500 rounded-full blur-[150px]" />
        <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-purple-500 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
          {stats.map((stat, index) => (
            <motion.div
              key={index}
              initial={{ opacity: 0, scale: 0.8 }}
              whileInView={{ opacity: 1, scale: 1 }}
              viewport={{ once: true }}
              transition={{ delay: index * 0.1 }}
              className="text-center"
            >
              <div className="w-14 h-14 mx-auto rounded-2xl bg-white/10 flex items-center justify-center mb-4">
                <stat.icon className="w-7 h-7 text-blue-400" />
              </div>
              <div className="text-3xl md:text-4xl font-bold text-white mb-1">{stat.value}</div>
              <div className="text-sm text-white/60">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </div>
    </section>
  );
}

// ============ ABOUT ============
function About() {
  return (
    <section id="about" className="py-24 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-16 items-center">
          <motion.div
            initial={{ opacity: 0, x: -30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
          >
            <span className="inline-block px-4 py-1.5 bg-blue-100 text-blue-700 text-sm font-semibold rounded-full mb-4">
              Biz haqimizda
            </span>
            <h2 className="text-3xl sm:text-4xl font-bold text-gray-900 mb-6">
              Inklyuziv jamiyat — <span className="text-gradient">barchamizning mas'uliyatimiz</span>
            </h2>
            <p className="text-lg text-gray-600 mb-6">
              Imkon AI — bu shunchaki texnologiya emas, bu har bir insonning jamiyatda 
              to'liq ishtirok etish huquqini ta'minlashga qaratilgan harakat.
            </p>
            <p className="text-gray-600 mb-8">
              Dunyo bo'ylab 466 milliondan ortiq odam eshitish qobiliyati cheklovlari bilan yashaydi. 
              O'zbekistonda 30,000 dan ortiq kar va eshitish qobiliyati cheklangan fuqarolar bor. 
              Biz ularning har biriga ovoz berishni maqsad qilganmiz.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { icon: Ear, text: 'Eshitish qobiliyati cheklanganlar uchun' },
                { icon: MessageSquare, text: 'Nutqida cheklovlari borlar uchun' },
                { icon: Users, text: 'Oilalar va yaqinlar uchun' },
                { icon: Globe, text: 'Jamiyatning barcha a\'zolari uchun' },
              ].map((item, i) => (
                <div key={i} className="flex items-start gap-3">
                  <div className="w-8 h-8 rounded-lg bg-blue-50 flex items-center justify-center shrink-0">
                    <item.icon className="w-4 h-4 text-blue-600" />
                  </div>
                  <span className="text-sm text-gray-700">{item.text}</span>
                </div>
              ))}
            </div>
          </motion.div>

          <motion.div
            initial={{ opacity: 0, x: 30 }}
            whileInView={{ opacity: 1, x: 0 }}
            viewport={{ once: true }}
            className="relative"
          >
            <div className="bg-gradient-to-br from-blue-50 to-purple-50 rounded-3xl p-8">
              <div className="space-y-6">
                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center gap-3 mb-3">
                    <div className="w-10 h-10 rounded-full bg-gradient-to-br from-blue-500 to-purple-500 flex items-center justify-center">
                      <Hand className="w-5 h-5 text-white" />
                    </div>
                    <div>
                      <div className="font-semibold text-gray-900">Missiyamiz</div>
                      <div className="text-xs text-gray-500">Imkon AI jamoasi</div>
                    </div>
                  </div>
                  <p className="text-sm text-gray-600">
                    "Har bir inson o'z ovozini eshittira olishi kerak. Biz texnologiya orqali 
                    bu imkoniyatni hammaga beramiz."
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-4">
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <div className="text-2xl font-bold text-blue-600">2023</div>
                    <div className="text-xs text-gray-500">Tashkil etilgan</div>
                  </div>
                  <div className="bg-white rounded-xl p-4 shadow-sm text-center">
                    <div className="text-2xl font-bold text-purple-600">25+</div>
                    <div className="text-xs text-gray-500">Jamoa a'zolari</div>
                  </div>
                </div>

                <div className="bg-white rounded-2xl p-5 shadow-sm">
                  <div className="flex items-center gap-2 mb-3">
                    <Heart className="w-5 h-5 text-red-500" />
                    <span className="font-semibold text-gray-900 text-sm">Ijtimoiy ta'sir</span>
                  </div>
                  <p className="text-sm text-gray-600">
                    Bugungi kunda Imkon AI yordamida kuniga 5,000+ muloqot muvaffaqiyatli amalga oshirilmoqda.
                  </p>
                </div>
              </div>
            </div>
          </motion.div>
        </div>
      </div>
    </section>
  );
}

// ============ CTA ============
function CTA() {
  return (
    <section className="py-24 bg-gradient-to-br from-blue-600 via-blue-700 to-purple-700 relative overflow-hidden">
      <div className="absolute inset-0 opacity-20">
        <div className="absolute top-0 right-0 w-96 h-96 bg-white rounded-full blur-[150px]" />
        <div className="absolute bottom-0 left-0 w-96 h-96 bg-purple-300 rounded-full blur-[150px]" />
      </div>

      <div className="relative max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true }}
        >
          <h2 className="text-3xl sm:text-4xl md:text-5xl font-bold text-white mb-6">
            Inklyuziv kelajakni birga quramiz
          </h2>
          <p className="text-lg text-white/80 mb-8 max-w-2xl mx-auto">
            Imkon AI platformasini bepul sinab ko'ring va muloqotda yangi imkoniyatlarni kashf eting. 
            Har bir inson uchun erkin muloqot — bu bizning kelajagimiz.
          </p>
          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <a
              href="#demo"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white text-blue-700 font-bold rounded-full hover:shadow-xl hover:scale-105 transition-all"
            >
              <Play className="w-5 h-5" />
              Bepul boshlash
            </a>
            <a
              href="#features"
              className="inline-flex items-center justify-center gap-2 px-8 py-4 bg-white/10 border-2 border-white/30 text-white font-semibold rounded-full hover:bg-white/20 transition-all"
            >
              Hamkorlik taklif qilish
              <ArrowRight className="w-5 h-5" />
            </a>
          </div>
        </motion.div>
      </div>
    </section>
  );
}

// ============ FOOTER ============
function Footer() {
  return (
    <footer className="bg-slate-900 text-white py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-4 gap-8 mb-12">
          <div className="md:col-span-1">
            <div className="flex items-center gap-2 mb-4">
              <div className="w-10 h-10 rounded-xl bg-gradient-to-br from-blue-500 to-purple-600 flex items-center justify-center">
                <Hand className="w-5 h-5 text-white" />
              </div>
              <span className="text-xl font-bold">
                Imkon <span className="text-blue-400">AI</span>
              </span>
            </div>
            <p className="text-sm text-gray-400 mb-4">
              Eshitish va nutqida cheklovlari bo'lgan insonlar uchun AI yordamida muloqot platformasi.
            </p>
            <div className="flex gap-3">
              {['facebook', 'instagram', 'twitter', 'youtube'].map((social) => (
                <a
                  key={social}
                  href="#"
                  className="w-9 h-9 rounded-lg bg-white/10 flex items-center justify-center hover:bg-blue-600 transition-colors"
                >
                  <i className={`fab fa-${social} text-sm`} />
                </a>
              ))}
            </div>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Platforma</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#features" className="hover:text-white transition-colors">Imo-ishora tarjimon</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Ovoz-matn</a></li>
              <li><a href="#features" className="hover:text-white transition-colors">Matn-ovoz</a></li>
              <li><a href="#demo" className="hover:text-white transition-colors">Bepul sinash</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Hamkorlik</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li><a href="#" className="hover:text-white transition-colors">Davlat idoralari</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Shifoxonalar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Banklar</a></li>
              <li><a href="#" className="hover:text-white transition-colors">Ta'lim muassasalari</a></li>
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-4">Bog'lanish</h4>
            <ul className="space-y-2 text-sm text-gray-400">
              <li className="flex items-center gap-2">
                <i className="fas fa-envelope text-xs" />
                info@imkonai.uz
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-phone text-xs" />
                +998 71 200 00 00
              </li>
              <li className="flex items-center gap-2">
                <i className="fas fa-map-marker-alt text-xs" />
                Toshkent, O'zbekiston
              </li>
            </ul>
          </div>
        </div>

        <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row items-center justify-between gap-4">
          <p className="text-sm text-gray-500">
            © 2024 Imkon AI. Barcha huquqlar himoyalangan.
          </p>
          <div className="flex gap-6 text-sm text-gray-500">
            <a href="#" className="hover:text-white transition-colors">Maxfiylik siyosati</a>
            <a href="#" className="hover:text-white transition-colors">Foydalanish shartlari</a>
          </div>
        </div>
      </div>
    </footer>
  );
}

// ============ MAIN APP ============
export default function App() {
  return (
    <div className="min-h-screen">
      <Navbar />
      <Hero />
      <Features />
      <HowItWorks />
      <UseCases />
      <Stats />
      <About />
      <CTA />
      <Footer />
    </div>
  );
}
