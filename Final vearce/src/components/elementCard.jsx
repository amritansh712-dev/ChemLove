import React from 'react';

const ElementCard = ({ element }) => {
    const handleDragStart = (e) => {
        e.dataTransfer.effectAllowed = 'copy';
        e.dataTransfer.setData('application/json', JSON.stringify(element));

        // Add visual feedback to the element left behind
        setTimeout(() => {
            e.target.classList.add('opacity-40', 'scale-95');
        }, 0);
    };

    const handleDragEnd = (e) => {
        e.target.classList.remove('opacity-40', 'scale-95');
    };

    const colorClasses = {
        metal: 'from-blue-500/20 to-blue-600/10 border-blue-500/40 text-blue-700 dark:text-blue-400',
        nonmetal: 'from-green-500/20 to-green-600/10 border-green-500/40 text-green-700 dark:text-green-400',
        compound: 'from-purple-500/20 to-purple-600/10 border-purple-500/40 text-purple-700 dark:text-purple-400',
        acid: 'from-red-500/20 to-red-600/10 border-red-500/40 text-red-700 dark:text-red-400',
        base: 'from-orange-500/20 to-orange-600/10 border-orange-500/40 text-orange-700 dark:text-orange-400'
    };

    const colorClass = colorClasses[element.type] || colorClasses.compound;

    return (
        <div
            draggable="true"
            onDragStart={handleDragStart}
            onDragEnd={handleDragEnd}
            className={`cursor-grab active:cursor-grabbing p-4 rounded-xl border-2 bg-gradient-to-br ${colorClass} transition-all duration-200 hover:shadow-md hover:-translate-y-0.5`}
        >
            <div className="text-center pointer-events-none">
                <div className="text-3xl font-bold mb-1 tracking-tight">{element.symbol}</div>
                <div className="text-xs font-medium opacity-90">{element.name}</div>
                <div className="text-[10px] mt-1 opacity-70">{element.formula}</div>
            </div>
        </div>
    );
};

export default ElementCard;