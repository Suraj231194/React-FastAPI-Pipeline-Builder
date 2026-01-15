import { useState } from 'react';
import { Position } from 'reactflow';
import { BaseNode } from './BaseNode';

// 1. Transform Node
export const TransformNode = ({ id, data }) => {
    const [script, setScript] = useState(data.script || 'return input;');

    const handles = [
        { type: 'target', position: Position.Left, id: 'input' },
        { type: 'source', position: Position.Right, id: 'output' }
    ];

    return (
        <BaseNode id={id} data={data} title="Transform" handles={handles}>
            <div className="block text-xs font-medium text-slate-500 mb-1">
                <label>Script:</label>
                <textarea
                    className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white font-mono text-xs"
                    value={script}
                    onChange={(e) => setScript(e.target.value)}
                    style={{ height: '60px' }}
                />
            </div>
        </BaseNode>
    );
};

// 2. Filter Node
export const FilterNode = ({ id, data }) => {
    const [condition, setCondition] = useState(data.condition || 'input > 0');

    const handles = [
        { type: 'target', position: Position.Left, id: 'input' },
        { type: 'source', position: Position.Right, id: 'passed' },
        { type: 'source', position: Position.Right, id: 'failed', style: { top: '80%' } }
    ];

    return (
        <BaseNode id={id} data={data} title="Filter" handles={handles}>
            <div className="block text-xs font-medium text-slate-500 mb-1">
                <label>Condition:</label>
                <input
                    className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white font-mono"
                    type="text"
                    value={condition}
                    onChange={(e) => setCondition(e.target.value)}
                />
            </div>
        </BaseNode>
    );
};

// 3. Join Node
export const JoinNode = ({ id, data }) => {
    const handles = [
        { type: 'target', position: Position.Left, id: 'inputA', style: { top: '30%' } },
        { type: 'target', position: Position.Left, id: 'inputB', style: { top: '70%' } },
        { type: 'source', position: Position.Right, id: 'output' }
    ];

    return (
        <BaseNode id={id} data={data} title="Join" handles={handles}>
            <div className="block text-xs font-medium text-slate-500 mb-1">
                <span>Combines Input A and Input B</span>
            </div>
        </BaseNode>
    );
};

// 4. Note Node
export const NoteNode = ({ id, data }) => {
    const [note, setNote] = useState(data.note || 'This is a note');

    return (
        <BaseNode id={id} data={data} title="Note" style={{ backgroundColor: '#fffbeb' }}>
            <div className="block text-xs font-medium text-slate-500 mb-1">
                <textarea
                    className="block w-full px-2 py-1 text-sm text-slate-700 bg-transparent border-none focus:ring-0 resize-none h-20"
                    value={note}
                    onChange={(e) => setNote(e.target.value)}
                />
            </div>
        </BaseNode>
    );
};

// 5. Database Node
export const DatabaseNode = ({ id, data }) => {
    const [dbName, setDbName] = useState(data.dbName || 'Postgres_Main');

    const handles = [
        { type: 'source', position: Position.Right, id: 'data' }
    ];

    return (
        <BaseNode id={id} data={data} title="Database" handles={handles}>
            <div className="block text-xs font-medium text-slate-500 mb-1">
                <label>DB Connection:</label>
                <select className="block w-full px-2 py-1 text-sm text-slate-700 border border-slate-200 rounded focus:outline-none focus:border-indigo-500 focus:ring-1 focus:ring-indigo-500 bg-white" value={dbName} onChange={(e) => setDbName(e.target.value)}>
                    <option value="Postgres_Main">Postgres Main</option>
                    <option value="Redis_Cache">Redis Cache</option>
                    <option value="Mongo_Logs">Mongo Logs</option>
                </select>
            </div>
        </BaseNode>
    );
};
