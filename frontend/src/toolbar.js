// toolbar.js

import { DraggableNode } from './draggableNode';

export const PipelineToolbar = () => {

    return (
        <div className="absolute top-4 left-4 z-10 p-2 bg-white/90 backdrop-blur-md border border-slate-200 rounded-2xl shadow-xl">
            <div className="flex flex-wrap gap-2">
                <DraggableNode type='customInput' label='Input' />
                <DraggableNode type='llm' label='LLM' />
                <DraggableNode type='customOutput' label='Output' />
                <DraggableNode type='text' label='Text' />
            </div>
            {/* Divider for demo nodes */}
            <div className="w-full h-px bg-slate-100 my-2"></div>
            <div className="flex flex-wrap gap-2">
                <DraggableNode type='transform' label='Transform' />
                <DraggableNode type='filter' label='Filter' />
                <DraggableNode type='join' label='Join' />
                <DraggableNode type='note' label='Note' />
                <DraggableNode type='database' label='DB' />
            </div>
        </div>
    );
};
