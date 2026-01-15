// inputNode.js

import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

export const InputNode = ({ id, data }) => {
  const [currName, setCurrName] = useState(data?.inputName || id.replace('customInput-', 'input_'));
  const [inputType, setInputType] = useState(data.inputType || 'Text');

  const handleNameChange = (e) => {
    setCurrName(e.target.value);
    // data.inputName = e.target.value; // Ideally update via store, but keeping local for now as per minimal changes
  };

  const handleTypeChange = (e) => {
    setInputType(e.target.value);
    // data.inputType = e.target.value;
  };

  const handles = [
    { type: 'source', position: Position.Right, id: 'value' }
  ];

  return (
    <BaseNode id={id} data={data} title="Input" handles={handles}>
      <div className="block text-xs font-medium text-slate-500 mb-1">
        Name:
        <input
          className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white"
          type="text"
          value={currName}
          onChange={handleNameChange}
        />
      </div>
      <div className="block text-xs font-medium text-slate-500 mb-1">
        Type:
        <select className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white" value={inputType} onChange={handleTypeChange}>
          <option value="Text">Text</option>
          <option value="File">File</option>
        </select>
      </div>
    </BaseNode>
  );
}
