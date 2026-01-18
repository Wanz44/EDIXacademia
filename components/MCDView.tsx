
import React from 'react';
import { SCHEMA_MODULES } from '../constants';

const MCDView: React.FC = () => {
  return (
    <div className="space-y-8 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Modèle Conceptuel de Données</h2>
        <p className="text-slate-600 mt-2">Architecture relationnelle optimisée pour la gestion scolaire multi-niveaux.</p>
      </header>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {SCHEMA_MODULES.map((module) => (
          <section key={module.id} className="bg-white rounded-xl shadow-sm border border-slate-200 p-6">
            <div className="flex items-center gap-4 mb-6">
              <div className="w-12 h-12 rounded-lg bg-indigo-50 text-indigo-600 flex items-center justify-center text-xl">
                <i className={`fas ${module.icon}`}></i>
              </div>
              <div>
                <h3 className="text-xl font-bold text-slate-800">{module.title}</h3>
                <p className="text-slate-500 text-sm">{module.description}</p>
              </div>
            </div>

            <div className="space-y-6">
              {module.tables.map((table) => (
                <div key={table.name} className="border border-slate-100 rounded-lg overflow-hidden">
                  <div className="bg-slate-50 px-4 py-2 border-b border-slate-100 flex justify-between items-center">
                    <span className="font-mono text-indigo-700 font-bold text-sm">TABLE: {table.name}</span>
                    <span className="text-[10px] bg-indigo-100 text-indigo-700 px-2 py-0.5 rounded uppercase font-bold">Base</span>
                  </div>
                  <div className="p-0">
                    <table className="w-full text-left text-sm">
                      <thead>
                        <tr className="bg-white text-slate-400 text-[10px] uppercase tracking-wider">
                          <th className="px-4 py-2 font-semibold">Champ</th>
                          <th className="px-4 py-2 font-semibold">Type</th>
                          <th className="px-4 py-2 font-semibold text-right">Contrainte</th>
                        </tr>
                      </thead>
                      <tbody className="divide-y divide-slate-50">
                        {table.fields.map((field) => (
                          <tr key={field.name} className="hover:bg-slate-50/50 transition-colors">
                            <td className="px-4 py-2 font-medium text-slate-700">
                              {/* Display field name and its documentation if available */}
                              <div>{field.name}</div>
                              {field.description && (
                                <div className="text-[10px] text-slate-400 font-normal mt-0.5 leading-tight">
                                  {field.description}
                                </div>
                              )}
                            </td>
                            <td className="px-4 py-2 font-mono text-slate-500 text-xs">{field.type}</td>
                            <td className="px-4 py-2 text-right">
                              {field.isPK && <span className="bg-amber-100 text-amber-700 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">PK</span>}
                              {field.isFK && <span className="bg-blue-100 text-blue-700 px-1.5 py-0.5 rounded text-[10px] font-bold ml-1">FK</span>}
                            </td>
                          </tr>
                        ))}
                      </tbody>
                    </table>
                  </div>
                  <div className="bg-slate-50/50 px-4 py-2 border-t border-slate-100 italic text-[11px] text-slate-500">
                    {table.description}
                  </div>
                </div>
              ))}
            </div>
          </section>
        ))}
      </div>
    </div>
  );
};

export default MCDView;
