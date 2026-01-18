
import { ArchitectureModule, APIRoute } from './types';

export const SCHEMA_MODULES: ArchitectureModule[] = [
  {
    id: 'identity',
    title: 'Identité & Inscriptions',
    icon: 'fa-id-card',
    description: 'Gestion des profils élèves, tuteurs et inscriptions annuelles.',
    tables: [
      {
        name: 'Students',
        description: 'Dossier de l\'élève.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'registration_number', type: 'STRING' },
          { name: 'first_name', type: 'STRING' },
          { name: 'last_name', type: 'STRING' },
          { name: 'guardian_id', type: 'UUID', isFK: true }
        ]
      },
      {
        name: 'Guardians',
        description: 'Responsables légaux (Père, Mère, Tuteur).',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'full_name', type: 'STRING' },
          { name: 'phone', type: 'STRING' },
          { name: 'email', type: 'STRING' }
        ]
      }
    ]
  },
  {
    id: 'hr',
    title: 'Ressources Humaines',
    icon: 'fa-users-cog',
    description: 'Gestion du personnel enseignant et administratif.',
    tables: [
      {
        name: 'Staff',
        description: 'Employés de l\'établissement.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'role', type: 'ENUM (Teacher, Admin, Director)' },
          { name: 'salary_base', type: 'DECIMAL' },
          { name: 'hire_date', type: 'DATE' }
        ]
      }
    ]
  },
  {
    id: 'academic',
    title: 'Vie Académique',
    icon: 'fa-calendar-alt',
    description: 'Emplois du temps et suivi des présences.',
    tables: [
      {
        name: 'Schedules',
        description: 'Créneaux de cours par classe.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'course_assignment_id', type: 'UUID', isFK: true },
          { name: 'day_of_week', type: 'INTEGER' },
          { name: 'start_time', type: 'TIME' },
          { name: 'end_time', type: 'TIME' }
        ]
      },
      {
        name: 'Attendances',
        description: 'Suivi journalier des absences.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'student_id', type: 'UUID', isFK: true },
          { name: 'schedule_id', type: 'UUID', isFK: true },
          { name: 'status', type: 'ENUM (Present, Absent, Excused)' },
          { name: 'date', type: 'DATE' }
        ]
      }
    ]
  },
  {
    id: 'evaluations',
    title: 'Évaluations & Notes',
    icon: 'fa-file-signature',
    description: 'Moteur de délibération et bulletins.',
    tables: [
      {
        name: 'Periods',
        description: 'Cycles (Trimestre 1, 2, 3).',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'name', type: 'STRING' },
          { name: 'weight', type: 'DECIMAL', description: 'Impact sur la moyenne annuelle' },
          { name: 'is_closed', type: 'BOOLEAN', description: 'Verrouillage des notes' }
        ]
      },
      {
        name: 'Evaluations',
        description: 'Types d\'épreuves (Interro, Examen).',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'course_assignment_id', type: 'UUID', isFK: true },
          { name: 'period_id', type: 'UUID', isFK: true },
          { name: 'type', type: 'ENUM (Quiz, Midterm, Final)' },
          { name: 'coefficient', type: 'DECIMAL' }
        ]
      },
      {
        name: 'Grades',
        description: 'Notes individuelles.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'student_id', type: 'UUID', isFK: true },
          { name: 'evaluation_id', type: 'UUID', isFK: true },
          { name: 'value', type: 'DECIMAL' }
        ]
      }
    ]
  },
  {
    id: 'finance',
    title: 'Finances',
    icon: 'fa-money-bill-wave',
    description: 'Trésorerie et scolarité.',
    tables: [
      {
        name: 'TuitionFees',
        description: 'Configuration des frais par niveau.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'class_id', type: 'UUID', isFK: true },
          { name: 'amount', type: 'DECIMAL' }
        ]
      },
      {
        name: 'Payments',
        description: 'Reçus de paiement.',
        fields: [
          { name: 'id', type: 'UUID', isPK: true },
          { name: 'student_id', type: 'UUID', isFK: true },
          { name: 'amount_paid', type: 'DECIMAL' },
          { name: 'reference', type: 'STRING' }
        ]
      }
    ]
  }
];

export const API_ROUTES: APIRoute[] = [
  { method: 'POST', path: '/evaluations', description: 'Création d\'une session d\'examen' },
  { method: 'GET', path: '/reports/student/:id', description: 'Génération du bulletin PDF' },
  { method: 'POST', path: '/grades/bulk-upload', description: 'Saisie rapide des notes par tableur' },
  { method: 'POST', path: '/payments/process', description: 'Enregistrement transaction et envoi reçu' },
  { method: 'GET', path: '/deliberation/class/:id', description: 'Calcul automatique des rangs et décisions' }
];
