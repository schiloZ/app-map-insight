import { memo } from 'react';
import { Handle, Position } from '@xyflow/react';
import { Card } from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Application, getPortalStatus, getTypeVariant } from '@/data/applications';

interface ApplicationNodeProps {
  data: Application;
}

const ApplicationNode = memo(({ data }: ApplicationNodeProps) => {
  const getHostingVariant = (hosting: string) => {
    switch (hosting) {
      case 'DBS': return 'dbs';
      case 'LOCAL': return 'local';
      case 'EXTERIEUR': return 'external';
      default: return 'default';
    }
  };

  const getPortalVariant = (portal: string) => {
    switch (portal) {
      case 'O': return 'success';
      case 'N': return 'secondary';
      case 'N/A': return 'outline';
      default: return 'outline';
    }
  };

  return (
    <Card className="w-[340px] p-4 bg-gradient-to-br from-card to-card/80 border-border/50 hover:border-primary/50 transition-all duration-200">
      <Handle
        type="target"
        position={Position.Left}
        className="w-3 h-3 bg-primary border-2 border-background"
      />
      <Handle
        type="source"
        position={Position.Right}
        className="w-3 h-3 bg-primary border-2 border-background"
      />
      
      <div className="space-y-3">
        <div className="flex flex-col gap-2">
          <h3 className="font-semibold text-sm text-foreground leading-tight">
            {data.name}
          </h3>
          <p className="text-xs text-muted-foreground leading-relaxed">
            {data.function}
          </p>
        </div>
        
        <div className="space-y-2">
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Éditeur:</span>
            <span className="font-medium truncate ml-2 max-w-[160px]">{data.editeur}</span>
          </div>
          <div className="flex items-center justify-between text-xs">
            <span className="text-muted-foreground">Version:</span>
            <span className="font-medium">{data.version}</span>
          </div>
        </div>
        
        <div className="flex flex-wrap gap-2">
          <Badge 
            variant={getHostingVariant(data.hosting) as any}
            className="text-xs font-medium"
          >
            {data.hosting}
          </Badge>
          <Badge 
            variant={getTypeVariant(data.type) as any}
            className="text-xs"
          >
            {data.type}
          </Badge>
          <Badge 
            variant={getPortalVariant(data.portalUnique) as any}
            className="text-xs"
          >
            Portail: {getPortalStatus(data.portalUnique)}
          </Badge>
        </div>
      </div>
    </Card>
  );
});

ApplicationNode.displayName = 'ApplicationNode';

export default ApplicationNode;