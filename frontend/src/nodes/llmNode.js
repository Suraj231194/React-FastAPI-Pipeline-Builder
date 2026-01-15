// llmNode.js

import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const LLMNode = ({ id, data }) => {
  const handles = [
    { type: 'target', position: Position.Left, id: 'system', style: { top: '33%' } },
    { type: 'target', position: Position.Left, id: 'prompt', style: { top: '66%' } },
    { type: 'source', position: Position.Right, id: 'response' }
  ];

  return (
    <BaseNode id={id} data={data} title="LLM" handles={handles}>
      <div className="block text-xs font-medium text-slate-500 mb-1">
        <span>This is a LLM.</span>
      </div>
      <div className="block text-xs font-medium text-slate-500 mb-1">
        <span>System</span>
      </div>
      <div className="block text-xs font-medium text-slate-500 mb-1">
        <span>Prompt</span>
      </div>
    </BaseNode>
  );
}
