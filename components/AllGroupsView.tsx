import React from 'react';

interface AllGroupsViewProps {
    groups: string[][];
    onBackToDisplay: () => void;
}

const AllGroupsView: React.FC<AllGroupsViewProps> = ({ groups, onBackToDisplay }) => {
    return (
        <div className="w-full flex flex-col items-center">
            <h2 className="text-4xl font-bold text-gray-700 mb-6">All Groups</h2>
            <div className="w-full max-w-5xl grid grid-cols-1 sm:grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-6 mb-8">
                {groups.map((group, groupIndex) => (
                    <div key={groupIndex} className="bg-gray-50 p-4 rounded-lg border border-gray-200 shadow-md">
                        <h3 className="text-xl font-bold text-gray-800 mb-3 border-b pb-2">Group {groupIndex + 1}</h3>
                        <ul className="space-y-1">
                            {group.map((name, nameIndex) => (
                                <li key={nameIndex} className="text-gray-700">{name}</li>
                            ))}
                        </ul>
                    </div>
                ))}
            </div>
            <button onClick={onBackToDisplay} className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-2 px-6 rounded-lg text-lg transition-transform hover:scale-105">
                Back to Group View
            </button>
        </div>
    );
};

export default AllGroupsView;