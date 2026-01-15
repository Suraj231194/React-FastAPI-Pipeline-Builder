// textNode.js

import { useState, useEffect, useRef } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const TextNode = ({ id, data }) => {
  const [currText, setCurrText] = useState(data?.text || '{{input}}');
  const [handles, setHandles] = useState([]);
  const textareaRef = useRef(null);

  // 1. Auto-resize logic
  useEffect(() => {
    if (textareaRef.current) {
      textareaRef.current.style.height = 'auto';
      textareaRef.current.style.height = `${textareaRef.current.scrollHeight}px`;
    }
  }, [currText]);

  // 2. Variable detection and Dynamic Handles logic
  useEffect(() => {
    // Regex to find {{variableName}}
    const regex = /{{([a-zA-Z_$][a-zA-Z0-9_$]*)}}/g;
    const matches = [...currText.matchAll(regex)];
    // Extract unique variable names
    const variables = [...new Set(matches.map(m => m[1]))];

    // Create handles based on found variables
    const newHandles = variables.map(variable => ({
      type: 'target',
      position: Position.Left,
      id: variable,
      style: { top: 'auto' } // Let CSS/ReactFlow handle positioning or calculate if needed
    }));

    // Always add the output handle
    newHandles.push({ type: 'source', position: Position.Right, id: 'output' });

    setHandles(newHandles);
  }, [currText]);

  const handleTextChange = (e) => {
    setCurrText(e.target.value);
  };

  return (
    <BaseNode
      id={id}
      data={data}
      title="Text"
      handles={handles}
      style={{ minHeight: '100px', height: 'auto' }} // Allow dynamic height
    >
      <div className="block text-xs font-medium text-slate-500 mb-1">
        Text:
        <textarea
          ref={textareaRef}
          className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white resize-none overflow-hidden min-h-[40px]"
          value={currText}
          onChange={handleTextChange}
        />
      </div>
    </BaseNode>
  );
}
