import React, { useState } from 'react';

interface GroupGeneratorSettingsProps {
    onGenerate: (names: string[], numGroups: number | null, peoplePerGroup: number | null) => void;
}

type GroupingMode = 'numGroups' | 'peoplePerGroup';

const GroupGeneratorSettings: React.FC<GroupGeneratorSettingsProps> = ({ onGenerate }) => {
    const [names, setNames] = useState('Jacob\nNoah\nBenjamin\nWilliam\nJames\nLogan\nMichael\nElijah\nOliver\nLucas\nMason\nEthan');
    const [groupingMode, setGroupingMode] = useState<GroupingMode>('numGroups');
    const [numGroups, setNumGroups] = useState(4);
    const [peoplePerGroup, setPeoplePerGroup] = useState(3);
    const [error, setError] = useState('');

    const nameList = names.split('\n').map(n => n.trim()).filter(n => n);

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        setError('');
        if (nameList.length === 0) {
            setError('Please enter at least one name.');
            return;
        }

        if (groupingMode === 'numGroups') {
            if (numGroups < 1 || !Number.isInteger(numGroups)) {
                setError('Number of groups must be a whole number greater than 0.');
                return;
            }
             if (numGroups > nameList.length) {
                setError('Number of groups cannot be greater than the number of names.');
                return;
            }
            onGenerate(nameList, numGroups, null);
        } else {
            if (peoplePerGroup < 1 || !Number.isInteger(peoplePerGroup)) {
                setError('People per group must be a whole number greater than 0.');
                return;
            }
            if (peoplePerGroup > nameList.length) {
                setError('People per group cannot be greater than the number of names.');
                return;
            }
            onGenerate(nameList, null, peoplePerGroup);
        }
    };

    return (
        <div className="w-full max-w-4xl mx-auto flex flex-col items-center">
            <h2 className="text-4xl font-bold text-gray-700 mb-4">Group Generator</h2>
            <p className="text-gray-600 mb-8 text-center max-w-2xl">Easily divide a list of people into random groups. Enter the names, choose whether to split them by a specific number of groups or by the number of people per group, and click "Generate Groups" to create your random teams.</p>
            <form onSubmit={handleSubmit} className="w-full">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
                    <div>
                        <label htmlFor="name-list" className="block text-lg font-semibold text-gray-700 mb-2">Enter Names (one per line)</label>
                        <textarea
                            id="name-list"
                            value={names}
                            onChange={e => setNames(e.target.value)}
                            rows={12}
                            className="w-full p-3 border border-gray-300 rounded-lg shadow-inner focus:ring-2 focus:ring-blue-400 text-lg"
                            placeholder="Enter names here..."
                        />
                        <p className="text-sm text-gray-500 mt-1">{nameList.length} names entered.</p>
                    </div>
                    <div className="bg-gray-50 p-6 rounded-lg border">
                        <h3 className="text-lg font-semibold text-gray-700 mb-4">Grouping Options</h3>
                        <div className="space-y-4">
                            <div className="flex items-center p-3 border rounded-lg has-[:checked]:bg-blue-100 has-[:checked]:border-blue-400 transition-colors">
                                <input
                                    type="radio"
                                    id="numGroups"
                                    name="groupingMode"
                                    value="numGroups"
                                    checked={groupingMode === 'numGroups'}
                                    onChange={() => setGroupingMode('numGroups')}
                                    className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="numGroups" className="ml-3 text-md font-medium text-gray-900">Split into</label>
                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={numGroups}
                                    onChange={e => setNumGroups(parseInt(e.target.value, 10))}
                                    disabled={groupingMode !== 'numGroups'}
                                    className="w-20 ml-2 p-1 text-center border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    aria-label="Number of groups"
                                />
                                <label htmlFor="numGroups" className="ml-2 text-md font-medium text-gray-900">Groups</label>
                            </div>
                            <div className="flex items-center p-3 border rounded-lg has-[:checked]:bg-blue-100 has-[:checked]:border-blue-400 transition-colors">
                                <input
                                    type="radio"
                                    id="peoplePerGroup"
                                    name="groupingMode"
                                    value="peoplePerGroup"
                                    checked={groupingMode === 'peoplePerGroup'}
                                    onChange={() => setGroupingMode('peoplePerGroup')}
                                    className="h-5 w-5 text-blue-600 focus:ring-blue-500"
                                />
                                <label htmlFor="peoplePerGroup" className="ml-3 text-md font-medium text-gray-900">Put</label>
                                <input
                                    type="number"
                                    min="1"
                                    step="1"
                                    value={peoplePerGroup}
                                    onChange={e => setPeoplePerGroup(parseInt(e.target.value, 10))}
                                    disabled={groupingMode === 'peoplePerGroup'}
                                    className="w-20 ml-2 p-1 text-center border-gray-300 rounded-md shadow-sm focus:ring-indigo-500 focus:border-indigo-500"
                                    aria-label="Number of people per group"
                                />
                                <label htmlFor="peoplePerGroup" className="ml-2 text-md font-medium text-gray-900">People in each Group</label>
                            </div>
                        </div>
                    </div>
                </div>
                 {error && <p className="text-red-600 mt-4 text-center font-semibold">{error}</p>}
                <div className="mt-8 text-center">
                    <button type="submit" className="bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-12 rounded-lg text-xl transition-transform hover:scale-105">
                        Generate Groups
                    </button>
                </div>
            </form>
        </div>
    );
};

export default GroupGeneratorSettings;