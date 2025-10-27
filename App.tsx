import React, { useState, useCallback } from 'react';
import { LorFormData } from './types';
import { generateLor } from './services/geminiService';
import Header from './components/Header';
import LorForm from './components/LorForm';
import OutputDisplay from './components/OutputDisplay';

const App: React.FC = () => {
    const [generatedLor, setGeneratedLor] = useState<string>('');
    const [isLoading, setIsLoading] = useState<boolean>(false);
    const [error, setError] = useState<string>('');
    const [applicantNameForExport, setApplicantNameForExport] = useState<string>('');

    const handleGenerate = useCallback(async (formData: LorFormData) => {
        setIsLoading(true);
        setError('');
        setGeneratedLor('');
        setApplicantNameForExport('');
        try {
            const lorText = await generateLor(formData);
            setGeneratedLor(lorText);
            setApplicantNameForExport(formData.applicantName);
        } catch (err) {
            console.error(err);
            setError(err instanceof Error ? err.message : 'An unknown error occurred. Please try again.');
        } finally {
            setIsLoading(false);
        }
    }, []);

    return (
        <div className="min-h-screen bg-gray-100 text-gray-800 font-sans">
            <Header />
            <main className="container mx-auto px-4 py-8">
                <div className="grid grid-cols-1 lg:grid-cols-2 gap-8 items-start">
                    <LorForm onGenerate={handleGenerate} isLoading={isLoading} />
                    <OutputDisplay 
                        lor={generatedLor} 
                        isLoading={isLoading} 
                        error={error}
                        setLor={setGeneratedLor}
                        applicantName={applicantNameForExport}
                    />
                </div>
            </main>
             <footer className="text-center py-6 text-gray-600 text-sm">
                <p>Powered by Google Gemini. Built with React & Tailwind CSS.</p>
            </footer>
        </div>
    );
};

export default App;