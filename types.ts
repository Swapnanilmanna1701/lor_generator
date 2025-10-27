export interface LorFormData {
    // Applicant Details
    applicantName: string;
    relationship: string;
    durationKnown: string;
    recommenderInstitution: string;

    // Purpose of the LOR
    targetProgram: string;
    targetInstitution: string;
    fieldDomain: string;
    
    // Skills & Strengths
    observedQualities: string;
    achievements: string;
    softTraits: string;
    specificAnecdote: string;

    // Referrer Identity
    recommenderName: string;
    recommenderTitle: string;
    recommenderEmail?: string;

    // Style & Support
    tone: 'Formal' | 'Professional' | 'Enthusiastic' | 'Warm' | 'Balanced';
    lorType: 'College/University' | 'Job Application' | 'Scholarship';
    recommendationStrength: 'Recommend' | 'Strongly Recommend' | 'Highest Recommendation';
}
