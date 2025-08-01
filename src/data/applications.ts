export interface Application {
  id: string;
  name: string;
  function: string;
  editeur: string;
  type: 'Web' | 'Macro' | 'Lourde';
  version: string;
  portalUnique: 'O' | 'N' | 'N/A';
  hosting: 'DBS' | 'LOCAL' | 'EXTERIEUR';
}

export const applications: Application[] = [
  { id: '1', name: 'Flexcube', function: 'CoreBanking', editeur: 'Dbs/Oracle', type: 'Web', version: '14.3.0.7.0', portalUnique: 'O', hosting: 'DBS' },
  { id: '2', name: 'AFG Ebank (OBDX)', function: 'Mobile Banking', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'N/A', hosting: 'DBS' },
  { id: '3', name: 'OAS (Oracle Analytics Server)', function: 'Gestion du Reporting', editeur: 'Dbs/Oracle', type: 'Web', version: '', portalUnique: 'O', hosting: 'DBS' },
  { id: '4', name: 'CARTHAGO Règlementaire', function: 'Gestion du Reporting Règlementaire Banque Centrale', editeur: '', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '5', name: 'SmartACCESS', function: 'Gestion de la Compensation', editeur: 'SmartAPP', type: 'Web', version: '1.0', portalUnique: 'O', hosting: 'LOCAL' },
  { id: '6', name: 'PayWay', function: 'CoreMonetique', editeur: 'Paylogic', type: 'Web', version: '4.0', portalUnique: 'O', hosting: 'DBS' },
  { id: '7', name: 'Reis Kyc', function: 'Conformité', editeur: 'Vneuron', type: 'Web', version: '23.0.4', portalUnique: 'O', hosting: 'EXTERIEUR' },
  { id: '8', name: 'Reis AML', function: 'Conformité', editeur: 'Vneuron', type: 'Web', version: '', portalUnique: 'N', hosting: 'EXTERIEUR' },
  { id: '9', name: 'EASTNET Swift', function: 'Envoi et Réception Messages Swift', editeur: 'Eastnet', type: 'Web', version: '', portalUnique: 'O', hosting: 'DBS' },
  { id: '10', name: 'AMS', function: 'Envoi Notifications SMS et Email', editeur: 'Dbs', type: 'Web', version: '2.2.2', portalUnique: 'N', hosting: 'DBS' },
  { id: '11', name: 'Credit Factory', function: 'Workflow crédit', editeur: 'Credit Factory', type: 'Web', version: '', portalUnique: 'O', hosting: 'EXTERIEUR' },
  { id: '12', name: 'Macro Excel Chargement de Masse', function: 'Chargement fichier format DE', editeur: 'Dbs', type: 'Macro', version: '', portalUnique: 'N/A', hosting: 'LOCAL' },
  { id: '13', name: 'Application des salaires', function: 'Chargement virements de masses internes et confrère', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '14', name: 'Western Union & Ria', function: 'envoi et réception d\'argent', editeur: 'Western/RIA', type: 'Web', version: '', portalUnique: 'O', hosting: 'EXTERIEUR' },
  { id: '15', name: 'SYSAID', function: 'Gestion des Incidents Requetes et Changement', editeur: 'Dbs', type: 'Web', version: '24.1.10 b13', portalUnique: 'O', hosting: 'DBS' },
  { id: '16', name: 'SAGE PAIE', function: 'Gestion de la Paie', editeur: 'IMPACT TECHNOLOGIE', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '17', name: 'FLEXDECLARE', function: 'Gestion reporting reglementaire', editeur: 'NKM Technology', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '18', name: 'GFA', function: 'Gestion de File d\'attente', editeur: 'Carebusiness', type: 'Lourde', version: '2.0.5', portalUnique: 'N', hosting: 'DBS' },
  { id: '19', name: 'Planner', function: 'Outil de réclamation', editeur: 'Microsoft', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '20', name: 'Commandes chequier', function: 'Extraction des commandes chequier à destination du faconnier', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '21', name: 'Prélèvements des commissions sur virement OBDX', function: 'Prélèvements des commissions sur virement OBDX', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '22', name: 'Portail WAVE B2W/W2B', function: 'Gestion des accès, les liasons et déliasons des comptes', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'O', hosting: 'LOCAL' },
  { id: '23', name: 'Prélèvements AFB160', function: 'Chargement des fichiers de prélèvements', editeur: 'Dbs', type: 'Web', version: '', portalUnique: 'N', hosting: 'LOCAL' },
  { id: '24', name: 'CIP', function: 'Centrale des incidents de paiement', editeur: '', type: 'Web', version: '', portalUnique: 'N', hosting: 'EXTERIEUR' },
  { id: '25', name: 'ETC REPORTING BIC (Creditinfo VoLo)', function: 'Bureau d\'information sur le crédit', editeur: '', type: 'Web', version: '', portalUnique: 'N', hosting: 'EXTERIEUR' },
  { id: '26', name: 'ApproBank Moov+B28:H28', function: 'Approvisionner les portes monnaies éléctronique en UVE', editeur: '', type: 'Web', version: '', portalUnique: 'N', hosting: 'EXTERIEUR' }
];

export const getHostingColor = (hosting: string) => {
  switch (hosting) {
    case 'DBS': return '#3b82f6'; // Blue
    case 'LOCAL': return '#10b981'; // Green
    case 'EXTERIEUR': return '#f59e0b'; // Orange
    default: return '#6b7280'; // Gray
  }
};

export const getPortalStatus = (status: string) => {
  switch (status) {
    case 'O': return 'Oui';
    case 'N': return 'Non';
    case 'N/A': return 'N/A';
    default: return status;
  }
};

export const getTypeColor = (type: string) => {
  switch (type) {
    case 'Web': return '#3b82f6'; // Blue
    case 'Macro': return '#8b5cf6'; // Purple
    case 'Lourde': return '#ef4444'; // Red
    default: return '#6b7280'; // Gray
  }
};

export const getTypeVariant = (type: string) => {
  switch (type) {
    case 'Web': return 'default';
    case 'Macro': return 'secondary';
    case 'Lourde': return 'destructive';
    default: return 'outline';
  }
};