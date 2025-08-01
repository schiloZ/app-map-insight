import { useCallback, useState } from 'react';
import {
  ReactFlow,
  ReactFlowProvider,
  Node,
  Edge,
  addEdge,
  Connection,
  useNodesState,
  useEdgesState,
  Controls,
  Background,
  MiniMap,
  Panel,
} from '@xyflow/react';
import '@xyflow/react/dist/style.css';
import html2canvas from 'html2canvas';
import jsPDF from 'jspdf';

import ApplicationNode from './ApplicationNode';
import { applications, Application } from '@/data/applications';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Button } from '@/components/ui/button';
import { Download } from 'lucide-react';

const nodeTypes = {
  application: ApplicationNode,
};

const createInitialNodes = (): Node[] => {
  const hostingGroups = {
    DBS: applications.filter(app => app.hosting === 'DBS'),
    LOCAL: applications.filter(app => app.hosting === 'LOCAL'),
    EXTERIEUR: applications.filter(app => app.hosting === 'EXTERIEUR'),
  };

  const nodes: Node[] = [];
  let yOffset = 50; // Commencer avec une marge verticale

  console.log('=== DEBUT CREATION NODES - MODE PAYSAGE HORIZONTAL ===');
  console.log('Total applications:', applications.length);
  console.log('Groupes:', Object.keys(hostingGroups).map(k => `${k}: ${hostingGroups[k].length}`));

  Object.entries(hostingGroups).forEach(([hosting, apps]) => {
    console.log(`\n--- GROUPE ${hosting} ---`);
    
    // Calcul de la largeur du groupe selon le nombre d'applications
    const cardWidth = 340;
    const horizontalSpacing = 360; // Espacement horizontal entre les cartes
    
    let groupWidth, groupHeight;
    if (hosting === 'LOCAL') {
      // Disposition spéciale pour LOCAL : 2 lignes de 6 applications
      groupWidth = 6 * horizontalSpacing + 40; // Largeur pour 6 applications
      groupHeight = 520; // Hauteur pour 2 lignes + espacement
    } else {
      // Disposition normale pour autres groupes
      groupWidth = Math.max(apps.length * horizontalSpacing + 40, 800);
      groupHeight = 300;
    }
    
    console.log('Paramètres groupe:', {
      hosting,
      groupWidth,
      groupHeight,
      horizontalSpacing,
      appsCount: apps.length,
      yOffset
    });
    
    // Create group header
    nodes.push({
      id: `group-${hosting}`,
      type: 'group',
      position: { x: 50, y: yOffset },
      style: {
        width: groupWidth,
        height: groupHeight,
        backgroundColor: hosting === 'DBS' ? 'rgba(59, 130, 246, 0.1)' : 
                        hosting === 'LOCAL' ? 'rgba(16, 185, 129, 0.1)' : 
                        'rgba(245, 158, 11, 0.1)',
        border: hosting === 'DBS' ? '2px solid rgba(59, 130, 246, 0.3)' : 
                hosting === 'LOCAL' ? '2px solid rgba(16, 185, 129, 0.3)' : 
                '2px solid rgba(245, 158, 11, 0.3)',
        borderRadius: '12px',
        fontSize: '20px',
        fontWeight: 'bold',
        color: hosting === 'DBS' ? '#1e40af' : 
               hosting === 'LOCAL' ? '#059669' : '#d97706',
        display: 'flex',
        alignItems: 'flex-start',
        justifyContent: 'center',
        paddingTop: '20px',
        textAlign: 'center',
      },
      data: { label: hosting },
      selectable: false,
      draggable: false,
    });

    // Create application nodes horizontalement
    const startX = 70; // Position de départ horizontale
    const startY = yOffset + 80; // Position verticale (sous le titre du groupe)
    
    apps.forEach((app, index) => {
      let cardX, cardY;
      
      if (hosting === 'LOCAL') {
        // Disposition spéciale pour LOCAL : 2 lignes de 6 applications
        const appsPerRow = 6;
        const row = Math.floor(index / appsPerRow); // 0 pour première ligne, 1 pour deuxième
        const col = index % appsPerRow; // Position dans la ligne (0-5)
        
        cardX = startX + col * horizontalSpacing;
        cardY = startY + row * 220; // 220px d'espacement vertical entre les lignes
      } else {
        // Disposition normale pour DBS et EXTERIEUR : une seule ligne
        cardX = startX + index * horizontalSpacing;
        cardY = startY;
      }
      
      console.log(`App ${index + 1} - ${app.name} [${hosting}]:`, {
        cardX,
        cardY,
        index,
        row: hosting === 'LOCAL' ? Math.floor(index / 6) : 0,
        col: hosting === 'LOCAL' ? index % 6 : index,
        horizontalSpacing
      });
      
      nodes.push({
        id: app.id,
        type: 'application',
        position: { 
          x: cardX, // Position horizontale
          y: cardY // Position verticale
        },
        data: app as unknown as Record<string, unknown>,
        draggable: true,
        selectable: true,
      });
    });
    
    yOffset += groupHeight + 60; // Espacement vertical entre les groupes ajusté
    console.log('Nouveau yOffset:', yOffset);
  });

  console.log('=== FIN CREATION NODES ===');
  console.log('Total nodes créés:', nodes.length);
  return nodes;
};

