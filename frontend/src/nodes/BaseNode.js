// BaseNode.js
import { Handle, Position } from "reactflow";

// Define a map of styles for different node types
const nodeStyles = {
    customInput: {
        border: 'border-indigo-200',
        selectedBorder: 'border-indigo-500',
        header: 'bg-indigo-50 text-indigo-900',
        handle: 'bg-indigo-500',
        hoverHandle: 'hover:bg-indigo-600',
    },
    customOutput: {
        border: 'border-emerald-200',
        selectedBorder: 'border-emerald-500',
        header: 'bg-emerald-50 text-emerald-900',
        handle: 'bg-emerald-500',
        hoverHandle: 'hover:bg-emerald-600',
    },
    llm: {
        border: 'border-purple-200',
        selectedBorder: 'border-purple-500',
        header: 'bg-purple-50 text-purple-900',
        handle: 'bg-purple-500',
        hoverHandle: 'hover:bg-purple-600',
    },
    text: {
        border: 'border-rose-200',
        selectedBorder: 'border-rose-500',
        header: 'bg-rose-50 text-rose-900',
        handle: 'bg-rose-500',
        hoverHandle: 'hover:bg-rose-600',
    },
    transform: {
        border: 'border-amber-200',
        selectedBorder: 'border-amber-500',
        header: 'bg-amber-50 text-amber-900',
        handle: 'bg-amber-500',
        hoverHandle: 'hover:bg-amber-600',
    },
    default: {
        border: 'border-slate-200',
        selectedBorder: 'border-slate-500',
        header: 'bg-slate-50 text-slate-800',
        handle: 'bg-slate-500',
        hoverHandle: 'hover:bg-slate-600',
    },
};

export const BaseNode = ({ id, data, title, children, handles = [], style = {}, type = "default" }) => {
    // Determine styles based on type (fallback to default if type not found)
    // We check if the passed 'type' exists in our map, if not try to guess from ID, else default

    let nodeType = type;
    if (!nodeStyles[nodeType]) {
        // Try to infer from ID if type is generic or unknown
        if (id.includes('input')) nodeType = 'customInput';
        else if (id.includes('output')) nodeType = 'customOutput';
        else if (id.includes('llm')) nodeType = 'llm';
        else if (id.includes('text')) nodeType = 'text';
        else nodeType = 'default';
    }

    const theme = nodeStyles[nodeType] || nodeStyles.default;

    return (
        <div
            className={`relative w-64 bg-white border-2 rounded-xl shadow-sm transition-all duration-200 hover:shadow-lg ${data.selected ? `${theme.selectedBorder} ring-2 ring-indigo-100` : theme.border
                }`}
            style={style}
        >
            <div className={`flex items-center justify-between p-3 border-b ${theme.header} rounded-t-[10px] border-inherit`}>
                <span className="font-semibold text-sm">{title}</span>
                {/* Optional: Add icon based on type here */}
            </div>

            <div className="flex flex-col gap-3 p-4">
                {children}
            </div>

            {/* Render Handles */}
            {handles.map((handle, index) => (
                <Handle
                    key={`${id}-${handle.id}-${index}`}
                    type={handle.type}
                    position={handle.position}
                    id={handle.id}
                    className={`!w-3 !h-3 !border-2 !border-white transition-all ${theme.handle} ${theme.hoverHandle} hover:!w-4 hover:!h-4`}
                    style={handle.style}
                />
            ))}
        </div>
    );
};
