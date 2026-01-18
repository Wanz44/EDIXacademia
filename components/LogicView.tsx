
import React from 'react';

const LogicView: React.FC = () => {
  return (
    <div className="space-y-10 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Logique Métier & Algorithme de Délibération</h2>
        <p className="text-slate-600 mt-2">Précision technique sur le calcul des résultats et le passage de classe.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 p-8">
        <h3 className="text-xl font-bold text-slate-800 mb-6 flex items-center gap-2">
          <i className="fas fa-microchip text-indigo-600"></i>
          Algorithme de Calcul du Bulletin
        </h3>
        
        <div className="space-y-6">
          <div className="flex gap-4">
            <div className="hidden md:flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">1</div>
              <div className="w-0.5 flex-1 bg-slate-100 my-2"></div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-700">Calcul de la Moyenne par Matière (Mm)</h4>
              <p className="text-sm text-slate-600 mt-1">
                Le système agrège les notes d'évaluations (é) pondérées par leurs coefficients (c) respectifs au sein d'une période.
              </p>
              <div className="bg-slate-50 p-3 rounded mt-2 font-mono text-xs text-indigo-700">
                Mm = Σ(é_i * c_i) / Σ(c_i)
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="hidden md:flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">2</div>
              <div className="w-0.5 flex-1 bg-slate-100 my-2"></div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-700">Moyenne de Période (Mp)</h4>
              <p className="text-sm text-slate-600 mt-1">
                Somme des moyennes Mm multipliées par le coefficient de la matière (Cm).
              </p>
              <div className="bg-slate-50 p-3 rounded mt-2 font-mono text-xs text-indigo-700">
                Mp = Σ(Mm_j * Cm_j) / Σ(Cm_j)
              </div>
            </div>
          </div>

          <div className="flex gap-4">
            <div className="hidden md:flex flex-col items-center">
              <div className="w-8 h-8 rounded-full bg-indigo-100 text-indigo-600 flex items-center justify-center font-bold text-sm">3</div>
            </div>
            <div className="flex-1">
              <h4 className="font-bold text-slate-700">Moyenne Annuelle & Promotion (Ma)</h4>
              <p className="text-sm text-slate-600 mt-1">
                Moyenne pondérée des Mp de chaque période (T1, T2, T3) selon le poids (W) défini en administration.
              </p>
              <div className="bg-slate-50 p-3 rounded mt-2 font-mono text-xs text-indigo-700">
                Ma = Σ(Mp_k * W_k) / Σ(W_k)
              </div>
            </div>
          </div>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
        <section className="bg-indigo-900 text-white p-8 rounded-2xl relative overflow-hidden">
          <div className="relative z-10">
            <h3 className="text-xl font-bold mb-4">Lien Notes ↔ Périodes</h3>
            <p className="text-indigo-200 text-sm leading-relaxed">
              Pour garantir l'intégrité, la table <strong>Grades</strong> est liée à une <strong>Evaluation</strong> qui elle-même pointe vers une <strong>Period</strong>. 
              <br/><br/>
              Lorsqu'un administrateur coche <code className="text-white">is_closed = true</code> sur une période, un trigger de base de données (PostgreSQL) bloque tout INSERT/UPDATE/DELETE sur les notes liées, figeant ainsi les résultats officiels.
            </p>
          </div>
        </section>

        <section className="bg-emerald-50 border border-emerald-100 p-8 rounded-2xl">
          <h3 className="text-xl font-bold text-emerald-900 mb-4">Décision Automatique</h3>
          <p className="text-emerald-800 text-sm leading-relaxed mb-4">
            Le passage de classe est géré par un moteur de règles configurable :
          </p>
          <ul className="space-y-3">
            <li className="flex items-center gap-3 text-sm text-emerald-700">
              <i className="fas fa-check-circle"></i>
              <span><strong>Admis :</strong> Ma ≥ 10/20</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-emerald-700">
              <i className="fas fa-exclamation-triangle"></i>
              <span><strong>Redouble :</strong> Ma &lt; 9.5/20 (Seuil paramétrable)</span>
            </li>
            <li className="flex items-center gap-3 text-sm text-emerald-700">
              <i className="fas fa-ban"></i>
              <span><strong>Exclu :</strong> 2ème redoublement consécutif</span>
            </li>
          </ul>
        </section>
      </div>
    </div>
  );
};

export default LogicView;
