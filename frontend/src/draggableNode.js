// draggableNode.js

export const DraggableNode = ({ type, label }) => {
  const onDragStart = (event, nodeType) => {
    const appData = { nodeType }
    event.target.style.cursor = 'grabbing';
    event.dataTransfer.setData('application/reactflow', JSON.stringify(appData));
    event.dataTransfer.effectAllowed = 'move';
  };

  return (
    <div
      className={`cursor-grab min-w-[80px] h-[60px] flex items-center justify-center flex-col rounded-lg bg-white border-2 border-slate-200 text-slate-700 hover:border-indigo-500 hover:shadow-md transition-all shadow-sm ${type}`}
      onDragStart={(event) => onDragStart(event, type)}
      onDragEnd={(event) => (event.target.style.cursor = 'grab')}
      draggable
    >
      <span className="text-sm font-medium">{label}</span>
    </div>
  );
};
