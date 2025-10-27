import { GoogleGenAI } from "@google/genai";
import { LorFormData } from '../types';

const buildPrompt = (formData: LorFormData): string => {
    return `
You are an expert AI assistant specializing in writing eloquent and impactful Letters of Recommendation. Your goal is to generate a personalized, professional, and persuasive letter based on the detailed information provided below.

**1. Referrer's Information (The person writing the letter):**
- Name: ${formData.recommenderName}
- Title/Position: ${formData.recommenderTitle}
- Institution/Company: ${formData.recommenderInstitution}
- Email (for contact section): ${formData.recommenderEmail || 'Not Provided'}

**2. Applicant's Information (The person being recommended):**
- Name: ${formData.applicantName}
- Relationship to Referrer: ${formData.relationship}
- Duration Known: ${formData.durationKnown}

**3. Purpose of the Letter:**
- Target Program/Role: ${formData.targetProgram}
- Target Institution: ${formData.targetInstitution}
- Field/Domain: ${formData.fieldDomain}
- Type of LOR: ${formData.lorType}

**4. Applicant's Profile - Content for the Letter:**
- Observed Qualities & Skills: ${formData.observedQualities}
- Specific Achievements & Projects: ${formData.achievements}
- Soft Traits & Character: ${formData.softTraits}
- Illustrative Anecdote: ${formData.specificAnecdote}

**5. Desired Style:**
- Tone: ${formData.tone}
- Strength of Recommendation: ${formData.recommendationStrength}

**INSTRUCTIONS:**
- **Opening:** Start with a formal salutation (e.g., "Dear Admissions Committee," or "To Whom It May Concern,"). In the first paragraph, introduce yourself, your relationship to the applicant (${formData.applicantName}), the duration you've known them (${formData.durationKnown}), and explicitly state the purpose of the letter with the desired strength of recommendation (${formData.recommendationStrength}).
- **Body Paragraphs:**
  - Dedicate one or two paragraphs to elaborate on the applicant's strengths. Seamlessly integrate the **Observed Qualities**, **Achievements/Projects**, and **Soft Traits**. Don't just list them; provide context and use strong, descriptive language.
  - Use the **Specific Anecdote** to create a powerful, narrative paragraph. This should be a story that vividly illustrates the applicant's capabilities and character in action.
- **Closing:** Conclude with a strong summary of your recommendation. Reiterate your confidence in the applicant's potential for success in their target program/role (${formData.targetProgram} at ${formData.targetInstitution}).
- **Signature:** End with a professional closing (e.g., "Sincerely,"), followed by your name, title, institution, and email.
- **Formatting:** Ensure the letter is well-structured, coherent, and free of grammatical errors. The final output should be ONLY the text of the letter itself, without any of these instructions or headings.
    `;
};


export const generateLor = async (formData: LorFormData): Promise<string> => {
    if (!process.env.API_KEY) {
        throw new Error("API Key is not available. Please ensure it is configured correctly.");
    }
    const ai = new GoogleGenAI({ apiKey: process.env.API_KEY });
    
    const prompt = buildPrompt(formData);

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
        });
        
        return response.text.trim();

    } catch (error) {
        console.error("Error generating LOR from Gemini API:", error);
        throw new Error("Failed to generate the letter. The API may be unavailable or the request was malformed.");
    }
};
