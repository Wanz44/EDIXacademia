
import React, { useState } from 'react';

interface Course {
  title: string;
  category: string;
  duration: string;
  level: string;
  icon: string;
  color: string;
  description: string;
  location: string;
  nextSession: string;
}

const FormationView: React.FC = () => {
  const [selectedCourse, setSelectedCourse] = useState<Course | null>(null);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);

  const courses: Course[] = [
    {
      title: "Mastering Admin ERP",
      category: "Administration",
      duration: "4h 30m",
      level: "Avancé",
      icon: "fa-user-shield",
      color: "bg-indigo-500",
      description: "Apprenez à configurer les classes, les coefficients de notes et les triggers de clôture de période.",
      location: "Campus EDIX, Abidjan",
      nextSession: "15 Octobre 2025"
    },
    {
      title: "Pédagogie Digitale",
      category: "Enseignants",
      duration: "2h 15m",
      level: "Intermédiaire",
      icon: "fa-chalkboard-teacher",
      color: "bg-emerald-500",
      description: "Saisie rapide des notes, gestion des absences en temps réel et communication avec les parents.",
      location: "Hôtel Salam, Bamako",
      nextSession: "22 Octobre 2025"
    },
    {
      title: "Microsoft Word Pro",
      category: "Bureautique",
      duration: "5h 00m",
      level: "Débutant",
      icon: "fa-file-word",
      color: "bg-blue-600",
      description: "Rédaction de rapports scolaires, mise en page avancée et gestion des modèles de documents officiels.",
      location: "Centre Numérique, Dakar",
      nextSession: "05 Novembre 2025"
    },
    {
      title: "Excel pour Académies",
      category: "Bureautique",
      duration: "8h 00m",
      level: "Avancé",
      icon: "fa-file-excel",
      color: "bg-green-700",
      description: "Analyse de données complexes, tableaux croisés dynamiques pour statistiques de réussite et macros.",
      location: "Campus EDIX, Abidjan",
      nextSession: "12 Novembre 2025"
    },
    {
      title: "PowerPoint Dynamique",
      category: "Bureautique",
      duration: "3h 30m",
      level: "Intermédiaire",
      icon: "fa-file-powerpoint",
      color: "bg-orange-600",
      description: "Création de supports de cours interactifs et présentations impactantes pour les réunions de parents.",
      location: "Espace Créatif, Conakry",
      nextSession: "18 Novembre 2025"
    },
    {
      title: "Webmaster Scolaire",
      category: "Technologie",
      duration: "12h 00m",
      level: "Expert",
      icon: "fa-globe",
      color: "bg-slate-700",
      description: "Apprenez à gérer le portail web de l'école, l'actualité en ligne et l'intégration des services API.",
      location: "Hub Digital, Lomé",
      nextSession: "01 Décembre 2025"
    }
  ];

  const handleRegister = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    // Simulation d'envoi
    setTimeout(() => {
      setIsSubmitting(false);
      setIsSuccess(true);
      setTimeout(() => {
        setIsSuccess(false);
        setSelectedCourse(null);
      }, 3000);
    }, 1500);
  };

  return (
    <div className="space-y-10 animate-fadeIn relative">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h2 className="text-3xl font-bold text-slate-800">Centre de Formation Physique</h2>
          <p className="text-slate-600 mt-2">Sessions de formation en présentiel pour une expertise concrète sur le terrain.</p>
        </div>
        <div className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold shadow-lg shadow-indigo-600/20">
          <i className="fas fa-map-marker-alt mr-2"></i>
          Voir la carte des centres
        </div>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
        {courses.map((course, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-slate-200 overflow-hidden hover:shadow-xl transition-all group flex flex-col">
            <div className={`h-40 ${course.color} flex items-center justify-center relative overflow-hidden`}>
              <i className={`fas ${course.icon} text-white text-6xl opacity-20 absolute -right-4 -bottom-4 rotate-12`}></i>
              <div className="absolute top-4 left-4 bg-white/20 backdrop-blur-md px-3 py-1 rounded-full text-[10px] text-white font-bold uppercase tracking-wider border border-white/30">
                <i className="fas fa-users mr-1.5"></i> Présentiel
              </div>
              <i className={`fas ${course.icon} text-white text-5xl relative z-10 group-hover:scale-110 transition-transform`}></i>
            </div>
            <div className="p-6 space-y-4 flex-1 flex flex-col">
              <div className="flex justify-between items-center">
                <span className="px-3 py-1 bg-slate-100 text-slate-600 rounded-full text-[10px] font-bold uppercase tracking-wider">
                  {course.category}
                </span>
                <span className="text-slate-400 text-xs font-medium flex items-center gap-1">
                  <i className="far fa-clock"></i>
                  {course.duration}
                </span>
              </div>
              <h3 className="text-xl font-bold text-slate-800 group-hover:text-indigo-600 transition-colors h-14 line-clamp-2">{course.title}</h3>
              <p className="text-slate-500 text-sm leading-relaxed h-20 line-clamp-3">{course.description}</p>
              
              <div className="bg-slate-50 p-3 rounded-2xl space-y-2">
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <i className="fas fa-calendar-alt text-indigo-500 w-4"></i>
                  <span className="font-bold">Prochaine session:</span> {course.nextSession}
                </div>
                <div className="flex items-center gap-2 text-[11px] text-slate-500">
                  <i className="fas fa-map-pin text-rose-500 w-4"></i>
                  <span className="font-bold">Lieu:</span> {course.location}
                </div>
              </div>

              <div className="pt-4 mt-auto border-t border-slate-100 flex justify-between items-center">
                <span className={`text-[10px] font-black uppercase tracking-widest ${
                  course.level === 'Avancé' ? 'text-indigo-500' : 
                  course.level === 'Expert' ? 'text-amber-500' : 
                  course.level === 'Intermédiaire' ? 'text-blue-500' : 'text-emerald-500'
                }`}>
                  Niveau {course.level}
                </span>
                <button 
                  onClick={() => setSelectedCourse(course)}
                  className="bg-slate-900 hover:bg-indigo-600 text-white px-5 py-2 rounded-xl text-xs font-bold transition-colors flex items-center gap-2"
                >
                  S'inscrire
                  <i className="fas fa-chevron-right text-[10px]"></i>
                </button>
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Modal d'inscription */}
      {selectedCourse && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div 
            className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fadeIn" 
            onClick={() => !isSubmitting && setSelectedCourse(null)}
          ></div>
          <div className="relative bg-white w-full max-w-lg rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideDown">
            {isSuccess ? (
              <div className="p-12 text-center space-y-6">
                <div className="w-20 h-20 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-3xl animate-bounce">
                  <i className="fas fa-check"></i>
                </div>
                <h3 className="text-2xl font-bold text-slate-800">Inscription Confirmée !</h3>
                <p className="text-slate-500">
                  Votre demande pour la formation <strong>{selectedCourse.title}</strong> à {selectedCourse.location} a été enregistrée. Un conseiller vous contactera sous 24h.
                </p>
              </div>
            ) : (
              <>
                <div className={`${selectedCourse.color} p-8 text-white relative`}>
                  <button 
                    onClick={() => setSelectedCourse(null)}
                    className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors"
                  >
                    <i className="fas fa-times"></i>
                  </button>
                  <span className="text-[10px] font-bold uppercase tracking-widest bg-black/20 px-3 py-1 rounded-full border border-white/20">
                    Formulaire d'inscription
                  </span>
                  <h3 className="text-2xl font-bold mt-4">{selectedCourse.title}</h3>
                  <div className="mt-4 flex flex-wrap gap-4 text-xs opacity-90">
                    <span className="flex items-center gap-1.5"><i className="fas fa-calendar-day"></i> {selectedCourse.nextSession}</span>
                    <span className="flex items-center gap-1.5"><i className="fas fa-map-marker-alt"></i> {selectedCourse.location}</span>
                  </div>
                </div>

                <form onSubmit={handleRegister} className="p-8 space-y-5">
                  <div className="grid grid-cols-2 gap-4">
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Prénom</label>
                      <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none" placeholder="Jean" />
                    </div>
                    <div className="space-y-1.5">
                      <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Nom</label>
                      <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none" placeholder="Dupont" />
                    </div>
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Email professionnel</label>
                    <input required type="email" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none" placeholder="jean.dupont@ecole.com" />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Téléphone / WhatsApp</label>
                    <input required type="tel" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none" placeholder="+225 ..." />
                  </div>

                  <div className="space-y-1.5">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-400">Établissement</label>
                    <input required type="text" className="w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-3 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none" placeholder="Nom de votre école" />
                  </div>

                  <div className="pt-4">
                    <button 
                      type="submit"
                      disabled={isSubmitting}
                      className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-bold py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70"
                    >
                      {isSubmitting ? (
                        <>
                          <i className="fas fa-circle-notch animate-spin"></i>
                          Traitement...
                        </>
                      ) : (
                        <>
                          Confirmer mon inscription physique
                          <i className="fas fa-paper-plane text-xs"></i>
                        </>
                      )}
                    </button>
                    <p className="text-[10px] text-slate-400 text-center mt-4">
                      En vous inscrivant, vous acceptez d'être contacté pour finaliser les modalités logistiques du présentiel.
                    </p>
                  </div>
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Footer Info Section */}
      <section className="bg-white rounded-[2.5rem] p-10 border border-slate-200 shadow-sm overflow-hidden relative">
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-50 rounded-full -translate-y-1/2 translate-x-1/2 -z-0"></div>
        <div className="relative z-10 flex flex-col md:flex-row gap-10 items-center">
          <div className="w-20 h-20 bg-indigo-600 rounded-3xl flex items-center justify-center text-3xl text-white shadow-xl shadow-indigo-600/20">
            <i className="fas fa-headset"></i>
          </div>
          <div className="flex-1 space-y-2">
            <h3 className="text-2xl font-black text-slate-800">Formation sur Mesure ?</h3>
            <p className="text-slate-500 max-w-xl">
              Vous souhaitez organiser une session de formation physique directement au sein de votre établissement pour l'ensemble de votre personnel ?
            </p>
          </div>
          <button className="bg-slate-900 text-white px-8 py-4 rounded-2xl font-bold hover:bg-indigo-600 transition-colors whitespace-nowrap">
            Demander un devis
          </button>
        </div>
      </section>
    </div>
  );
};

export default FormationView;