const createInitialEdges = (): Edge[] => {
  // Pas de liaisons prédéfinies - les utilisateurs peuvent les créer manuellement
  return [];
};

const FlowComponent = () => {
  const [nodes, setNodes, onNodesChange] = useNodesState(createInitialNodes());
  const [edges, setEdges, onEdgesChange] = useEdgesState(createInitialEdges());

  const onConnect = useCallback(
    (params: Connection) => setEdges((eds) => addEdge(params, eds)),
    [setEdges]
  );

  const [selectedNode, setSelectedNode] = useState<Application | null>(null);

  const onNodeClick = useCallback((event: React.MouseEvent, node: Node) => {
    if (node.type === 'application') {
      setSelectedNode(node.data as unknown as Application);
    }
  }, []);

  const downloadPDF = useCallback(() => {
    const reactFlowElement = document.querySelector('.react-flow__viewport') as HTMLElement;
    if (!reactFlowElement) return;

    // Amélioration de la capture pour inclure les liaisons
    // Capture l'élément ReactFlow complet incluant les liaisons
    const flowElement = document.querySelector('.react-flow') as HTMLElement;
    if (!flowElement) return;

    html2canvas(flowElement, {
      backgroundColor: '#ffffff',
      scale: 2,
      useCORS: true,
      allowTaint: true,
      foreignObjectRendering: true,
      logging: false,
      width: flowElement.scrollWidth,
      height: flowElement.scrollHeight,
    }).then((canvas) => {
      const imgData = canvas.toDataURL('image/png', 1.0);
      const pdf = new jsPDF({
        orientation: 'landscape',
        unit: 'mm',
        format: 'a3', // Format plus large pour mieux voir
      });
      
      const imgWidth = 420; // A3 landscape width in mm
      const pageHeight = 297; // A3 landscape height in mm
      const imgHeight = (canvas.height * imgWidth) / canvas.width;

      pdf.addImage(imgData, 'PNG', 0, 0, imgWidth, imgHeight);
      pdf.save('cartographie-applicative.pdf');
    }).catch((error) => {
      console.error('Erreur lors de l\'export PDF:', error);
      // Fallback: ouvrir dans un nouvel onglet pour capture manuelle
      window.open(window.location.href, '_blank');
    });
  }, []);

  const captureScreen = useCallback(() => {
    // Alternative: capture d'écran manuelle
    if (navigator.share) {
      navigator.share({
        title: 'Cartographie Applicative',
        text: 'Faire une capture d\'écran de cette page',
        url: window.location.href,
      });
    } else {
      // Ouvrir dans un nouvel onglet pour capture manuelle
      window.open(window.location.href, '_blank');
    }
  }, []);

  return (
    <div className="w-full h-screen bg-background overflow-hidden">
      <ReactFlow
        nodes={nodes}
        edges={edges}
        onNodesChange={onNodesChange}
        onEdgesChange={onEdgesChange}
        onConnect={onConnect}
        onNodeClick={onNodeClick}
        nodeTypes={nodeTypes}
        fitView
        fitViewOptions={{
          padding: 0.05,
          includeHiddenNodes: false,
          minZoom: 0.25,
          maxZoom: 0.9
        }}
        defaultViewport={{ x: 0, y: 0, zoom: 0.5 }}
        className="bg-background"
      >
        <Background color="#333" gap={20} />
        <Controls className="bg-card border-border" />
        <MiniMap 
          className="bg-card border-border" 
          nodeColor={(node) => {
            if (node.type === 'group') return '#4a5568';
            const app = node.data as unknown as Application;
            return app?.hosting === 'DBS' ? '#3b82f6' : 
                   app?.hosting === 'LOCAL' ? '#10b981' : '#f59e0b';
          }}
        />
        
        <Panel position="top-left" className="m-4">
          <Card className="p-4 max-w-md bg-card/95 backdrop-blur-sm">
            <div className="flex items-center justify-between mb-2">
              <h1 className="text-xl font-bold text-foreground">
                Cartographie Applicative Bancaire
              </h1>
              <Button
                onClick={downloadPDF}
                size="sm"
                variant="outline"
                className="ml-2"
              >
                <Download className="h-4 w-4 mr-2" />
                PDF
              </Button>
            </div>
            <p className="text-sm text-muted-foreground mb-3">
              26 applications réparties selon leur hébergement
            </p>
            <div className="flex flex-wrap gap-2">
              <Badge variant="dbs">DBS</Badge>
              <Badge variant="local">LOCAL</Badge>
              <Badge variant="external">EXTÉRIEUR</Badge>
            </div>
          </Card>
        </Panel>

        {selectedNode && (
          <Panel position="top-right" className="m-4">
            <Card className="p-4 max-w-sm bg-card/95 backdrop-blur-sm">
              <h3 className="font-semibold text-foreground mb-2">
                {selectedNode.name}
              </h3>
              <p className="text-sm text-muted-foreground mb-3">
                {selectedNode.function}
              </p>
              <div className="space-y-3">
                <div className="space-y-2">
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">Éditeur:</span>
                    <span className="text-xs">{selectedNode.editeur}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">Version:</span>
                    <span className="text-xs">{selectedNode.version}</span>
                  </div>
                  <div className="flex items-center justify-between">
                    <span className="text-xs font-medium text-muted-foreground">Type:</span>
                    <Badge variant={selectedNode.type === 'Web' ? 'default' : 
                                   selectedNode.type === 'Macro' ? 'secondary' : 'destructive'}
                           className="text-xs">
                      {selectedNode.type}
                    </Badge>
                  </div>
                </div>
                <div className="space-y-2">
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">Hébergement:</span>
                    <Badge variant={selectedNode.hosting === 'DBS' ? 'dbs' : 
                                   selectedNode.hosting === 'LOCAL' ? 'local' : 'external'}>
                      {selectedNode.hosting}
                    </Badge>
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-xs font-medium">Portail Unique:</span>
                    <Badge variant={selectedNode.portalUnique === 'O' ? 'success' : 'secondary'}>
                      {selectedNode.portalUnique === 'O' ? 'Oui' : 
                       selectedNode.portalUnique === 'N' ? 'Non' : 'N/A'}
                    </Badge>
                  </div>
                </div>
              </div>
            </Card>
          </Panel>
        )}
      </ReactFlow>
    </div>
  );
};

const ApplicationMappingFlow = () => {
  return (
    <ReactFlowProvider>
      <FlowComponent />
    </ReactFlowProvider>
  );
};

export default ApplicationMappingFlow;