
import React, { useState } from 'react';

interface School {
  id: string;
  name: string;
  location: string;
  director: string;
  email: string;
  level: string;
  studentsCount: number;
  status: 'Actif' | 'En attente' | 'Suspendu';
}

interface UserAccount {
  id: string;
  fullName: string;
  email: string;
  role: 'Administrateur' | 'Directeur' | 'Secrétaire' | 'Enseignant' | 'Comptable';
  schoolName: string;
  status: 'Actif' | 'Inactif';
  lastLogin: string;
}

const AdminDashboardView: React.FC = () => {
  const [activeSubTab, setActiveSubTab] = useState<'SCHOOLS' | 'USERS'>('SCHOOLS');
  const [isAddingSchool, setIsAddingSchool] = useState(false);
  const [isAddingUser, setIsAddingUser] = useState(false);
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  
  const [schools, setSchools] = useState<School[]>([
    { id: '1', name: "Lycée Technique Abidjan", location: "Abidjan, CI", director: "M. Kouassi", email: "contact@lta.ci", level: "Lycée", studentsCount: 2450, status: 'Actif' },
    { id: '2', name: "Collège Moderne Dakar", location: "Dakar, SN", director: "Mme. Diop", email: "info@cmdakar.sn", level: "Collège", studentsCount: 1200, status: 'Actif' },
    { id: '3', name: "St. Mary Academy", location: "Nairobi, KE", director: "Dr. Mwangi", email: "admin@stmary.ke", level: "Primaire/Secondaire", studentsCount: 850, status: 'Actif' },
  ]);

  const [users, setUsers] = useState<UserAccount[]>([
    { id: 'u0', fullName: "Adonaï Lutonadio", email: "adonailutonadio@gmail.com", role: "Administrateur", schoolName: "Système Central", status: 'Actif', lastLogin: "Maintenant" },
    { id: 'u1', fullName: "Jean Dupont", email: "j.dupont@lta.ci", role: "Directeur", schoolName: "Lycée Technique Abidjan", status: 'Actif', lastLogin: "Il y a 10 min" },
    { id: 'u2', fullName: "Alice Traoré", email: "a.traore@cmdakar.sn", role: "Comptable", schoolName: "Collège Moderne Dakar", status: 'Actif', lastLogin: "Hier" },
    { id: 'u3', fullName: "Paul Atreides", email: "p.atreides@stmary.ke", role: "Enseignant", schoolName: "St. Mary Academy", status: 'Inactif', lastLogin: "Jamais" },
  ]);

  const [newSchool, setNewSchool] = useState({
    name: '',
    location: '',
    director: '',
    email: '',
    level: 'Lycée'
  });

  const [newUser, setNewUser] = useState({
    fullName: '',
    email: '',
    role: 'Administrateur' as UserAccount['role'],
    schoolName: '',
    password: ''
  });

  const handleAddSchool = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const schoolToAdd: School = {
        id: Math.random().toString(36).substr(2, 9),
        ...newSchool,
        studentsCount: 0,
        status: 'En attente'
      };
      setSchools([schoolToAdd, ...schools]);
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setIsAddingSchool(false);
        setNewSchool({ name: '', location: '', director: '', email: '', level: 'Lycée' });
      }, 2000);
    }, 1200);
  };

  const handleAddUser = (e: React.FormEvent) => {
    e.preventDefault();
    setIsSubmitting(true);
    setTimeout(() => {
      const userToAdd: UserAccount = {
        id: 'u' + Math.random().toString(36).substr(2, 5),
        fullName: newUser.fullName,
        email: newUser.email,
        role: newUser.role,
        schoolName: newUser.schoolName || "Non affecté",
        status: 'Actif',
        lastLogin: 'Jamais'
      };
      setUsers([userToAdd, ...users]);
      setIsSubmitting(false);
      setShowSuccess(true);
      setTimeout(() => {
        setShowSuccess(false);
        setIsAddingUser(false);
        setNewUser({ fullName: '', email: '', role: 'Administrateur', schoolName: '', password: '' });
      }, 2000);
    }, 1200);
  };

  const globalStats = [
    { label: "Écoles", value: schools.length.toString(), icon: "fa-school", trend: "+1", color: "bg-blue-500" },
    { label: "Utilisateurs", value: users.length.toString(), icon: "fa-users-cog", trend: "+3", color: "bg-indigo-500" },
    { label: "Revenue Annuel", value: "$1.2M", icon: "fa-money-bill-wave", trend: "+24%", color: "bg-emerald-500" },
    { label: "Formations", value: "24", icon: "fa-chalkboard-teacher", trend: "0%", color: "bg-amber-500" }
  ];

  return (
    <div className="space-y-10 animate-fadeIn pb-20">
      <header className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <div className="flex items-center gap-3">
            <h2 className="text-3xl font-black text-slate-800">Console d'Administration</h2>
            <span className="bg-slate-900 text-white text-[10px] font-black px-2 py-0.5 rounded uppercase tracking-widest shadow-lg">
              SUPREME ACCESS
            </span>
          </div>
          <p className="text-slate-600 mt-2">Gestion globale des licences et des accès privilégiés par l'Admin Suprême.</p>
        </div>
        <div className="flex gap-3">
          <button 
            onClick={() => { setActiveSubTab('SCHOOLS'); setIsAddingSchool(true); }}
            className="bg-indigo-600 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg shadow-indigo-600/20 hover:bg-indigo-700 transition-all active:scale-95"
          >
            <i className="fas fa-plus"></i>
            Nouvelle École
          </button>
          <button 
            onClick={() => { setActiveSubTab('USERS'); setIsAddingUser(true); }}
            className="bg-slate-900 text-white px-4 py-2 rounded-xl text-sm font-bold flex items-center gap-2 shadow-lg hover:bg-slate-800 transition-all active:scale-95"
          >
            <i className="fas fa-user-shield"></i>
            Créer un Compte
          </button>
        </div>
      </header>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {globalStats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-3xl border border-slate-200 p-6 shadow-sm hover:shadow-md transition-shadow group">
            <div className="flex justify-between items-start">
              <div className={`w-12 h-12 rounded-2xl ${stat.color} flex items-center justify-center text-white shadow-lg shadow-current/20 group-hover:scale-110 transition-transform`}>
                <i className={`fas ${stat.icon} text-lg`}></i>
              </div>
              <span className="text-[10px] font-black text-emerald-500 bg-emerald-50 px-2 py-1 rounded-full border border-emerald-100">
                {stat.trend}
              </span>
            </div>
            <div className="mt-6">
              <div className="text-3xl font-black text-slate-800">{stat.value}</div>
              <div className="text-slate-500 text-[11px] font-bold uppercase tracking-widest mt-1">{stat.label}</div>
            </div>
          </div>
        ))}
      </div>

      <div className="space-y-6">
        {/* Tab Selection */}
        <div className="flex gap-1 bg-slate-200 p-1 rounded-2xl w-fit">
          <button 
            onClick={() => setActiveSubTab('SCHOOLS')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeSubTab === 'SCHOOLS' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Écoles & Licences
          </button>
          <button 
            onClick={() => setActiveSubTab('USERS')}
            className={`px-6 py-2 rounded-xl text-xs font-black uppercase tracking-widest transition-all ${activeSubTab === 'USERS' ? 'bg-white text-indigo-600 shadow-sm' : 'text-slate-500 hover:text-slate-700'}`}
          >
            Gestion des Accès
          </button>
        </div>

        {activeSubTab === 'SCHOOLS' ? (
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-800">Établissements Partenaires</h3>
                <p className="text-slate-400 text-xs font-medium mt-1">Supervision des déploiements et cycles scolaires.</p>
              </div>
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input type="text" placeholder="Rechercher une école..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-4">Établissement</th>
                    <th className="px-8 py-4">Localisation</th>
                    <th className="px-8 py-4">Directeur</th>
                    <th className="px-8 py-4">Élèves</th>
                    <th className="px-8 py-4 text-right">Statut / Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {schools.map((school) => (
                    <tr key={school.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex flex-col">
                          <span className="text-sm font-bold text-slate-700">{school.name}</span>
                          <span className="text-[10px] text-indigo-500 font-bold uppercase tracking-widest">{school.level}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-2 text-xs text-slate-500">
                          <i className="fas fa-map-marker-alt text-slate-300"></i>
                          {school.location}
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <div className="flex flex-col">
                          <span className="text-xs font-medium text-slate-600">{school.director}</span>
                          <span className="text-[10px] text-slate-400">{school.email}</span>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-sm font-black text-slate-800">{school.studentsCount.toLocaleString()}</span>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-3">
                          <span className={`text-[9px] font-black px-2 py-1 rounded-full uppercase tracking-widest ${
                            school.status === 'Actif' ? 'bg-emerald-50 text-emerald-600 border border-emerald-100' :
                            'bg-amber-50 text-amber-600 border border-amber-100'
                          }`}>
                            {school.status}
                          </span>
                          <button className="text-slate-300 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-indigo-50">
                            <i className="fas fa-cog text-xs"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        ) : (
          <section className="bg-white rounded-[2.5rem] border border-slate-200 shadow-sm overflow-hidden">
            <div className="p-8 border-b border-slate-100 flex justify-between items-center bg-slate-50/50">
              <div>
                <h3 className="text-xl font-black text-slate-800">Hiérarchie des Comptes</h3>
                <p className="text-slate-400 text-xs font-medium mt-1">
                  Seul l'Admin Suprême peut créer des comptes <strong>Administrateurs</strong> pour les écoles.
                </p>
              </div>
              <div className="relative">
                <i className="fas fa-search absolute left-3 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                <input type="text" placeholder="Filtrer les comptes..." className="pl-9 pr-4 py-2 bg-white border border-slate-200 rounded-xl text-xs focus:outline-none focus:ring-2 focus:ring-indigo-500/20 w-48" />
              </div>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-left">
                <thead className="bg-slate-50 text-[10px] font-black text-slate-400 uppercase tracking-widest border-b border-slate-100">
                  <tr>
                    <th className="px-8 py-4">Nom & Identifiant</th>
                    <th className="px-8 py-4">Habilitation</th>
                    <th className="px-8 py-4">Rattaché à</th>
                    <th className="px-8 py-4">Activité</th>
                    <th className="px-8 py-4 text-right">Action</th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-slate-100">
                  {users.map((user) => (
                    <tr key={user.id} className="hover:bg-slate-50/50 transition-colors group">
                      <td className="px-8 py-5">
                        <div className="flex items-center gap-3">
                          <div className={`w-10 h-10 rounded-full flex items-center justify-center font-black text-xs border ${
                            user.role === 'Administrateur' ? 'bg-slate-900 text-white border-slate-900' : 'bg-slate-100 text-indigo-600 border-slate-200'
                          }`}>
                            {user.fullName.split(' ').map(n => n[0]).join('')}
                          </div>
                          <div className="flex flex-col">
                            <span className="text-sm font-bold text-slate-700">{user.fullName}</span>
                            <span className="text-[10px] text-slate-400">{user.email}</span>
                          </div>
                        </div>
                      </td>
                      <td className="px-8 py-5">
                        <span className={`px-3 py-1 text-[10px] font-black uppercase tracking-wider rounded-lg border flex items-center gap-2 w-fit ${
                          user.role === 'Administrateur' 
                            ? 'bg-amber-50 text-amber-700 border-amber-200' 
                            : 'bg-indigo-50 text-indigo-700 border-indigo-100'
                        }`}>
                          {user.role === 'Administrateur' && <i className="fas fa-crown text-[8px]"></i>}
                          {user.role}
                        </span>
                      </td>
                      <td className="px-8 py-5">
                        <span className="text-xs font-medium text-slate-600">{user.schoolName}</span>
                      </td>
                      <td className="px-8 py-5">
                         <div className="flex flex-col">
                            <span className="text-[10px] text-slate-400 font-bold uppercase">{user.lastLogin}</span>
                            <span className={`text-[9px] font-black uppercase tracking-widest mt-0.5 ${user.status === 'Actif' ? 'text-emerald-500' : 'text-rose-400'}`}>
                              {user.status}
                            </span>
                         </div>
                      </td>
                      <td className="px-8 py-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="text-slate-300 hover:text-indigo-600 transition-colors p-2 rounded-lg hover:bg-indigo-50">
                            <i className="fas fa-edit text-xs"></i>
                          </button>
                          <button className="text-slate-300 hover:text-rose-600 transition-colors p-2 rounded-lg hover:bg-rose-50">
                            <i className="fas fa-trash-alt text-xs"></i>
                          </button>
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </section>
        )}
      </div>

      {/* Modal Nouvelle École */}
      {isAddingSchool && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fadeIn" onClick={() => !isSubmitting && setIsAddingSchool(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideDown">
            {showSuccess ? (
              <SuccessState title="École Enregistrée !" message={`L'établissement ${newSchool.name} a été ajouté avec succès.`} />
            ) : (
              <>
                <ModalHeader color="bg-indigo-600" title="Déployer une Nouvelle École" desc="Création d'une instance scolaire dédiée." onClose={() => setIsAddingSchool(false)} />
                <form onSubmit={handleAddSchool} className="p-8 space-y-6">
                  <div className="space-y-1.5">
                    <label className="modal-label">Nom de l'établissement</label>
                    <input required type="text" className="modal-input" placeholder="Ex: École Royale" value={newSchool.name} onChange={(e) => setNewSchool({...newSchool, name: e.target.value})} />
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="modal-label">Type de cycle</label>
                      <select className="modal-input" value={newSchool.level} onChange={(e) => setNewSchool({...newSchool, level: e.target.value})}>
                        <option>Lycée</option><option>Collège</option><option>Primaire</option><option>Université</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="modal-label">Ville / Pays</label>
                      <input required type="text" className="modal-input" placeholder="Abidjan, CI" value={newSchool.location} onChange={(e) => setNewSchool({...newSchool, location: e.target.value})} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="modal-label">Email Principal</label>
                      <input required type="email" className="modal-input" placeholder="contact@ecole.com" value={newSchool.email} onChange={(e) => setNewSchool({...newSchool, email: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="modal-label">Directeur</label>
                      <input required type="text" className="modal-input" placeholder="Nom complet" value={newSchool.director} onChange={(e) => setNewSchool({...newSchool, director: e.target.value})} />
                    </div>
                  </div>
                  <SubmitButton isSubmitting={isSubmitting} label="Activer la Licence" />
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Modal Nouveau Utilisateur (Inclus création Administrateur par l'Admin Suprême) */}
      {isAddingUser && (
        <div className="fixed inset-0 z-[200] flex items-center justify-center px-4">
          <div className="absolute inset-0 bg-slate-900/60 backdrop-blur-sm animate-fadeIn" onClick={() => !isSubmitting && setIsAddingUser(false)}></div>
          <div className="relative bg-white w-full max-w-xl rounded-[2.5rem] shadow-2xl overflow-hidden animate-slideDown">
            {showSuccess ? (
              <SuccessState title="Accès Accordé !" message={`Le compte pour ${newUser.fullName} a été créé avec les privilèges spécifiés.`} />
            ) : (
              <>
                <ModalHeader 
                  color="bg-slate-900" 
                  title="Création de Compte Privilégié" 
                  desc="Seul l'Admin Suprême peut attribuer des rôles d'administration locale." 
                  onClose={() => setIsAddingUser(false)} 
                />
                <form onSubmit={handleAddUser} className="p-8 space-y-6">
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="modal-label">Nom Complet</label>
                      <input required type="text" className="modal-input" placeholder="Jean Dupont" value={newUser.fullName} onChange={(e) => setNewUser({...newUser, fullName: e.target.value})} />
                    </div>
                    <div className="space-y-1.5">
                      <label className="modal-label">Email Professionnel</label>
                      <input required type="email" className="modal-input" placeholder="admin.local@ecole.com" value={newUser.email} onChange={(e) => setNewUser({...newUser, email: e.target.value})} />
                    </div>
                  </div>
                  <div className="grid grid-cols-2 gap-6">
                    <div className="space-y-1.5">
                      <label className="modal-label">Niveau d'Habilitation</label>
                      <select className="modal-input font-bold" value={newUser.role} onChange={(e) => setNewUser({...newUser, role: e.target.value as UserAccount['role']})}>
                        <option value="Administrateur">Administrateur (Gestion École)</option>
                        <option value="Directeur">Directeur</option>
                        <option value="Comptable">Comptable</option>
                        <option value="Secrétaire">Secrétaire</option>
                        <option value="Enseignant">Enseignant</option>
                      </select>
                    </div>
                    <div className="space-y-1.5">
                      <label className="modal-label">Affectation</label>
                      <select required className="modal-input" value={newUser.schoolName} onChange={(e) => setNewUser({...newUser, schoolName: e.target.value})}>
                        <option value="">Sélectionner une école</option>
                        <option value="Système Central">Système Central (Support)</option>
                        {schools.map(s => <option key={s.id} value={s.name}>{s.name}</option>)}
                      </select>
                    </div>
                  </div>
                  <div className="space-y-1.5">
                    <label className="modal-label">Mot de passe initial</label>
                    <div className="relative">
                      <i className="fas fa-key absolute left-4 top-1/2 -translate-y-1/2 text-slate-400 text-xs"></i>
                      <input required type="password" className="modal-input pl-12" placeholder="••••••••" value={newUser.password} onChange={(e) => setNewUser({...newUser, password: e.target.value})} />
                    </div>
                  </div>
                  <div className="bg-slate-50 p-4 rounded-2xl border border-slate-100">
                    <p className="text-[10px] text-slate-500 italic flex items-center gap-2">
                      <i className="fas fa-info-circle text-indigo-500"></i>
                      Note: L'attribution du rôle "Administrateur" donne un contrôle total sur l'instance de l'école sélectionnée.
                    </p>
                  </div>
                  <SubmitButton isSubmitting={isSubmitting} label="Valider et Créer l'Accès" />
                </form>
              </>
            )}
          </div>
        </div>
      )}

      {/* Styles inline pour les formulaires modaux */}
      <style>{`
        .modal-label { @apply text-[10px] font-black uppercase tracking-widest text-slate-400 ml-1; }
        .modal-input { @apply w-full bg-slate-50 border border-slate-200 rounded-xl px-4 py-4 text-sm focus:ring-2 focus:ring-indigo-500/20 focus:outline-none focus:border-indigo-500 transition-all; }
      `}</style>
    </div>
  );
};

const ModalHeader: React.FC<{color: string, title: string, desc: string, onClose: () => void}> = ({color, title, desc, onClose}) => (
  <div className={`${color} p-8 text-white relative`}>
    <button onClick={onClose} className="absolute top-6 right-6 w-10 h-10 bg-white/20 hover:bg-white/40 rounded-full flex items-center justify-center transition-colors">
      <i className="fas fa-times"></i>
    </button>
    <div className="w-14 h-14 bg-white/20 rounded-2xl flex items-center justify-center text-2xl mb-4 border border-white/20">
      <i className="fas fa-user-shield"></i>
    </div>
    <h3 className="text-2xl font-black">{title}</h3>
    <p className="text-white/70 text-xs mt-2">{desc}</p>
  </div>
);

const SuccessState: React.FC<{title: string, message: string}> = ({title, message}) => (
  <div className="p-16 text-center space-y-6">
    <div className="w-24 h-24 bg-emerald-100 text-emerald-600 rounded-full flex items-center justify-center mx-auto text-4xl animate-bounce">
      <i className="fas fa-check"></i>
    </div>
    <h3 className="text-2xl font-black text-slate-800">{title}</h3>
    <p className="text-slate-500 font-medium">{message}</p>
  </div>
);

const SubmitButton: React.FC<{isSubmitting: boolean, label: string}> = ({isSubmitting, label}) => (
  <div className="pt-4">
    <button type="submit" disabled={isSubmitting} className="w-full bg-slate-900 hover:bg-indigo-600 text-white font-black py-4 rounded-2xl shadow-xl transition-all flex items-center justify-center gap-3 disabled:opacity-70 active:scale-[0.98]">
      {isSubmitting ? (
        <><i className="fas fa-circle-notch animate-spin"></i> Déploiement des accès...</>
      ) : (
        <>{label} <i className="fas fa-shield-check ml-1"></i></>
      )}
    </button>
  </div>
);

export default AdminDashboardView;
