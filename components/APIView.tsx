
import React from 'react';
import { API_ROUTES } from '../constants';

const APIView: React.FC = () => {
  return (
    <div className="space-y-10 animate-fadeIn">
      <header>
        <h2 className="text-3xl font-bold text-slate-800">Endpoints API Principaux</h2>
        <p className="text-slate-600 mt-2">Documentation des routes critiques pour les modules Examen et Paiement.</p>
      </header>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-200 overflow-hidden">
        <table className="w-full text-left">
          <thead className="bg-slate-50 border-b border-slate-200">
            <tr>
              <th className="px-6 py-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Méthode</th>
              <th className="px-6 py-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Route</th>
              <th className="px-6 py-4 font-bold text-slate-500 text-xs uppercase tracking-wider">Description</th>
              <th className="px-6 py-4 font-bold text-slate-500 text-xs uppercase tracking-wider text-right">Statut</th>
            </tr>
          </thead>
          <tbody className="divide-y divide-slate-100">
            {API_ROUTES.map((route) => (
              <tr key={route.path} className="hover:bg-slate-50 transition-colors">
                <td className="px-6 py-4">
                  <span className={`px-2 py-1 rounded text-[10px] font-bold ${
                    route.method === 'GET' ? 'bg-blue-100 text-blue-700' : 
                    route.method === 'POST' ? 'bg-green-100 text-green-700' : 
                    'bg-slate-100 text-slate-700'
                  }`}>
                    {route.method}
                  </span>
                </td>
                <td className="px-6 py-4 font-mono text-xs text-indigo-600 font-semibold">{route.path}</td>
                <td className="px-6 py-4 text-sm text-slate-600">{route.description}</td>
                <td className="px-6 py-4 text-right">
                  <div className="flex justify-end items-center gap-1 text-green-500">
                    <div className="w-1.5 h-1.5 rounded-full bg-current"></div>
                    <span className="text-[10px] font-bold">Stable</span>
                  </div>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <div className="grid md:grid-cols-2 gap-8">
        <div className="bg-slate-900 rounded-2xl p-6 text-white font-mono text-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
            <span className="text-slate-500">Exemple: Request POST /payments</span>
            <button className="text-slate-500 hover:text-white"><i className="far fa-copy"></i></button>
          </div>
          <pre className="text-indigo-300">
{`{
  "student_id": "9b1deb4d-3b7d-4bad-9bdd-2b0d7b3dcb6d",
  "amount": 250000,
  "payment_method": "MTN_MOMO",
  "period_id": "trim-1-2023",
  "fee_type": "TUITION"
}`}
          </pre>
        </div>

        <div className="bg-slate-900 rounded-2xl p-6 text-white font-mono text-xs">
          <div className="flex justify-between items-center mb-4 border-b border-slate-800 pb-2">
            <span className="text-slate-500">Exemple: Response 201 Created</span>
            <button className="text-slate-500 hover:text-white"><i className="far fa-copy"></i></button>
          </div>
          <pre className="text-green-400">
{`{
  "status": "success",
  "receipt_id": "REC-2023-00124",
  "transaction_id": "tx_932847293",
  "timestamp": "2023-10-12T14:30:00Z"
}`}
          </pre>
        </div>
      </div>
    </div>
  );
};

export default APIView;
