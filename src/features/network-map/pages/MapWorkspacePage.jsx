import { ROLE } from '@/shared/constants/roles';
import { Panel } from '@/shared/components/Panel';
import { useCurrentUser } from '@/shared/hooks/useCurrentUser';

import { NetworkMap } from '@/features/network-map/components/NetworkMap';
import { useWorkspace } from '@/features/network-map/hooks/useWorkspace';
import { ActiveEditControl } from '@/features/editor/components/ActiveEditControl';
import { EditorToolbar } from '@/features/editor/components/EditorToolbar';
import { PropertiesPanel } from '@/features/editor/components/PropertiesPanel';
import { ActivityDock } from '@/features/audit/components/ActivityDock';

export function MapWorkspacePage() {
  const user = useCurrentUser();
  const ws = useWorkspace();
  const isEditor = user?.role === ROLE.EDITOR;

  return (
    <div className="grid h-full grid-rows-[1fr_auto]">
      <div className="grid min-h-0 grid-cols-1 lg:grid-cols-[1fr_360px]">
        <div className="relative min-w-0">
          <NetworkMap
            network={ws.network}
            selectedElementId={ws.selectedElementId}
            connectStartId={ws.connectStartId}
            diffByElement={ws.diffByElement}
            showProposed={ws.showProposed}
            onMapClick={ws.handleMapClick}
            onNodeClick={ws.handleNodeClick}
            onPipeClick={ws.handlePipeClick}
          />
        </div>

        <aside className="flex flex-col gap-4 overflow-y-auto border-l border-line bg-surface-muted p-4">
          {isEditor ? (
            <>
              <ActiveEditControl
                activeEdit={ws.activeEdit}
                activeEditId={ws.activeEditId}
                onSelect={ws.setActiveEdit}
              />
              <EditorToolbar
                mode={ws.mode}
                setMode={ws.setMode}
                canEdit={ws.canEdit}
                layerView={ws.layerView}
                setLayerView={ws.setLayerView}
                hasActiveEdit={Boolean(ws.activeEdit)}
                connectStartId={ws.connectStartId}
              />
            </>
          ) : (
            <Panel title="Viewing published network">
              <p className="text-xs text-slate-500">
                You are viewing the current published (default) network. Only Editors modify the
                network; changes are proposed as edits and published after Admin approval.
              </p>
            </Panel>
          )}

          <PropertiesPanel
            element={ws.selectedElement}
            editId={ws.activeEditId}
            canEdit={ws.canEdit}
            onDeleted={() => ws.selectElement(null)}
          />
        </aside>
      </div>

      <ActivityDock edit={ws.activeEdit} />
    </div>
  );
}
