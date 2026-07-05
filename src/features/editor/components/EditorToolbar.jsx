import { Panel } from '@/shared/components/Panel';
import { cn } from '@/shared/utils/cn';
import { WORKSPACE_MODE, LAYER_VIEW } from '@/features/network-map/workspace.constants';

const TOOLS = [
  { mode: WORKSPACE_MODE.SELECT, label: 'Select' },
  { mode: WORKSPACE_MODE.ADD_JUNCTION, label: 'Junction' },
  { mode: WORKSPACE_MODE.ADD_VALVE, label: 'Valve' },
  { mode: WORKSPACE_MODE.ADD_RESERVOIR, label: 'Reservoir' },
  { mode: WORKSPACE_MODE.ADD_TANK, label: 'Tank' },
  { mode: WORKSPACE_MODE.CONNECT_PIPE, label: 'Connect' },
  { mode: WORKSPACE_MODE.SPLIT_PIPE, label: 'Split' },
];

const MODE_HINT = {
  [WORKSPACE_MODE.ADD_JUNCTION]: 'Click the map to place a junction (or click a pipe to split it).',
  [WORKSPACE_MODE.ADD_VALVE]: 'Click the map to place a valve.',
  [WORKSPACE_MODE.ADD_RESERVOIR]: 'Click the map to place a reservoir.',
  [WORKSPACE_MODE.ADD_TANK]: 'Click the map to place a tank.',
  [WORKSPACE_MODE.CONNECT_PIPE]: 'Click a start node, then an end node, to draw a pipe.',
  [WORKSPACE_MODE.SPLIT_PIPE]: 'Click a pipe to insert a junction and split it.',
};

const banner = 'rounded-md bg-accent-soft px-3 py-2 text-xs text-accent-hover';

export function EditorToolbar({
  mode,
  setMode,
  canEdit,
  layerView,
  setLayerView,
  hasActiveEdit,
  connectStartId,
}) {
  return (
    <Panel title="Tools">
      <div className="flex flex-col gap-2">
        {!hasActiveEdit && (
          <div className={banner}>
            Create or select an active edit above to enable editing. All changes go into that edit —
            the published network is untouched until an Admin publishes it.
          </div>
        )}

        <div className="flex flex-wrap gap-1">
          {TOOLS.map((tool) => {
            const active = mode === tool.mode;
            const disabled = !canEdit && tool.mode !== WORKSPACE_MODE.SELECT;
            return (
              <button
                key={tool.mode}
                disabled={disabled}
                onClick={() => setMode(tool.mode)}
                title={tool.label}
                className={cn(
                  'flex items-center gap-1 rounded-md border px-3 py-2 text-xs font-semibold',
                  active
                    ? 'border-accent bg-accent text-white'
                    : 'border-line-strong bg-white text-slate-700 hover:bg-surface-sunken',
                  disabled && 'cursor-not-allowed opacity-40 hover:bg-white',
                )}
              >
                {tool.label}
              </button>
            );
          })}
        </div>

        {canEdit && (
          <div className={banner}>
            {MODE_HINT[mode] ??
              'Select an element to edit its properties, or pick a tool to add / connect / split.'}
            {mode === WORKSPACE_MODE.CONNECT_PIPE && connectStartId && ' (start node selected)'}
          </div>
        )}

        <div className="flex items-center justify-between">
          <span className="text-xs font-semibold text-slate-500">Layer</span>
          <div className="inline-flex overflow-hidden rounded-md border border-line-strong">
            {[
              { view: LAYER_VIEW.PUBLISHED, label: 'Published', disabled: false },
              { view: LAYER_VIEW.PROPOSED, label: 'Proposed', disabled: !hasActiveEdit },
            ].map((opt) => (
              <button
                key={opt.view}
                disabled={opt.disabled}
                onClick={() => setLayerView(opt.view)}
                className={cn(
                  'px-3 py-1 text-xs font-semibold',
                  layerView === opt.view
                    ? 'bg-accent-soft text-accent-hover'
                    : 'bg-white text-slate-500 hover:bg-surface-sunken',
                  opt.disabled && 'cursor-not-allowed opacity-40',
                )}
              >
                {opt.label}
              </button>
            ))}
          </div>
        </div>
      </div>
    </Panel>
  );
}
