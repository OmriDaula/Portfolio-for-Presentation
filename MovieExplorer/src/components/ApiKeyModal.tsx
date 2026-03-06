import React, { useState } from 'react';
import { Key } from 'lucide-react';
import { useAppStore } from '../store';

export const ApiKeyModal: React.FC = () => {
    const { apiKey, setApiKey } = useAppStore();
    const envApiKey = import.meta.env.VITE_TMDB_API_KEY;
    const hasKey = !!(apiKey || envApiKey);
    const [inputKey, setInputKey] = useState('');

    if (hasKey) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-black/80 backdrop-blur-sm">
            <div className="bg-surface w-full max-w-md rounded-2xl shadow-2xl p-6 border border-slate-700 animate-in fade-in zoom-in-95">
                <div className="flex items-center gap-3 mb-4">
                    <div className="p-3 bg-primary/20 text-primary rounded-xl">
                        <Key className="w-6 h-6" />
                    </div>
                    <h2 className="text-2xl font-bold text-white">API Key Required</h2>
                </div>
                <p className="text-slate-300 mb-6 text-sm leading-relaxed">
                    To use CineScope locally, please enter your TMDB API Key. Your key will be saved securely in your browser's local storage.
                </p>
                <form
                    onSubmit={(e) => {
                        e.preventDefault();
                        if (inputKey.trim()) {
                            setApiKey(inputKey.trim());
                        }
                    }}
                    className="flex flex-col gap-4"
                >
                    <input
                        type="text"
                        placeholder="Enter TMDB API Key"
                        value={inputKey}
                        onChange={(e) => setInputKey(e.target.value)}
                        className="w-full bg-slate-800 border border-slate-600 rounded-xl px-4 py-3 text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-primary focus:border-transparent transition-all"
                        autoFocus
                    />
                    <button
                        type="submit"
                        disabled={!inputKey.trim()}
                        className="w-full bg-primary hover:bg-blue-600 disabled:bg-slate-700 disabled:text-slate-500 text-white font-semibold py-3 px-4 rounded-xl transition-colors"
                    >
                        Save & Continue
                    </button>
                </form>
                <div className="mt-4 text-xs text-slate-500 text-center">
                    Don't have one? Get it for free at <a href="https://www.themoviedb.org/settings/api" target="_blank" rel="noreferrer" className="text-primary hover:underline">themoviedb.org</a>
                </div>
            </div>
        </div>
    );
};
