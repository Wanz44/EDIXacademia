
import React, { useState } from 'react';

interface LandingViewProps {
  onLogin: (email: string) => void;
  onExplore: () => void;
}

const LandingView: React.FC<LandingViewProps> = ({ onLogin, onExplore }) => {
  const [showLoginModal, setShowLoginModal] = useState(false);
  const [isConnecting, setIsConnecting] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [loginForm, setLoginForm] = useState({ email: '', password: '' });

  const handleSimulatedLogin = (e: React.FormEvent) => {
    e.preventDefault();
    setIsConnecting(true);
    setError(null);

    // Simulation d'authentification avec les identifiants fournis
    setTimeout(() => {
      if (
        loginForm.email === 'adonailutonadio@gmail.com' && 
        loginForm.password === 'Adonai_@0912'
      ) {
        setIsConnecting(false);
        setShowLoginModal(false);
        onLogin(loginForm.email);
      } else {
        setIsConnecting(false);
        setError("Identifiants incorrects. Veuillez vérifier votre email et mot de passe.");
      }
    }, 1500);
  };

  return (
    <div className="bg-slate-900 text-white min-h-screen selection:bg-indigo-500 selection:text-white relative">
      {/* Hero Section */}
      <section className="relative pt-20 pb-32 overflow-hidden">
        <div className="absolute top-0 left-1/2 -translate-x-1/2 w-full h-full pointer-events-none">
            <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-indigo-600/20 blur-[120px] rounded-full"></div>
            <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-emerald-600/20 blur-[120px] rounded-full"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div className="space-y-8 animate-fadeIn">
              <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-indigo-500/10 border border-indigo-500/20 text-indigo-400 text-xs font-bold uppercase tracking-widest">
                <i className="fas fa-sparkles"></i>
                Plateforme de gestion scolaire n°1
              </div>
              <h1 className="text-5xl md:text-7xl font-black leading-tight bg-gradient-to-r from-white via-white to-slate-500 bg-clip-text text-transparent">
                L'avenir de votre <br/>
                <span className="text-indigo-400">académie</span> commence ici.
              </h1>
              <p className="text-lg text-slate-400 leading-relaxed max-w-xl">
                Propulsez votre établissement dans l'ère numérique. EDIX academia centralise vos inscriptions, finances et pédagogie dans un écosystème unique et intelligent.
              </p>
              <div className="flex flex-wrap gap-4 pt-4">
                <button 
                  onClick={() => { setShowLoginModal(true); setError(null); }}
                  className="px-8 py-4 bg-indigo-600 hover:bg-indigo-700 text-white font-bold rounded-2xl transition-all transform hover:-translate-y-1 shadow-xl shadow-indigo-500/20 flex items-center gap-3"
                >
                  <i className="fas fa-rocket"></i>
                  Accéder à la plateforme
                </button>
                <button className="px-8 py-4 bg-slate-800 hover:bg-slate-700 text-white font-bold rounded-2xl transition-all border border-slate-700">
                  Réserver un appel
                </button>
              </div>
              <div className="flex items-center gap-6 pt-4 text-slate-500">
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-indigo-500"></i>
                  <span className="text-sm font-medium">Sans engagement</span>
                </div>
                <div className="flex items-center gap-2">
                  <i className="fas fa-check text-indigo-500"></i>
                  <span className="text-sm font-medium">Support 24/7</span>
                </div>
              </div>
            </div>
            
            <div className="relative animate-fadeIn delay-100 group">
              <div className="absolute inset-0 bg-indigo-500/30 blur-[100px] -z-10 opacity-30 group-hover:opacity-50 transition-opacity"></div>
              <div className="rounded-3xl border border-slate-700 bg-slate-800/50 backdrop-blur-xl p-2 shadow-2xl overflow-hidden transform group-hover:scale-[1.02] transition-transform duration-500">
                <div className="absolute top-4 left-4 flex gap-1.5 z-20">
                  <div className="w-2.5 h-2.5 rounded-full bg-rose-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-amber-500/80"></div>
                  <div className="w-2.5 h-2.5 rounded-full bg-emerald-500/80"></div>
                </div>
                <img 
                  src="https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&w=1170&q=80" 
                  alt="Interface Dashboard" 
                  className="rounded-2xl w-full grayscale-[10%] hover:grayscale-0 transition-all duration-700"
                />
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* Features Grid */}
      <section id="features" className="py-24 bg-slate-950">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center mb-20 space-y-4">
            <h2 className="text-4xl font-bold text-white">Fonctionnalités métiers</h2>
            <p className="text-slate-400 max-w-2xl mx-auto">
              Une infrastructure robuste conçue pour répondre aux défis quotidiens des directeurs et enseignants.
            </p>
          </div>

          <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            <FeatureCard 
              icon="fa-users" 
              title="Gestion des élèves" 
              desc="Inscriptions, dossiers scolaires, bulletins de notes, suivi individualisé. Centralisation sécurisée."
              color="text-emerald-400"
            />
            <FeatureCard 
              icon="fa-chalkboard-teacher" 
              title="Gestion du personnel" 
              desc="Planification des emplois du temps, gestion des congés, évaluations et communication interne."
              color="text-indigo-400"
            />
            <FeatureCard 
              icon="fa-credit-card" 
              title="Paiements" 
              desc="Facturation automatisée, suivi des paiements, génération de reçus et rappels automatiques."
              color="text-emerald-400"
            />
            <FeatureCard 
              icon="fa-chart-bar" 
              title="Tableaux de bord" 
              desc="Analyses en temps réel, indicateurs de performance, rapports personnalisables."
              color="text-indigo-400"
            />
            <FeatureCard 
              icon="fa-comments" 
              title="Communication" 
              desc="Messagerie intégrée, annonces, partage de documents et notifications push."
              color="text-emerald-400"
            />
            <FeatureCard 
              icon="fa-shield-alt" 
              title="Sécurité" 
              desc="Données chiffrées, sauvegardes automatiques, contrôle d'accès granulaire (RGPD)."
              color="text-rose-400"
            />
          </div>
        </div>
      </section>

      {/* Targets */}
      <section id="targets" className="py-24 bg-slate-900">
        <div className="max-w-7xl mx-auto px-6">
          <div className="grid md:grid-cols-4 gap-8 text-white">
            <TargetItem icon="fa-school" title="Écoles" desc="Maternelles et Primaires" />
            <TargetItem icon="fa-university" title="Collèges" desc="Lycées & Supérieur" />
            <TargetItem icon="fa-book-open" title="Centres" desc="Organismes de formation" />
            <TargetItem icon="fa-user-tie" title="Administrateurs" desc="Directeurs & Managers" />
          </div>
        </div>
      </section>

      {/* CTA */}
      <section id="cta" className="py-32 relative overflow-hidden bg-indigo-600">
        <div className="absolute inset-0 bg-black/10"></div>
        <div className="max-w-4xl mx-auto px-6 text-center relative z-10 space-y-8">
          <h2 className="text-4xl md:text-5xl font-black text-white">Prêt à transformer votre gestion ?</h2>
          <p className="text-xl text-indigo-100">
            Rejoignez plus de 500 établissements scolaires qui ont déjà franchi le pas vers l'excellence opérationnelle.
          </p>
          <div className="flex justify-center gap-6">
            <button 
              onClick={() => setShowLoginModal(true)}
              className="px-10 py-5 bg-white text-indigo-600 font-black rounded-2xl hover:scale-105 transition-all shadow-2xl"
            >
              Démarrer mon essai gratuit
            </button>
          </div>
          <p className="text-indigo-200 text-sm">Aucune carte bancaire requise pour l'essai.</p>
        </div>
      </section>

      {/* Login Modal Overlay */}
      {showLoginModal && (
        <div className="fixed inset-0 z-[1000] flex items-center justify-center p-4">
          <div 
            className="absolute inset-0 bg-slate-950/80 backdrop-blur-md animate-fadeIn"
            onClick={() => !isConnecting && setShowLoginModal(false)}
          ></div>
          <div className="relative bg-slate-900 border border-slate-800 w-full max-w-md rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideDown p-8 md:p-10">
            <div className="text-center space-y-2 mb-8">
              <div className="w-16 h-16 bg-indigo-600 rounded-2xl flex items-center justify-center mx-auto mb-4 shadow-lg shadow-indigo-600/20">
                <i className="fas fa-lock text-white text-2xl"></i>
              </div>
              <h2 className="text-3xl font-black text-white">Connexion</h2>
              <p className="text-slate-400 text-sm">Accédez à votre espace EDIX Academia</p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-rose-500/10 border border-rose-500/20 rounded-2xl flex items-start gap-3 animate-fadeIn">
                <i className="fas fa-exclamation-circle text-rose-500 mt-1"></i>
                <p className="text-xs text-rose-200 leading-relaxed font-medium">{error}</p>
              </div>
            )}

            <form onSubmit={handleSimulatedLogin} className="space-y-6">
              <div className="space-y-4">
                <div className="space-y-1.5">
                  <label className="text-[10px] font-black uppercase tracking-widest text-slate-500 ml-1">Email Professionnel</label>
                  <div className="relative">
                    <i className="fas fa-envelope absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
                    <input 
                      required 
                      type="email" 
                      className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                      placeholder="admin@ecole.com"
                      value={loginForm.email}
                      onChange={(e) => { setLoginForm({...loginForm, email: e.target.value}); setError(null); }}
                    />
                  </div>
                </div>
                <div className="space-y-1.5">
                  <div className="flex justify-between items-center px-1">
                    <label className="text-[10px] font-black uppercase tracking-widest text-slate-500">Mot de passe</label>
                    <button type="button" className="text-[10px] font-bold text-indigo-400 hover:text-indigo-300">Oublié ?</button>
                  </div>
                  <div className="relative">
                    <i className="fas fa-key absolute left-4 top-1/2 -translate-y-1/2 text-slate-500 text-xs"></i>
                    <input 
                      required 
                      type="password" 
                      className="w-full bg-slate-800 border border-slate-700 rounded-2xl pl-12 pr-4 py-4 text-sm text-white focus:ring-2 focus:ring-indigo-500/20 focus:border-indigo-500 outline-none transition-all"
                      placeholder="••••••••"
                      value={loginForm.password}
                      onChange={(e) => { setLoginForm({...loginForm, password: e.target.value}); setError(null); }}
                    />
                  </div>
                </div>
              </div>

              <button 
                type="submit"
                disabled={isConnecting}
                className="w-full bg-indigo-600 hover:bg-indigo-500 text-white font-bold py-4 rounded-2xl shadow-xl shadow-indigo-600/20 transition-all flex items-center justify-center gap-3 disabled:opacity-70 group"
              >
                {isConnecting ? (
                  <>
                    <i className="fas fa-circle-notch animate-spin"></i>
                    Vérification...
                  </>
                ) : (
                  <>
                    Se connecter
                    <i className="fas fa-arrow-right text-xs group-hover:translate-x-1 transition-transform"></i>
                  </>
                )}
              </button>

              <div className="text-center pt-2">
                <p className="text-[11px] text-slate-500">
                  Pas encore de compte ? <button type="button" className="text-indigo-400 font-bold hover:underline">Demander une démo</button>
                </p>
              </div>
            </form>
          </div>
        </div>
      )}
    </div>
  );
};

