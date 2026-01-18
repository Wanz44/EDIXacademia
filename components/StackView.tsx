
import React from 'react';

const StackView: React.FC = () => {
  const techs = [
    { name: 'Next.js', icon: 'fa-react', desc: 'Frontend SSR & API Routes', color: 'text-slate-900' },
    { name: 'Node.js / TS', icon: 'fa-node-js', desc: 'Backend performant et typé', color: 'text-green-600' },
    { name: 'PostgreSQL', icon: 'fa-database', desc: 'Intégrité relationnelle stricte', color: 'text-blue-600' },
    { name: 'Prisma', icon: 'fa-code', desc: 'ORM moderne pour accès rapide', color: 'text-indigo-600' },
    { name: 'Redis', icon: 'fa-bolt', desc: 'Caching des emplois du temps', color: 'text-red-600' },
    { name: 'Docker', icon: 'fa-docker', desc: 'Déploiement reproductible', color: 'text-blue-500' }
  ];

  return (
    <div className="space-y-10 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Stack Technique Recommandée</h2>
        <p className="text-slate-600 mt-2">Choix technologiques pour une robustesse et une sécurité maximale.</p>
      </header>

      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {techs.map((t) => (
          <div key={t.name} className="bg-white p-6 rounded-2xl shadow-sm border border-slate-200 hover:shadow-md transition-shadow">
            <div className={`text-4xl mb-4 ${t.color}`}>
              <i className={`fab ${t.icon}`}></i>
            </div>
            <h3 className="text-lg font-bold text-slate-800">{t.name}</h3>
            <p className="text-slate-500 text-sm mt-1">{t.desc}</p>
          </div>
        ))}
      </div>

      <div className="bg-indigo-50 p-8 rounded-3xl border border-indigo-100">
        <h3 className="text-xl font-bold text-indigo-900 mb-4">Pourquoi PostgreSQL ?</h3>
        <p className="text-indigo-800 leading-relaxed text-sm">
          Pour un ERP scolaire, l'intégrité des données est non-négociable. PostgreSQL offre des fonctionnalités avancées comme les <strong>Foreign Keys</strong>, les <strong>Triggers</strong> (pour automatiser l'historisation des changements de classe) et le support natif du <strong>JSONB</strong> pour les métadonnées flexibles des élèves.
        </p>
      </div>
    </div>
  );
};

export default StackView;
