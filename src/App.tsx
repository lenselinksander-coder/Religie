import { useState, useMemo } from "react";
import { 
  Sun, 
  Moon, 
  Anchor, 
  Compass, 
  MapPin, 
  BookOpen, 
  Users, 
  Calendar, 
  Flame, 
  Droplets, 
  Trees, 
  ShieldAlert, 
  Scale, 
  History, 
  Home, 
  Layers, 
  Heart, 
  Info, 
  Globe, 
  ChevronRight, 
  ChevronLeft, 
  UserCheck, 
  Feather, 
  HelpCircle, 
  Activity,
  ArrowRight,
  Sparkles,
  BookMarked,
  Layers3
} from "lucide-react";
import { motion, AnimatePresence } from "motion/react";
import { 
  timelineEvents, 
  cosmologyAspects, 
  rituals, 
  holySpaces, 
  ecoRegulations, 
  administrativeStructure, 
  soulAndEschatology, 
  spaceOrientation 
} from "./data";

export default function App() {
  // State for cosmological duality selection
  const [activeCosmo, setActiveCosmo] = useState<string>("Ama Lera Wulan");

  // State for timeline search & filter
  const [selectedCategory, setSelectedCategory] = useState<string>("Alles");
  const [searchTerm, setSearchTerm] = useState<string>("");
  const [timelineIndex, setTimelineIndex] = useState<number>(0);

  // State for main explorer tab
  const [activeExplorerTab, setActiveExplorerTab] = useState<string>("rituals");

  // State for selected ritual
  const [selectedRitualIndex, setSelectedRitualIndex] = useState<number>(0);

  // State for selected compass direction
  const [selectedDirection, setSelectedDirection] = useState<string>("Uak tukan wai matan");

  // State for general interactive notes/quiz feedback
  const [quizScore, setQuizScore] = useState<number | null>(null);
  const [quizAnswer, setQuizAnswer] = useState<string | null>(null);

  // Filtered timeline events based on category & search term
  const filteredEvents = useMemo(() => {
    return timelineEvents.filter(event => {
      const matchesCategory = selectedCategory === "Alles" || 
        (selectedCategory === "Pre-koloniaal" && event.category === "pre-colonial") ||
        (selectedCategory === "Missionarissen" && event.category === "missionary") ||
        (selectedCategory === "Academisch" && event.category === "academic") ||
        (selectedCategory === "Modern" && event.category === "modern");
      
      const matchesSearch = event.title.toLowerCase().includes(searchTerm.toLowerCase()) || 
        event.description.toLowerCase().includes(searchTerm.toLowerCase()) ||
        event.year.includes(searchTerm);
      
      return matchesCategory && matchesSearch;
    });
  }, [selectedCategory, searchTerm]);

  // Adjust active timeline index if filter changes length
  const activeEvent = useMemo(() => {
    if (filteredEvents.length === 0) return null;
    const idx = Math.min(timelineIndex, filteredEvents.length - 1);
    return filteredEvents[idx >= 0 ? idx : 0];
  }, [filteredEvents, timelineIndex]);

  // Handle quiz submission
  const handleQuizSubmit = (answer: string) => {
    setQuizAnswer(answer);
    if (answer === "Beide") {
      setQuizScore(1);
    } else {
      setQuizScore(0);
    }
  };

  // Reset quiz
  const handleQuizReset = () => {
    setQuizAnswer(null);
    setQuizScore(null);
  };

  return (
    <div className="min-h-screen bg-[#F5F2ED] text-[#2D2926] font-sans selection:bg-[#8C7B60]/20 selection:text-[#2D2926] p-2 sm:p-4 md:p-6">
      
      {/* DOUBLE ARTISTIC FRAME WRAPPER */}
      <div className="border-8 border-double border-[#D1C7B7] min-h-screen relative flex flex-col bg-[#F5F2ED] overflow-hidden rounded-sm">
        
        {/* GALLERY SOFT LIGHTS */}
        <div className="absolute top-0 left-0 w-full h-full overflow-hidden pointer-events-none z-0 opacity-15">
          <div className="absolute top-[-20%] left-[20%] w-[600px] h-[600px] rounded-full bg-[#8C7B60] blur-[180px]" />
          <div className="absolute bottom-[-20%] right-[20%] w-[700px] h-[700px] rounded-full bg-[#A68966] blur-[220px]" />
        </div>

        {/* HEADER HERO SECTION */}
        <header className="relative z-10 border-b border-[#D1C7B7] bg-[#F5F2ED]/90 backdrop-blur-md pt-12 pb-10 px-4 sm:px-6 lg:px-8">
          <div className="max-w-7xl mx-auto">
            <div className="flex flex-col md:flex-row md:items-center md:justify-between gap-6">
              <div>
                <div className="inline-flex items-center gap-2 bg-[#8C7B60]/10 text-[#8C7B60] border border-[#D1C7B7] px-3 py-1 rounded-full text-[10px] font-sans font-bold uppercase tracking-[0.15em] mb-3">
                  <Sparkles className="w-3.5 h-3.5" />
                  <span>Antropologische & Filosofische Visualisatie</span>
                </div>
                <h1 className="font-serif text-4xl sm:text-5xl md:text-6xl font-black italic text-[#1A1A1A] leading-tight tracking-tight">
                  Lera Wulan <span className="text-[#8C7B60] not-italic font-bold">Tanah Ekan</span>
                </h1>
                <p className="mt-3 text-base text-gray-600 max-w-3xl font-serif leading-relaxed">
                  Een interactieve verkenning van de kosmologische orde, rituele landschappen en sociale cohesie van het inheemse geloof van de Lamaholot-gemeenschap (Oost-Nusa Tenggara, Indonesië).
                </p>
              </div>
              <div className="shrink-0 flex items-center gap-3 bg-[#FAF8F5] border border-[#D1C7B7] p-4 rounded-2xl max-w-sm shadow-sm">
                <BookMarked className="w-10 h-10 text-[#8C7B60] shrink-0" />
                <div>
                  <p className="text-xs text-[#8C7B60] uppercase font-mono tracking-wider font-semibold">Gebaseerd op</p>
                  <p className="text-sm font-semibold text-[#1A1A1A]">Agama Koda & Etnografisch Dossier</p>
                  <p className="text-[11px] text-[#8C7B60] flex items-center gap-1 mt-0.5 font-semibold">
                    <span className="w-1.5 h-1.5 rounded-full bg-[#8C7B60] animate-ping"></span>
                    Blijvend Levend Kosmologisch Systeem
                  </p>
                </div>
              </div>
            </div>

            {/* Quick Stat Bar */}
            <div className="grid grid-cols-2 md:grid-cols-4 gap-4 mt-8 pt-6 border-t border-[#D1C7B7] text-gray-700">
              <div className="p-3 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl shadow-sm">
                <span className="block text-[10px] font-sans font-bold text-[#8C7B60] uppercase tracking-wider">Gemeenschap</span>
                <span className="text-sm font-semibold text-[#1A1A1A]">Lamaholot (~216.000)</span>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl shadow-sm">
                <span className="block text-[10px] font-sans font-bold text-[#8C7B60] uppercase tracking-wider">Kerngebied</span>
                <span className="text-sm font-semibold text-[#1A1A1A]">Flores, Solor, Adonara, Lembata</span>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl shadow-sm">
                <span className="block text-[10px] font-sans font-bold text-[#8C7B60] uppercase tracking-wider">Theologische Structuur</span>
                <span className="text-sm font-semibold text-[#1A1A1A]">Tweeledig Opperwezen (Duaal)</span>
              </div>
              <div className="p-3 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl shadow-sm">
                <span className="block text-[10px] font-sans font-bold text-[#8C7B60] uppercase tracking-wider">Taalgroep</span>
                <span className="text-sm font-semibold text-[#1A1A1A]">Centraal Malayo-Polynesisch</span>
              </div>
            </div>
          </div>
        </header>

        <main className="relative z-10 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-10 space-y-16 flex-1">
          
          {/* SECTION 1: COSMOLOGICAL DUALITY */}
          <section id="cosmologie" className="space-y-6">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#8C7B60]/10 rounded-xl text-[#8C7B60] border border-[#D1C7B7]/40">
                <Layers3 className="w-6 h-6" />
              </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] italic">De Fundamentele Kosmologische Dualiteit</h2>
              <p className="text-xs font-sans uppercase tracking-wider text-[#8C7B60] font-semibold">Het heelal als samenspel van het hemelse en het aardse principe.</p>
            </div>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-stretch">
            
            {/* Visual Duality Circle (Interactive Diagram) */}
            <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#D1C7B7] p-8 rounded-3xl flex flex-col justify-between relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-40 h-40 bg-[#8C7B60]/5 blur-[40px] pointer-events-none" />
              <div className="absolute bottom-0 left-0 w-40 h-40 bg-[#A68966]/5 blur-[40px] pointer-events-none" />

              <div className="text-center mb-6">
                <p className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold">Klik op een goddelijk aspect om te verkennen</p>
              </div>

              {/* Duality Interactive Circles */}
              <div className="relative w-64 h-64 mx-auto my-6 flex items-center justify-center">
                
                {/* Orbit ring representing absolute universe (Agama Koda / Alap'et Rera Wulan Tana Ekan) */}
                <div className="absolute w-full h-full rounded-full border border-dashed border-[#D1C7B7] animate-spin [animation-duration:40s]" />
                
                {/* Dynamic Connection lines */}
                <div className="absolute w-0.5 h-full bg-gradient-to-b from-[#8C7B60]/40 via-[#D1C7B7] to-[#A68966]/40" />
                
                {/* LERA WULAN BUTTON (Sky/Sun-Moon) */}
                <button
                  id="btn-lera-wulan"
                  onClick={() => setActiveCosmo("Ama Lera Wulan")}
                  className={`absolute top-0 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform -translate-y-4 hover:scale-105 ${
                    activeCosmo === "Ama Lera Wulan" 
                      ? "bg-[#1A1A1A] text-white shadow-md border-2 border-[#8C7B60] ring-2 ring-[#8C7B60]/20" 
                      : "bg-[#F5F2ED] border border-[#D1C7B7] text-[#2D2926]/80 hover:border-[#8C7B60]"
                  }`}
                >
                  <Sun className={`w-8 h-8 ${activeCosmo === "Ama Lera Wulan" ? "text-amber-400 animate-spin [animation-duration:15s]" : "text-gray-500"}`} />
                  <span className="text-[10px] font-sans mt-1 tracking-wide font-bold">Ama Lera Wulan</span>
                </button>

                {/* TANAH EKAN BUTTON (Earth) */}
                <button
                  id="btn-tanah-ekan"
                  onClick={() => setActiveCosmo("Ina Tanah Ekan")}
                  className={`absolute bottom-0 w-24 h-24 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform translate-y-4 hover:scale-105 ${
                    activeCosmo === "Ina Tanah Ekan" 
                      ? "bg-[#1A1A1A] text-white shadow-md border-2 border-[#8C7B60] ring-2 ring-[#8C7B60]/20" 
                      : "bg-[#F5F2ED] border border-[#D1C7B7] text-[#2D2926]/80 hover:border-[#8C7B60]"
                  }`}
                >
                  <Trees className={`w-8 h-8 ${activeCosmo === "Ina Tanah Ekan" ? "text-emerald-500" : "text-gray-500"}`} />
                  <span className="text-[10px] font-sans mt-1 tracking-wide font-bold">Ina Tanah Ekan</span>
                </button>

                {/* INA LEFA BUTTON (Moeder Oceaan - Maritime variation) */}
                <button
                  id="btn-ina-lefa"
                  onClick={() => setActiveCosmo("Ina Lefa (Moeder Oceaan)")}
                  className={`absolute right-0 w-20 h-20 rounded-full flex flex-col items-center justify-center transition-all duration-300 transform translate-x-12 hover:scale-105 ${
                    activeCosmo === "Ina Lefa (Moeder Oceaan)" 
                      ? "bg-[#1A1A1A] text-white shadow-md border-2 border-[#8C7B60] ring-2 ring-[#8C7B60]/20" 
                      : "bg-[#F5F2ED] border border-[#D1C7B7] text-[#2D2926]/80 hover:border-[#8C7B60]"
                  }`}
                >
                  <Anchor className={`w-6 h-6 ${activeCosmo === "Ina Lefa (Moeder Oceaan)" ? "text-sky-500" : "text-gray-500"}`} />
                  <span className="text-[9px] font-sans mt-1 tracking-wide font-bold">Ina Lefa</span>
                </button>

                {/* ABSOLUTE CENTER GOD (Alap'et / Roh Absolut) */}
                <div className="w-12 h-12 rounded-full bg-[#FAF8F5] border border-[#D1C7B7] flex items-center justify-center shadow-inner z-10">
                  <span className="text-[10px] font-sans text-[#8C7B60] font-bold">KODA</span>
                </div>
              </div>

              {/* Informative text below the circles */}
              <div className="mt-6 text-center text-xs text-gray-500 leading-relaxed font-serif">
                <p>
                  In de esoterische <span className="text-gray-800 italic">Agama Koda</span> is de godheid absoluut soeverein: <span className="text-[#8C7B60] font-semibold">Alap'et Rera Wulan Tana Ekan</span> (&quot;Heerser van de Kosmos&quot;). Dit is geen simplistische natuuraanbidding, maar een hoogontwikkeld concept van de <span className="text-gray-800 italic">Absolute Geest (Roh Absolut)</span>.
                </p>
              </div>
            </div>

            {/* Duality Details Display */}
            <div className="lg:col-span-7 flex flex-col justify-between">
              <AnimatePresence mode="wait">
                {cosmologyAspects.map((aspect) => {
                  if (aspect.name !== activeCosmo) return null;
                  const isMale = aspect.gender === "Mannelijk";
                  const isSky = aspect.name === "Ama Lera Wulan";
                  const accentColor = isSky ? "text-[#8C7B60]" : aspect.name.includes("Lefa") ? "text-sky-700" : "text-emerald-700";
                  const borderColor = "border-[#D1C7B7]";
                  const bgStyle = "bg-[#FAF8F5]";

                  return (
                    <motion.div
                      key={aspect.name}
                      initial={{ opacity: 0, x: 20 }}
                      animate={{ opacity: 1, x: 0 }}
                      exit={{ opacity: 0, x: -20 }}
                      transition={{ duration: 0.3 }}
                      className={`flex-1 flex flex-col justify-between ${bgStyle} border ${borderColor} p-6 sm:p-8 rounded-3xl space-y-6 shadow-sm`}
                    >
                      <div>
                        {/* Title and metadata */}
                        <div className="flex items-start justify-between">
                          <div>
                            <span className="text-xs font-sans text-[#8C7B60] uppercase tracking-wider font-bold">Goddelijk Aspect</span>
                            <h3 className="font-serif text-2xl sm:text-3xl font-bold mt-1 text-[#1A1A1A] italic">
                              {aspect.name}
                            </h3>
                            <p className="text-sm font-medium text-gray-600 mt-1">{aspect.role}</p>
                          </div>
                          <span className={`px-3 py-1 rounded-full text-xs font-mono border ${
                            isMale ? "bg-amber-50 border-amber-200 text-amber-800" : "bg-emerald-50 border-emerald-200 text-emerald-800"
                          }`}>
                            {aspect.gender} Principe
                          </span>
                        </div>

                        {/* Concept explanation */}
                        <div className="mt-6 space-y-4">
                          <div>
                            <span className="text-[10px] uppercase font-sans tracking-wider text-[#8C7B60] font-bold block">Kosmologische Belichaming</span>
                            <p className="text-[#1A1A1A] mt-1 flex items-center gap-2 font-serif text-sm font-medium">
                              {isSky ? <Sun className="w-5 h-5 text-amber-600 inline" /> : aspect.name.includes("Lefa") ? <Anchor className="w-5 h-5 text-sky-600 inline" /> : <Trees className="w-5 h-5 text-emerald-600 inline" />}
                              <span>{aspect.symbol}</span>
                            </p>
                          </div>

                          <div>
                            <span className="text-[10px] uppercase font-sans tracking-wider text-[#8C7B60] font-bold block">Theologische Kern</span>
                            <p className="text-gray-700 mt-1 font-serif text-sm leading-relaxed">
                              {aspect.concept}
                            </p>
                          </div>
                        </div>
                      </div>

                      {/* Attributes grid */}
                      <div>
                        <span className="text-[10px] uppercase font-sans tracking-wider text-[#8C7B60] font-bold block mb-2.5">Belangrijkste Kenmerken & Attributen</span>
                        <div className="flex flex-wrap gap-2">
                          {aspect.attributes.map((attr, idx) => (
                            <span 
                              key={idx}
                              className="text-xs px-3 py-1.5 rounded-lg bg-[#F5F2ED] border border-[#D1C7B7] text-[#2D2926] flex items-center gap-1.5 hover:border-[#8C7B60] transition-colors shadow-xs"
                            >
                              <span className={`w-1.5 h-1.5 rounded-full ${isSky ? "bg-[#8C7B60]" : aspect.name.includes("Lefa") ? "bg-sky-600" : "bg-emerald-600"}`} />
                              {attr}
                            </span>
                          ))}
                        </div>
                      </div>

                    </motion.div>
                  );
                })}
              </AnimatePresence>
            </div>

          </div>
        </section>

        {/* SECTION 2: INTERACTIVE HISTORICAL TIMELINE */}
        <section id="tijdlijn" className="space-y-6 pt-10 border-t border-[#D1C7B7]">
          <div className="flex flex-col md:flex-row md:items-center justify-between gap-4">
            <div className="flex items-center gap-3">
              <div className="p-2.5 bg-[#8C7B60]/10 rounded-xl text-[#8C7B60] border border-[#D1C7B7]/40">
                <History className="w-6 h-6" />
              </div>
              <div>
                <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] italic">De Historische Ontwikkeling</h2>
                <p className="text-xs font-sans uppercase tracking-wider text-[#8C7B60] font-semibold">Reis door de academische en religieuze geschiedenis van het geloof.</p>
              </div>
            </div>

            {/* Filter buttons */}
            <div className="flex flex-wrap gap-2 items-center bg-[#FAF8F5] border border-[#D1C7B7] p-1.5 rounded-xl self-start md:self-auto shadow-xs">
              {["Alles", "Pre-koloniaal", "Missionarissen", "Academisch", "Modern"].map((cat) => (
                <button
                  key={cat}
                  onClick={() => {
                    setSelectedCategory(cat);
                    setTimelineIndex(0); // reset index
                  }}
                  className={`px-3 py-1.5 rounded-lg text-xs font-semibold transition-all ${
                    selectedCategory === cat 
                      ? "bg-[#8C7B60] text-white shadow-xs" 
                      : "text-gray-600 hover:text-[#1A1A1A]"
                  }`}
                >
                  {cat}
                </button>
              ))}
            </div>
          </div>

          {/* Timeline Search */}
          <div className="relative max-w-md shadow-xs">
            <input 
              type="text"
              placeholder="Zoeken in historische gebeurtenissen..."
              value={searchTerm}
              onChange={(e) => {
                setSearchTerm(e.target.value);
                setTimelineIndex(0); // reset index
              }}
              className="w-full bg-[#FAF8F5] border border-[#D1C7B7] focus:border-[#8C7B60] focus:ring-1 focus:ring-[#8C7B60] outline-none px-4 py-2.5 rounded-xl text-sm text-[#1A1A1A] placeholder-gray-400 transition-all font-serif"
            />
          </div>

          {/* Timeline Interactive Slider & Visual Line */}
          {filteredEvents.length > 0 ? (
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
              
              {/* Event detail presentation */}
              <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#D1C7B7] p-6 sm:p-8 rounded-3xl flex flex-col justify-between h-full min-h-[350px] shadow-sm">
                <AnimatePresence mode="wait">
                  {activeEvent && (
                    <motion.div
                      key={activeEvent.year + activeEvent.title}
                      initial={{ opacity: 0, y: 15 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -15 }}
                      transition={{ duration: 0.25 }}
                      className="space-y-4"
                    >
                      <div className="flex items-center justify-between">
                        <span className="font-serif text-4xl sm:text-5xl font-black italic text-[#8C7B60] tracking-tight">
                          {activeEvent.year}
                        </span>
                        <span className={`px-2.5 py-1 rounded-md text-[10px] font-mono font-bold tracking-wide uppercase ${
                          activeEvent.category === "pre-colonial" ? "bg-purple-50 border border-purple-200 text-purple-800" :
                          activeEvent.category === "missionary" ? "bg-amber-50 border border-amber-200 text-amber-800" :
                          activeEvent.category === "academic" ? "bg-sky-50 border border-sky-200 text-sky-800" :
                          "bg-emerald-50 border border-emerald-200 text-emerald-800"
                        }`}>
                          {activeEvent.category === "pre-colonial" ? "Pre-Koloniaal" :
                           activeEvent.category === "missionary" ? "Missionarissen" :
                           activeEvent.category === "academic" ? "Academisch" : "Moderne Tijd"}
                        </span>
                      </div>

                      <h3 className="font-serif text-xl sm:text-2xl font-bold text-[#1A1A1A] italic">
                        {activeEvent.title}
                      </h3>

                      <p className="text-gray-700 font-serif text-sm sm:text-base leading-relaxed">
                        {activeEvent.description}
                      </p>

                      <div className="pt-4 border-t border-[#D1C7B7] flex items-center gap-2 text-xs text-gray-500 font-sans">
                        <BookOpen className="w-4 h-4 text-[#8C7B60] shrink-0" />
                        <span>Bron/Context: <span className="text-[#8C7B60] font-semibold">{activeEvent.source}</span></span>
                      </div>
                    </motion.div>
                  )}
                </AnimatePresence>

                {/* Navigation inside detail panel */}
                <div className="flex items-center justify-between pt-6 mt-6 border-t border-[#D1C7B7]">
                  <button
                    disabled={timelineIndex === 0}
                    onClick={() => setTimelineIndex(prev => Math.max(0, prev - 1))}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] text-xs font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#8C7B60] hover:text-[#1A1A1A] transition-colors"
                  >
                    <ChevronLeft className="w-4 h-4" />
                    <span>Vorige</span>
                  </button>
                  <span className="text-xs text-[#8C7B60] font-sans font-bold">
                    {timelineIndex + 1} / {filteredEvents.length}
                  </span>
                  <button
                    disabled={timelineIndex === filteredEvents.length - 1}
                    onClick={() => setTimelineIndex(prev => Math.min(filteredEvents.length - 1, prev + 1))}
                    className="flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] text-xs font-semibold text-gray-700 disabled:opacity-40 disabled:cursor-not-allowed hover:border-[#8C7B60] hover:text-[#1A1A1A] transition-colors"
                  >
                    <span>Volgende</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                </div>
              </div>

              {/* Horizontal or Vertical Timeline selector */}
              <div className="lg:col-span-5 space-y-4">
                <div className="text-xs font-sans text-[#8C7B60] uppercase tracking-widest font-bold block px-1">
                  Kies een historisch ijkpunt
                </div>

                <div className="max-h-[380px] overflow-y-auto pr-2 space-y-2.5 border-l border-[#D1C7B7] pl-4 ml-2">
                  {filteredEvents.map((event, idx) => {
                    const isActive = idx === timelineIndex;
                    return (
                      <button
                        key={event.year + idx}
                        onClick={() => setTimelineIndex(idx)}
                        className={`w-full text-left p-3.5 rounded-2xl border transition-all flex items-center justify-between gap-4 ${
                          isActive 
                            ? "bg-[#FAF8F5] border-[#8C7B60] text-[#1A1A1A] shadow-sm" 
                            : "bg-[#FAF8F5]/30 border-transparent text-gray-500 hover:bg-[#FAF8F5]/70 hover:text-gray-900"
                        }`}
                      >
                        <div className="space-y-1">
                          <span className={`font-serif text-xs font-bold ${isActive ? "text-[#8C7B60]" : "text-gray-400"}`}>
                            {event.year}
                          </span>
                          <p className={`font-serif text-sm font-semibold leading-tight ${isActive ? "text-[#1A1A1A] italic" : "text-gray-600"}`}>
                            {event.title}
                          </p>
                        </div>
                        <ChevronRight className={`w-4 h-4 shrink-0 transition-transform ${isActive ? "text-[#8C7B60] translate-x-1" : "text-gray-400"}`} />
                      </button>
                    );
                  })}
                </div>
              </div>

            </div>
          ) : (
            <div className="text-center py-12 bg-[#FAF8F5] border border-[#D1C7B7] rounded-3xl">
              <HelpCircle className="w-12 h-12 text-gray-400 mx-auto mb-3" />
              <p className="text-gray-600 font-serif">Geen historische gebeurtenissen gevonden die voldoen aan de zoekcriteria.</p>
              <button 
                onClick={() => { setSelectedCategory("Alles"); setSearchTerm(""); setTimelineIndex(0); }}
                className="mt-3 text-xs text-[#8C7B60] hover:underline font-sans font-bold uppercase tracking-wider"
              >
                Filters herstellen
              </button>
            </div>
          )}
        </section>

        {/* SECTION 3: INTERACTIVE ADAT, RITUALS, AND SPACES EXPLORER */}
        <section id="explorer" className="space-y-6 pt-10 border-t border-[#D1C7B7]">
          
          {/* Section Header */}
          <div className="flex items-center gap-3">
            <div className="p-2.5 bg-[#8C7B60]/10 rounded-xl text-[#8C7B60] border border-[#D1C7B7]/40">
              <Compass className="w-6 h-6" />
            </div>
            <div>
              <h2 className="font-serif text-2xl sm:text-3xl font-bold text-[#1A1A1A] italic">De Wereld van Adat & Rituelen</h2>
              <p className="text-xs font-sans uppercase tracking-wider text-[#8C7B60] font-semibold">Verken de diepe religieuze uitingen, heilige landschappen en culturele wetten.</p>
            </div>
          </div>

          {/* Tabs switchboard */}
          <div className="flex flex-wrap border-b border-[#D1C7B7] gap-2">
            {[
              { id: "rituals", label: "De 4 Sleutelrituelen", icon: Sparkles },
              { id: "spaces", label: "Heilige Ruimtes & Architectuur", icon: Home },
              { id: "eschatology", label: "Zielenleer & Reizen", icon: Activity },
              { id: "ecotheology", label: "Eco-Theologie & Beheer", icon: Trees },
              { id: "compass", label: "Kosmisch Kompas", icon: Compass },
              { id: "structure", label: "Sociale & Formele Structuur", icon: Users }
            ].map((tab) => {
              const Icon = tab.icon;
              const isActive = activeExplorerTab === tab.id;
              return (
                <button
                  key={tab.id}
                  onClick={() => setActiveExplorerTab(tab.id)}
                  className={`flex items-center gap-2 px-4 py-3.5 border-b-2 text-sm font-semibold transition-all ${
                    isActive 
                      ? "border-[#8C7B60] text-[#8C7B60] bg-[#8C7B60]/5" 
                      : "border-transparent text-gray-500 hover:text-gray-900 hover:border-[#D1C7B7]"
                  }`}
                >
                  <Icon className="w-4 h-4 shrink-0" />
                  <span className="font-sans">{tab.label}</span>
                </button>
              );
            })}
          </div>

          {/* EXPLORER TABS CONTENT DISPLAY */}
          <div className="bg-[#FAF8F5] border border-[#D1C7B7] p-6 sm:p-8 rounded-3xl min-h-[400px] shadow-sm">
            <AnimatePresence mode="wait">
              
              {/* TAB: RITUALS */}
              {activeExplorerTab === "rituals" && (
                <motion.div
                  key="rituals"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8"
                >
                  {/* Ritual list */}
                  <div className="lg:col-span-4 space-y-2">
                    <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block mb-2.5">Kies een ritueel</span>
                    {rituals.map((ritual, idx) => {
                      const isActive = idx === selectedRitualIndex;
                      return (
                        <button
                          key={ritual.name}
                          onClick={() => setSelectedRitualIndex(idx)}
                          className={`w-full text-left p-4 rounded-2xl border transition-all ${
                            isActive 
                              ? "bg-[#F5F2ED] border-[#8C7B60] text-[#8C7B60] shadow-xs" 
                              : "bg-[#FAF8F5]/40 border-transparent text-gray-500 hover:bg-[#FAF8F5]/80 hover:text-gray-900"
                          }`}
                        >
                          <div className="font-serif font-bold text-sm sm:text-base text-[#1A1A1A] italic">{ritual.name}</div>
                          <div className="text-xs text-gray-500 italic mt-0.5">{ritual.translation}</div>
                        </button>
                      );
                    })}
                  </div>

                  {/* Ritual detailed view */}
                  <div className="lg:col-span-8 bg-[#FAF8F5] p-6 sm:p-8 rounded-2xl border border-[#D1C7B7] space-y-6">
                    <div>
                      <span className="text-xs font-sans text-[#8C7B60] uppercase tracking-widest font-bold">Actief Geselecteerd Ritueel</span>
                      <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] mt-1 italic">
                        {rituals[selectedRitualIndex].name}
                      </h3>
                      <p className="text-xs text-[#8C7B60] italic font-sans mt-0.5">
                        {rituals[selectedRitualIndex].translation}
                      </p>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 text-xs font-sans">
                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#D1C7B7]">
                        <span className="text-[#8C7B60] uppercase block font-bold text-[10px]">Locatie / Ruimte</span>
                        <span className="text-gray-800 font-semibold mt-1 block flex items-center gap-1.5">
                          <MapPin className="w-3.5 h-3.5 text-[#8C7B60]" />
                          {rituals[selectedRitualIndex].location}
                        </span>
                      </div>
                      <div className="p-3 bg-[#F5F2ED] rounded-xl border border-[#D1C7B7]">
                        <span className="text-[#8C7B60] uppercase block font-bold text-[10px]">Spiritueel Doel</span>
                        <span className="text-gray-800 font-semibold mt-1 block">
                          {rituals[selectedRitualIndex].purpose}
                        </span>
                      </div>
                    </div>

                    <div className="space-y-2">
                      <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block">Etnografische Beschrijving</span>
                      <p className="text-sm text-gray-700 leading-relaxed font-serif">
                        {rituals[selectedRitualIndex].description}
                      </p>
                    </div>

                    <div className="space-y-3">
                      <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block">Stappen, Rollen & Symboliek</span>
                      <ul className="grid grid-cols-1 sm:grid-cols-2 gap-3">
                        {rituals[selectedRitualIndex].stepsOrRoles.map((step, idx) => (
                          <li key={idx} className="bg-[#F5F2ED]/50 border border-[#D1C7B7]/60 p-3.5 rounded-xl flex gap-3 text-xs leading-relaxed text-gray-700 font-serif">
                            <span className="font-sans text-[#8C7B60] font-bold shrink-0">{(idx + 1).toString().padStart(2, "0")}</span>
                            <span>{step}</span>
                          </li>
                        ))}
                      </ul>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: SPACES */}
              {activeExplorerTab === "spaces" && (
                <motion.div
                  key="spaces"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {holySpaces.map((space) => {
                      const isNuba = space.name === "Nuba Nara";
                      return (
                        <div 
                          key={space.name}
                          className="bg-[#FAF8F5] border border-[#D1C7B7] p-6 rounded-2xl flex flex-col justify-between space-y-6 hover:border-[#8C7B60] transition-colors shadow-sm"
                        >
                          <div className="space-y-3">
                            <div className="flex items-center justify-between">
                              <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold">Heilige Ruimte</span>
                              {isNuba && <span className="text-[10px] bg-amber-50 border border-amber-200 text-amber-800 px-2 py-0.5 rounded font-sans font-bold">Megalithisch</span>}
                            </div>
                            <h3 className="font-serif text-xl font-bold text-[#1A1A1A] italic">{space.name}</h3>
                            <p className="text-xs text-[#8C7B60] italic font-serif">{space.meaning}</p>
                            <p className="text-xs text-gray-700 leading-relaxed font-serif">{space.physicalForm}</p>
                          </div>

                          <div className="bg-[#F5F2ED] p-4 rounded-xl border border-[#D1C7B7] space-y-1.5">
                            <span className="text-[10px] font-sans text-[#8C7B60] uppercase block font-bold">Spiritualiteit / Functie</span>
                            <p className="text-xs text-gray-600 leading-relaxed font-serif">{space.spiritualRole}</p>
                          </div>
                        </div>
                      );
                    })}
                  </div>

                  {/* Beautiful visual diagram of the Nuba Nara: the cosmological core */}
                  <div className="bg-[#F5F2ED] border border-[#D1C7B7] p-6 sm:p-8 rounded-2xl shadow-xs">
                    <h4 className="font-serif text-lg font-bold text-[#1A1A1A] mb-4 text-center italic">Stylized Diagram: De Nuba Nara (Kosmische Navelstreng)</h4>
                    
                    <div className="flex flex-col md:flex-row items-center justify-center gap-10">
                      
                      {/* Interactive visual drawing */}
                      <div className="relative w-48 h-48 bg-[#FAF8F5] rounded-full border border-[#D1C7B7] flex items-center justify-center overflow-hidden shadow-inner">
                        
                        {/* Outer female circle: Nara (Peni) */}
                        <div className="absolute w-36 h-36 rounded-full border-4 border-emerald-600/30 flex items-center justify-center hover:border-emerald-600/60 transition-colors duration-300">
                          <span className="absolute bottom-1 text-[8px] font-sans uppercase tracking-widest text-emerald-800 font-bold">Nara (Vrouwelijk - Peni)</span>
                          
                          {/* Inner male stone: Nuba (Lagadoni) */}
                          <div className="w-10 h-28 bg-gradient-to-t from-amber-700/80 via-amber-600/90 to-amber-500 rounded-b-sm rounded-t-lg border border-[#8C7B60] shadow-md flex items-center justify-center transform -rotate-12">
                            <span className="text-[8px] font-sans uppercase font-black text-white rotate-90 tracking-widest">Nuba (Lagadoni)</span>
                          </div>
                        </div>
                        
                        {/* Tiny alignment markers */}
                        <div className="absolute top-2 w-1.5 h-1.5 rounded-full bg-gray-300" />
                        <div className="absolute bottom-2 w-1.5 h-1.5 rounded-full bg-gray-300" />
                        <div className="absolute left-2 w-1.5 h-1.5 rounded-full bg-gray-300" />
                        <div className="absolute right-2 w-1.5 h-1.5 rounded-full bg-gray-300" />
                      </div>

                      {/* Structural Explanation */}
                      <div className="max-w-md space-y-3">
                        <div className="inline-flex items-center gap-1.5 text-xs font-sans text-[#8C7B60] bg-[#8C7B60]/10 px-2 py-0.5 rounded border border-[#D1C7B7]/40 font-bold">
                          <span>Steen-materialisatie van Dualiteit</span>
                        </div>
                        <h5 className="font-serif text-base font-bold text-[#1A1A1A] italic">De Nuba Nara als Ontmoetingspunt</h5>
                        <p className="text-xs text-gray-700 leading-relaxed font-serif">
                          In elk Lamaholot-dorp staat de <strong>Nuba Nara</strong>. De rechtopstaande steen (menhir) is <strong>Nuba</strong>, wat mannelijk is en staat voor <em>Lagadoni</em>. Dit weerspiegelt de actieve, hemelse vader. De omringende cirkel van platte stenen is <strong>Nara</strong>, wat vrouwelijk is en staat voor <em>Peni</em>, de aardse moeder. Samen vormen zij het fysieke middelpunt voor gemeenschapsrituelen, regen en visserij-opening.
                        </p>
                      </div>

                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: ESCHATOLOGY */}
              {activeExplorerTab === "eschatology" && (
                <motion.div
                  key="eschatology"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="grid grid-cols-1 lg:grid-cols-12 gap-8">
                    
                    {/* The Dual Souls structure */}
                    <div className="lg:col-span-5 space-y-4">
                      <div className="space-y-1">
                        <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block">Zielenleer</span>
                        <h3 className="font-serif text-xl font-bold text-[#1A1A1A] italic">De Tweevoudige Menselijke Ziel</h3>
                        <p className="text-xs text-gray-600">De Lamaholot geloven dat de mens (atadiken) een lichaam bezit en twee verschillende zielen.</p>
                      </div>

                      <div className="space-y-3 pt-2">
                        {soulAndEschatology.souls.map((soul) => (
                          <div key={soul.name} className="p-4 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] space-y-1.5 shadow-xs">
                            <div className="flex items-center justify-between">
                              <span className="text-sm font-bold text-[#1A1A1A] font-serif italic">{soul.name}</span>
                              <span className="text-[10px] font-sans uppercase text-amber-800 bg-amber-50 px-2 py-0.5 rounded font-bold">{soul.type}</span>
                            </div>
                            <p className="text-xs text-gray-700 leading-relaxed font-serif">{soul.description}</p>
                          </div>
                        ))}
                      </div>

                      <div className="p-4 bg-[#F5F2ED]/50 border border-[#D1C7B7]/60 rounded-xl space-y-2">
                        <span className="text-xs font-sans text-[#8C7B60] uppercase block font-bold">Andere Geestelijke Wezens</span>
                        <div className="grid grid-cols-2 gap-2 text-[11px]">
                          {soulAndEschatology.spiritualBeings.map((being) => (
                            <div key={being.name} className="p-2 bg-[#F5F2ED] rounded border border-[#D1C7B7] font-serif">
                              <span className="font-bold text-[#1A1A1A] block italic">{being.name}</span>
                              <span className="text-gray-500 block leading-tight mt-0.5 font-sans text-[10px] uppercase font-bold">{being.role}</span>
                            </div>
                          ))}
                        </div>
                      </div>
                    </div>

                    {/* Step-by-Step path to Tnepi (Eschatologische reis) */}
                    <div className="lg:col-span-7 bg-[#FAF8F5] border border-[#D1C7B7] p-6 sm:p-8 rounded-2xl flex flex-col justify-between shadow-xs">
                      <div className="space-y-2">
                        <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold">Eschatologie</span>
                        <h3 className="font-serif text-xl font-bold text-[#1A1A1A] italic">De Kosmische Reis na de Dood</h3>
                        <p className="text-xs text-gray-600">De geleidelijke cyclus van de ziel tot aan de absolute rustplaats.</p>
                      </div>

                      {/* Visual Flow map */}
                      <div className="relative mt-6 space-y-4 before:absolute before:top-2 before:bottom-2 before:left-[15px] before:w-0.5 before:bg-[#D1C7B7]">
                        {soulAndEschatology.eschatologyJourney.map((step, idx) => (
                          <div key={idx} className="relative pl-8 flex gap-4 text-xs">
                            {/* Circle count */}
                            <div className="absolute left-0 top-0 w-8 h-8 rounded-full bg-[#FAF8F5] border-2 border-[#8C7B60] flex items-center justify-center font-sans text-[#8C7B60] font-black z-10 shadow">
                              {idx + 1}
                            </div>
                            <div className="bg-[#F5F2ED] border border-[#D1C7B7] p-3 rounded-xl flex-1 space-y-0.5 shadow-2xs">
                              <span className="font-serif font-bold text-[#1A1A1A] block italic text-sm">{step.stage}</span>
                              <span className="text-gray-700 block leading-relaxed font-serif">{step.description}</span>
                            </div>
                          </div>
                        ))}
                      </div>

                    </div>

                  </div>
                </motion.div>
              )}

              {/* TAB: ECO-THEOLOGY */}
              {activeExplorerTab === "ecotheology" && (
                <motion.div
                  key="ecotheology"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-8"
                >
                  <div className="max-w-3xl space-y-2">
                    <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold">Ekoteologi</span>
                    <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] italic">Koda Kirin & Ecologisch Beheer</h3>
                    <p className="text-gray-700 font-serif text-sm leading-relaxed">
                      De ontdekking (blijvend actueel tot in 2026) toont aan dat de Lamaholot een &apos;embedded conservation system&apos; bezitten. Rera Wulan Tana Ekan is de morele norm voor het gebruik van de natuur. De aarde is <strong>Ina Tana Ekan</strong>, een moeder die pijn lijdt bij beschadiging.
                    </p>
                  </div>

                  {/* 3 levels grid */}
                  <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
                    {ecoRegulations.map((reg) => (
                      <div 
                        key={reg.level}
                        className="bg-[#FAF8F5] border border-[#D1C7B7] p-6 rounded-2xl flex flex-col justify-between space-y-4 hover:border-[#8C7B60] transition-colors shadow-sm"
                      >
                        <div className="space-y-2">
                          <span className="text-xs font-sans text-[#8C7B60] uppercase tracking-wider block font-bold">{reg.level}</span>
                          <h4 className="font-serif text-base font-bold text-[#1A1A1A] italic">{reg.mechanism}</h4>
                          <p className="text-xs text-gray-600 leading-relaxed font-serif">{reg.description}</p>
                        </div>
                        <div className="bg-[#F5F2ED] p-3 rounded-xl border border-[#D1C7B7]">
                          <span className="text-[10px] font-sans text-[#8C7B60] uppercase block font-bold">Inheemse Toepassing</span>
                          <p className="text-xs text-gray-700 mt-1 italic font-serif leading-relaxed">{reg.example}</p>
                        </div>
                      </div>
                    ))}
                  </div>

                  {/* 2021 Disaster warning card */}
                  <div className="bg-[#FAF8F5] border-2 border-red-200 p-6 sm:p-8 rounded-2xl flex flex-col md:flex-row gap-6 items-start shadow-xs">
                    <div className="p-3 bg-red-50 border border-red-200 rounded-xl text-red-800 shrink-0 mt-1">
                      <ShieldAlert className="w-6 h-6" />
                    </div>
                    <div className="space-y-2">
                      <span className="text-xs font-sans font-bold text-red-800 uppercase tracking-widest">Actuele Ecologische Les (2021 Crisis)</span>
                      <h4 className="font-serif text-lg font-bold text-[#1A1A1A] italic">De Ramp op Adonara: Verbroken Taboes</h4>
                      <p className="text-xs sm:text-sm text-gray-700 leading-relaxed font-serif">
                        Bij de zware overstromingen en windstormen in 2021 op Adonara werden 1.105 mensen dakloos. Voor de westerse wetenschapper was het klimaatverandering; voor de Lamaholot-gemeenschap was het de directe consequentie van de commercialisering van heilige bergwaterbronnen. Dit illustreert de diepe verstrengeling van moreel handelen, respect voor de taboes uit de <strong>Koda Kirin</strong> en de reactie van de levende aarde.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: COMPASS */}
              {activeExplorerTab === "compass" && (
                <motion.div
                  key="compass"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center"
                >
                  <div className="lg:col-span-5 flex flex-col items-center">
                    <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block mb-4 text-center">Interactief Kompas (Lembata)</span>
                    
                    {/* Visual compass wheel */}
                    <div className="relative w-60 h-60 rounded-full bg-[#FAF8F5] border-2 border-[#D1C7B7] shadow-md flex items-center justify-center">
                      {/* Compass dial */}
                      <div className="absolute inset-2 rounded-full border border-dashed border-[#D1C7B7]" />
                      
                      {/* Direction Pointer Line */}
                      <div className={`absolute w-1.5 h-1/2 bg-gradient-to-t from-transparent to-[#8C7B60] origin-bottom bottom-1/2 transition-transform duration-500 ${
                        selectedDirection === "Hikun teti" ? "rotate-0" :
                        selectedDirection === "Wanan lali" ? "rotate-180" :
                        selectedDirection === "Lein lai" ? "rotate-90" :
                        selectedDirection === "Weran rae" ? "rotate-270" : "rotate-45"
                      }`} />

                      {/* Direction buttons around the wheel */}
                      {/* North (Lein lai) */}
                      <button 
                        onClick={() => setSelectedDirection("Lein lai")}
                        className={`absolute top-2 px-2 py-0.5 rounded text-[10px] font-mono tracking-wide ${selectedDirection === "Lein lai" ? "bg-[#8C7B60] text-white font-bold" : "text-gray-400"}`}
                      >
                        N / Lein lai
                      </button>

                      {/* East (Hikun teti) */}
                      <button 
                        onClick={() => setSelectedDirection("Hikun teti")}
                        className={`absolute right-2 px-2 py-0.5 rounded text-[10px] font-mono tracking-wide ${selectedDirection === "Hikun teti" ? "bg-[#8C7B60] text-white font-bold" : "text-gray-400"}`}
                      >
                        O / Hikun teti
                      </button>

                      {/* South (Weran rae) */}
                      <button 
                        onClick={() => setSelectedDirection("Weran rae")}
                        className={`absolute bottom-2 px-2 py-0.5 rounded text-[10px] font-mono tracking-wide ${selectedDirection === "Weran rae" ? "bg-[#8C7B60] text-white font-bold" : "text-gray-400"}`}
                      >
                        Z / Weran rae
                      </button>

                      {/* West (Wanan lali) */}
                      <button 
                        onClick={() => setSelectedDirection("Wanan lali")}
                        className={`absolute left-2 px-2 py-0.5 rounded text-[10px] font-mono tracking-wide ${selectedDirection === "Wanan lali" ? "bg-[#8C7B60] text-white font-bold" : "text-gray-400"}`}
                      >
                        W / Wanan lali
                      </button>

                      {/* Center (Uak tukan wai matan) */}
                      <button 
                        onClick={() => setSelectedDirection("Uak tukan wai matan")}
                        className={`absolute w-12 h-12 rounded-full border flex items-center justify-center text-center text-[8px] font-mono leading-none ${selectedDirection === "Uak tukan wai matan" ? "bg-[#8C7B60] border-[#8C7B60] text-white font-bold" : "bg-[#FAF8F5] border-[#D1C7B7] text-gray-400"}`}
                      >
                        Uak tukan
                      </button>
                    </div>

                    <p className="text-[11px] text-gray-500 italic mt-6 text-center max-w-xs font-serif">
                      Klik op de richtingen rond het kompas of het centrum om de betekenis te lezen.
                    </p>
                  </div>

                  <div className="lg:col-span-7 space-y-6">
                    <div>
                      <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold">Geografische Geometrie</span>
                      <h3 className="font-serif text-2xl font-bold text-[#1A1A1A] italic mt-1">
                        {spaceOrientation.title}
                      </h3>
                      <p className="text-xs sm:text-sm text-gray-600 leading-relaxed font-serif mt-1">
                        {spaceOrientation.description}
                      </p>
                    </div>

                    {/* Detailed list of markers */}
                    <div className="space-y-2.5 font-serif">
                      {spaceOrientation.terms.map((term) => {
                        const isSelected = selectedDirection === term.term;
                        return (
                          <div 
                            key={term.term}
                            onClick={() => setSelectedDirection(term.term)}
                            className={`p-3.5 rounded-xl border transition-all cursor-pointer flex justify-between items-center gap-4 ${
                              isSelected 
                                ? "bg-[#F5F2ED] border-[#8C7B60] text-[#1A1A1A] shadow-xs" 
                                : "bg-[#FAF8F5]/50 border-[#D1C7B7] text-gray-500 hover:border-[#8C7B60]"
                            }`}
                          >
                            <span className="font-sans text-sm font-bold text-gray-800">{term.term}</span>
                            <span className={`text-xs ${isSelected ? "text-[#8C7B60] font-bold" : "text-gray-600 font-normal"}`}>{term.meaning}</span>
                          </div>
                        );
                      })}
                    </div>
                  </div>
                </motion.div>
              )}

              {/* TAB: STRUCTURE */}
              {activeExplorerTab === "structure" && (
                <motion.div
                  key="structure"
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  exit={{ opacity: 0, y: -10 }}
                  className="space-y-6"
                >
                  <div className="space-y-1">
                    <span className="text-xs uppercase font-sans tracking-widest text-[#8C7B60] font-bold block">Institutionele Organisatie</span>
                    <h3 className="font-serif text-xl font-bold text-[#1A1A1A] italic">De Structurele Lagen van het Geloof</h3>
                    <p className="text-xs text-gray-600">Vergelijking van het formele, communale en huishoudelijke niveau.</p>
                  </div>

                  <div className="overflow-x-auto border border-[#D1C7B7] rounded-2xl bg-[#FAF8F5] shadow-xs">
                    <table className="w-full text-left text-xs sm:text-sm border-collapse font-serif">
                      <thead>
                        <tr className="border-b border-[#D1C7B7] bg-[#F5F2ED] text-[#8C7B60] font-sans text-[10px] uppercase tracking-widest font-bold">
                          <th className="p-4">Administratief niveau</th>
                          <th className="p-4">Sleutelfiguren & Organen</th>
                          <th className="p-4">Geografische gebieden</th>
                          <th className="p-4">Functionele & Spirituele Rol</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-[#D1C7B7] text-gray-700">
                        {administrativeStructure.map((row) => (
                          <tr key={row.level} className="hover:bg-[#F5F2ED]/40 transition-colors">
                            <td className="p-4 font-bold text-[#1A1A1A] whitespace-nowrap italic">{row.level}</td>
                            <td className="p-4 text-xs font-sans text-[#8C7B60] font-bold">{row.keyFigures}</td>
                            <td className="p-4 text-xs font-semibold">{row.region}</td>
                            <td className="p-4 text-xs leading-relaxed">{row.role}</td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>

                  {/* State recognition of Penghayat Kepercayaan */}
                  <div className="p-6 bg-[#FAF8F5] border border-[#D1C7B7] rounded-2xl flex flex-col sm:flex-row gap-4 items-start shadow-sm">
                    <div className="p-2.5 bg-[#8C7B60]/10 rounded-xl text-[#8C7B60] border border-[#D1C7B7]/40 shrink-0">
                      <UserCheck className="w-5 h-5" />
                    </div>
                    <div className="space-y-1.5">
                      <h4 className="font-serif text-sm font-bold text-[#1A1A1A] italic">Sinds 2017: Erkenning als Penghayat Kepercayaan</h4>
                      <p className="text-xs text-gray-700 leading-relaxed font-serif">
                        In november 2017 deed het Indonesische Constitutionele Hof een historische uitspraak waardoor inheemse gelovigen officieel erkend werden. Geregistreerd onder de naam <strong>Guna Lera Wulan Dewa Tanah Ekan</strong> (met name actief in Sikka) kunnen aanhangers hun inheemse geloof legaal op hun identiteitskaart (KTP) laten vermelden.
                      </p>
                    </div>
                  </div>
                </motion.div>
              )}

            </AnimatePresence>
          </div>

        </section>

        {/* SECTION 4: INTERFAITH SOLIDARITY (GEMOHING) */}
        <section id="gemohing" className="space-y-6 pt-10 border-t border-[#D1C7B7]">
          <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center">
            
            <div className="lg:col-span-7 space-y-4">
              <div className="inline-flex items-center gap-1 bg-[#8C7B60]/10 text-[#8C7B60] border border-[#D1C7B7]/40 px-3 py-1 rounded-full text-xs font-bold tracking-wide uppercase">
                <Globe className="w-3.5 h-3.5" />
                <span>Interreligieuze Harmonie</span>
              </div>
              
              <h2 className="font-serif text-3xl sm:text-4xl font-black text-[#1A1A1A] tracking-tight leading-tight italic">
                Gemohing als <span className="text-[#8C7B60]">Maatschappelijk Cement</span>
              </h2>

              <p className="text-gray-700 font-serif leading-relaxed text-sm sm:text-base">
                Het principe van <strong>Gemohing</strong> (collectieve en wederkerige arbeid) overstijgt alle etnische en religieuze scheidslijnen. Gestuurd door de inheemse axioma&apos;s:
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 font-serif">
                <div className="p-4 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl space-y-1 shadow-sm">
                  <span className="font-sans text-xs font-bold text-[#8C7B60] block uppercase tracking-wider">Ina tou ama ehang</span>
                  <p className="text-xs text-gray-600 italic">&quot;Wij delen dezelfde moeder en vader&quot;</p>
                </div>
                <div className="p-4 bg-[#FAF8F5] border border-[#D1C7B7] rounded-xl space-y-1 shadow-sm">
                  <span className="font-sans text-xs font-bold text-[#8C7B60] block uppercase tracking-wider">Puin taan tou gahan taan ehan</span>
                  <p className="text-xs text-gray-600 italic">&quot;Samen dragen we de lasten&quot;</p>
                </div>
              </div>

              <p className="text-gray-600 font-serif leading-relaxed text-xs sm:text-sm pt-2">
                Dit solidariteitsprincipe verplicht katholieke, protestantse en islamitische Lamaholot-leden tot actieve tolerantie. Tijdens grote christelijke en islamitische feestdagen, huwelijken en begrafenissen, ondersteunen de verschillende geloofsgemeenschappen elkaar massaal. Dit organische model van religieuze matiging (<em>moderasi beragama</em>) fungeert in Indonesië als een toonaangevend voorbeeld van vreedzaam samenleven.
              </p>
            </div>

            {/* Interactive Quiz / Review box to reinforce learning */}
            <div className="lg:col-span-5 bg-[#FAF8F5] border border-[#D1C7B7] p-6 sm:p-8 rounded-3xl relative overflow-hidden shadow-sm">
              <div className="absolute top-0 right-0 w-32 h-32 bg-[#8C7B60]/5 blur-[40px] pointer-events-none" />
              
              <h3 className="font-serif text-lg font-bold text-[#1A1A1A] flex items-center gap-2 italic">
                <BookMarked className="w-5 h-5 text-[#8C7B60]" />
                <span>Kennis-Check</span>
              </h3>
              <p className="text-xs text-gray-500 mt-1 font-serif">Test uw begrip van de Lamaholot-kosmovisie en de Agama Koda.</p>

              <div className="mt-5 space-y-4">
                <p className="text-xs text-[#1A1A1A] font-bold leading-relaxed font-serif">
                  Is het geloof in Lera Wulan Tanah Ekan louter een &apos;natuurreligie&apos; of herbergt het een monotheïstische filosofie?
                </p>

                {quizAnswer === null ? (
                  <div className="space-y-2 font-serif text-xs">
                    <button 
                      onClick={() => handleQuizSubmit("Natuurreligie")}
                      className="w-full text-left p-3 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] hover:border-[#8C7B60] transition-colors text-gray-700 hover:text-[#1A1A1A]"
                    >
                      A. Een pure natuurreligie die louter de fysieke zon en aarde aanbidt.
                    </button>
                    <button 
                      onClick={() => handleQuizSubmit("Urmonotheismus")}
                      className="w-full text-left p-3 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] hover:border-[#8C7B60] transition-colors text-gray-700 hover:text-[#1A1A1A]"
                    >
                      B. Een abstract monotheïstisch systeem zoals Paul Arndt dacht.
                    </button>
                    <button 
                      onClick={() => handleQuizSubmit("Beide")}
                      className="w-full text-left p-3 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] hover:border-[#8C7B60] transition-colors text-gray-700 hover:text-[#1A1A1A]"
                    >
                      C. Een transcendente Absolute Geest waarbij fysieke natuurfenomenen levende symbolen zijn.
                    </button>
                  </div>
                ) : (
                  <div className="space-y-4 font-serif">
                    {quizScore === 1 ? (
                      <div className="p-3.5 bg-emerald-50 border border-emerald-200 rounded-xl text-xs text-emerald-800 space-y-1">
                        <p className="font-bold">Correct!</p>
                        <p className="font-normal text-gray-700 leading-relaxed">
                          Volgens de moderne godsdienstfilosofie en de Hegeliaanse dialoog aanbidden de Lamaholot niet de fysieke objecten zelf. De zon, maan en aarde zijn de <strong>levende symbolen van een transcendente morele werkelijkheid (Roh Absolut)</strong>.
                        </p>
                      </div>
                    ) : (
                      <div className="p-3.5 bg-red-50 border border-red-200 rounded-xl text-xs text-red-800 space-y-1">
                        <p className="font-bold">Niet helemaal correct.</p>
                        <p className="font-normal text-gray-700 leading-relaxed">
                          Het Lamaholot-geloof daagt deze strikte westerse indelingen uit. Het is noch een primitief animisme, noch een puur theoretisch abstract monotheïsme. De natuurfenomenen fungeren als <strong>levende, actieve symbolen van de Absolute Geest (Roh Absolut)</strong>.
                        </p>
                      </div>
                    )}
                    
                    <button 
                      onClick={handleQuizReset}
                      className="px-3.5 py-2 rounded-xl bg-[#F5F2ED] border border-[#D1C7B7] text-xs font-sans font-bold text-gray-700 hover:border-[#8C7B60] hover:text-[#1A1A1A] transition-colors"
                    >
                      Probeer opnieuw
                    </button>
                  </div>
                )}
              </div>

            </div>

          </div>
        </section>

      </main>

      {/* FOOTER */}
      <footer className="border-t border-[#D1C7B7] bg-[#F5F2ED] py-12 px-4 sm:px-6 lg:px-8 text-center text-xs text-gray-500">
        <div className="max-w-7xl mx-auto space-y-3">
          <p className="font-serif font-bold text-[#1A1A1A] italic">
            Lera Wulan Tanah Ekan © 2026. Een levend en veerkrachtig kosmologisch systeem.
          </p>
          <p className="font-serif max-w-2xl mx-auto text-[11px] leading-relaxed text-gray-600">
            Samengesteld op basis van academisch onderzoek (Paul Arndt, Ernst Vatter, Ruth Barnes, K.H. Tokan en Wijaya &amp; Mufti) omtrent de rijke cultuur van de Lamaholot op de Solor-archipel en Lembata.
          </p>
        </div>
      </footer>

    </div>
  </div>
  );
}