const FeatureCard: React.FC<{icon: string, title: string, desc: string, color: string}> = ({icon, title, desc, color}) => (
  <div className="p-8 rounded-3xl bg-slate-900 border border-slate-800 hover:border-indigo-500/50 transition-all group hover:-translate-y-2">
    <div className={`w-14 h-14 rounded-2xl bg-slate-800 flex items-center justify-center text-2xl mb-6 ${color} group-hover:bg-indigo-500/10 transition-colors`}>
      <i className={`fas ${icon}`}></i>
    </div>
    <h3 className="text-xl font-bold mb-3 text-white">{title}</h3>
    <p className="text-slate-400 text-sm leading-relaxed">{desc}</p>
  </div>
);

const TargetItem: React.FC<{icon: string, title: string, desc: string}> = ({icon, title, desc}) => (
  <div className="text-center space-y-2 group">
    <div className="w-20 h-20 mx-auto rounded-full bg-slate-800 border border-slate-700 flex items-center justify-center text-3xl text-indigo-400 group-hover:scale-110 group-hover:bg-indigo-500 group-hover:text-white transition-all duration-500">
      <i className={`fas ${icon}`}></i>
    </div>
    <h4 className="font-bold text-lg">{title}</h4>
    <p className="text-slate-500 text-[10px] font-bold uppercase tracking-wider">{desc}</p>
  </div>
);

export default LandingView;
