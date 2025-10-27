import React, { useState, useEffect } from 'react';
import Card from './ui/Card';
import ClipboardIcon from './icons/ClipboardIcon';
import CheckIcon from './icons/CheckIcon';

interface OutputDisplayProps {
    lor: string;
    isLoading: boolean;
    error: string;
    setLor: (lor: string) => void;
    applicantName: string;
}

const LoadingSpinner: React.FC = () => (
    <div className="flex flex-col items-center justify-center space-y-4">
        <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-blue-500"></div>
        <p className="text-lg text-gray-600">Generating your letter...</p>
    </div>
);

const Placeholder: React.FC = () => (
     <div className="text-center text-gray-500 h-full flex items-center justify-center">
        <p>Fill out the form and click "Generate Professional LOR" to create your personalized letter of recommendation.</p>
    </div>
);

const OutputDisplay: React.FC<OutputDisplayProps> = ({ lor, isLoading, error, setLor, applicantName }) => {
    const [copied, setCopied] = useState(false);
    const [isExporting, setIsExporting] = useState<'pdf' | 'docx' | null>(null);

    useEffect(() => {
        if (lor) {
            setCopied(false);
        }
    }, [lor]);

    const handleCopy = () => {
        if (!lor) return;
        navigator.clipboard.writeText(lor);
        setCopied(true);
        setTimeout(() => setCopied(false), 2000);
    };

    const handleExportPdf = async () => {
        if (!lor || isExporting) return;
        setIsExporting('pdf');
        try {
            const { jsPDF } = await import('jspdf');
            const doc = new jsPDF();
            doc.setFont('Helvetica', 'normal');
            doc.setFontSize(11);
            const pageWidth = doc.internal.pageSize.getWidth();
            const margin = 15;
            const maxWidth = pageWidth - margin * 2;
            const lines = doc.splitTextToSize(lor, maxWidth);
            doc.text(lines, margin, margin);
            doc.save(`LOR_for_${applicantName || 'applicant'}.pdf`);
        } catch (e) {
            console.error("Failed to export PDF:", e);
            alert("Could not export PDF. Please check the console for details.");
        } finally {
            setIsExporting(null);
        }
    };

    const handleExportDocx = async () => {
        if (!lor || isExporting) return;
        setIsExporting('docx');
        try {
            const docx = await import('docx');
            const doc = new docx.Document({
                sections: [{
                    children: lor.split('\n').map(
                        (textLine) => new docx.Paragraph({
                            children: [new docx.TextRun(textLine)],
                            spacing: { after: 120 },
                        })
                    ),
                }],
            });
            const blob = await docx.Packer.toBlob(doc);
            const url = URL.createObjectURL(blob);
            const a = document.createElement('a');
            a.href = url;
            a.download = `LOR_for_${applicantName || 'applicant'}.docx`;
            document.body.appendChild(a);
            a.click();
            document.body.removeChild(a);
            URL.revokeObjectURL(url);
        } catch (e) {
            console.error("Failed to export DOCX:", e);
            alert("Could not export DOCX. Please check the console for details.");
        } finally {
            setIsExporting(null);
        }
    };

    return (
        <Card className="sticky top-8 flex flex-col h-[calc(100vh-4rem)] max-h-[950px]">
            <div className="flex justify-between items-center mb-4">
                <h2 className="text-2xl font-semibold text-gray-900">Generated Letter</h2>
                {lor && !isLoading && (
                     <button
                        onClick={handleCopy}
                        className="p-2 bg-gray-200 hover:bg-gray-300 rounded-lg transition-colors text-gray-600"
                        aria-label="Copy to clipboard"
                    >
                        {copied ? <CheckIcon className="w-5 h-5 text-green-500" /> : <ClipboardIcon className="w-5 h-5" />}
                    </button>
                )}
            </div>

            <div className="relative flex-grow min-h-[50vh] bg-gray-50 rounded-md shadow-inner ring-1 ring-inset ring-gray-200">
                {isLoading && <div className="absolute inset-0 flex items-center justify-center bg-white/80 backdrop-blur-sm rounded-md"><LoadingSpinner /></div>}
                {!isLoading && error && <div className="p-6 text-red-700 border border-red-300 bg-red-50 rounded-md">{error}</div>}
                {!isLoading && !error && !lor && <div className="p-6 h-full"><Placeholder /></div>}
                {!isLoading && !error && lor && (
                    <textarea
                        value={lor}
                        onChange={(e) => setLor(e.target.value)}
                        className="absolute inset-0 w-full h-full p-6 bg-transparent resize-none focus:outline-none font-sans text-gray-800 leading-relaxed overflow-y-auto"
                        aria-label="Editable Letter Content"
                        spellCheck="false"
                    />
                )}
            </div>

             {lor && !isLoading && !error && (
                <div className="flex flex-col sm:flex-row items-center gap-4 mt-4 pt-4 border-t border-gray-200">
                    <span className="text-sm font-medium text-gray-700 whitespace-nowrap">Export As:</span>
                    <button 
                        onClick={handleExportPdf} 
                        className="w-full sm:w-auto flex-1 text-center px-4 py-2 text-sm font-semibold rounded-md text-white bg-red-600 hover:bg-red-700 disabled:bg-red-400 disabled:cursor-not-allowed transition"
                        disabled={!!isExporting}
                    >
                        {isExporting === 'pdf' ? 'Exporting...' : 'PDF'}
                    </button>
                    <button 
                        onClick={handleExportDocx} 
                        className="w-full sm:w-auto flex-1 text-center px-4 py-2 text-sm font-semibold rounded-md text-white bg-blue-600 hover:bg-blue-700 disabled:bg-blue-400 disabled:cursor-not-allowed transition"
                        disabled={!!isExporting}
                    >
                        {isExporting === 'docx' ? 'Exporting...' : 'DOCX'}
                    </button>
                </div>
            )}
        </Card>
    );
};

export default OutputDisplay;