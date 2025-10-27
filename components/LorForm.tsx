import React, { useState } from 'react';
import { LorFormData } from '../types';
import Card from './ui/Card';
import Input from './ui/Input';
import Textarea from './ui/Textarea';
import Button from './ui/Button';

interface LorFormProps {
    onGenerate: (formData: LorFormData) => void;
    isLoading: boolean;
}

const LorForm: React.FC<LorFormProps> = ({ onGenerate, isLoading }) => {
    const [formData, setFormData] = useState<LorFormData>({
        applicantName: '',
        relationship: '',
        durationKnown: '',
        recommenderInstitution: '',
        targetProgram: '',
        targetInstitution: '',
        fieldDomain: '',
        observedQualities: '',
        achievements: '',
        softTraits: '',
        specificAnecdote: '',
        recommenderName: '',
        recommenderTitle: '',
        recommenderEmail: '',
        tone: 'Professional',
        lorType: 'College/University',
        recommendationStrength: 'Strongly Recommend',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) => {
        const { name, value } = e.target;
        setFormData(prev => ({ ...prev, [name]: value }));
    };

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        onGenerate(formData);
    };

    const SectionHeader: React.FC<{ title: string }> = ({ title }) => (
        <h2 className="text-xl font-semibold text-gray-900 border-b border-gray-200 pb-2 mb-4">{title}</h2>
    );

    return (
        <Card>
            <h1 className="text-2xl font-bold text-gray-900 mb-6">Letter Details</h1>
            <form onSubmit={handleSubmit} className="space-y-8">
                <fieldset className="space-y-4">
                    <SectionHeader title="Applicant Details" />
                    <Input label="Applicant Name" name="applicantName" value={formData.applicantName} onChange={handleChange} placeholder="Enter the applicant's name" required />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Your Relationship" name="relationship" value={formData.relationship} onChange={handleChange} placeholder="e.g., Professor, Manager" required />
                        <Input label="Duration Known" name="durationKnown" value={formData.durationKnown} onChange={handleChange} placeholder="e.g., 2 years" required />
                    </div>
                    <Input label="Your Institution/Company" name="recommenderInstitution" value={formData.recommenderInstitution} onChange={handleChange} placeholder="Your institution/company" required />
                </fieldset>

                <fieldset className="space-y-4">
                    <SectionHeader title="Purpose of the LOR" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Target Program/Role" name="targetProgram" value={formData.targetProgram} onChange={handleChange} placeholder="e.g., Master's in Computer Science" required />
                        <Input label="Target Institution" name="targetInstitution" value={formData.targetInstitution} onChange={handleChange} placeholder="e.g., Stanford University" required />
                    </div>
                    <Input label="Field/Domain" name="fieldDomain" value={formData.fieldDomain} onChange={handleChange} placeholder="e.g., Computer Science, Business Administration" required />
                </fieldset>

                <fieldset className="space-y-4">
                    <SectionHeader title="Skills & Strengths" />
                    <Textarea label="Observed Qualities" name="observedQualities" value={formData.observedQualities} onChange={handleChange} placeholder="Describe specific skills, qualities, and behaviors you've observed..." required />
                    <Textarea label="Specific Achievements/Projects" name="achievements" value={formData.achievements} onChange={handleChange} placeholder="Describe specific achievements, projects, or contributions..." required />
                    <Textarea label="Soft Traits/Character" name="softTraits" value={formData.softTraits} onChange={handleChange} placeholder="e.g., excellent communication skills, strong work ethic, collaborative spirit..." required />
                    <Textarea label="Specific Anecdote or Instance" name="specificAnecdote" value={formData.specificAnecdote} onChange={handleChange} placeholder="Can you share a specific anecdote or instance that best illustrates the candidate's strengths, character, or potential?" rows={4} required />
                </fieldset>

                <fieldset className="space-y-4">
                    <SectionHeader title="Referrer Identity" />
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                        <Input label="Your Name" name="recommenderName" value={formData.recommenderName} onChange={handleChange} placeholder="Your full name" required />
                        <Input label="Your Title/Position" name="recommenderTitle" value={formData.recommenderTitle} onChange={handleChange} placeholder="e.g., Professor, Senior Manager" required />
                    </div>
                    <Input label="Your Email (Optional)" name="recommenderEmail" type="email" value={formData.recommenderEmail} onChange={handleChange} placeholder="your.email@institution.com" />
                </fieldset>

                <fieldset className="space-y-4">
                    <SectionHeader title="Style & Support" />
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Tone</label>
                            <select name="tone" value={formData.tone} onChange={handleChange} className="w-full bg-white border border-gray-300 text-gray-900 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5">
                                <option>Professional</option>
                                <option>Formal</option>
                                <option>Enthusiastic</option>
                                <option>Warm</option>
                                <option>Balanced</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">LOR Type</label>
                            <select name="lorType" value={formData.lorType} onChange={handleChange} className="w-full bg-white border border-gray-300 text-gray-900 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5">
                                <option>College/University</option>
                                <option>Job Application</option>
                                <option>Scholarship</option>
                            </select>
                        </div>
                        <div>
                            <label className="block text-sm font-medium text-gray-700 mb-2">Recommendation Strength</label>
                            <select name="recommendationStrength" value={formData.recommendationStrength} onChange={handleChange} className="w-full bg-white border border-gray-300 text-gray-900 rounded-md shadow-sm focus:ring-blue-500 focus:border-blue-500 p-2.5">
                                <option>Strongly Recommend</option>
                                <option>Highest Recommendation</option>
                                <option>Recommend</option>
                            </select>
                        </div>
                    </div>
                </fieldset>

                <div className="pt-4">
                   <Button type="submit" isLoading={isLoading}>
                        {isLoading ? 'Generating...' : 'Generate Professional LOR'}
                    </Button>
                </div>
            </form>
        </Card>
    );
};

export default LorForm;