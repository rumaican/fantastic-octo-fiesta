import { env } from '../../shared/config/env';

interface GeminiResponse {
  candidates: Array<{
    content: {
      parts: Array<{
        text: string;
      }>;
    };
  }>;
}

/**
 * Gemini AI client for contract generation and suggestions
 */
class GeminiClient {
  private apiKey: string;
  private baseUrl = 'https://generativelanguage.googleapis.com/v1beta/models/gemini-pro:generateContent';

  constructor() {
    this.apiKey = env.VITE_GEMINI_API_KEY || '';
    if (!this.apiKey) {
      console.warn('Gemini API key not configured');
    }
  }

  /**
   * Generate text using Gemini AI
   */
  async generateText(prompt: string): Promise<string> {
    if (!this.apiKey) {
      throw new Error('Gemini API key not configured');
    }

    try {
      const response = await fetch(`${this.baseUrl}?key=${this.apiKey}`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          contents: [
            {
              parts: [
                {
                  text: prompt,
                },
              ],
            },
          ],
        }),
      });

      if (!response.ok) {
        const error = await response.json();
        throw new Error(`Gemini API error: ${error.error?.message || 'Unknown error'}`);
      }

      const data: GeminiResponse = await response.json();
      return data.candidates[0]?.content?.parts[0]?.text || '';
    } catch (error) {
      console.error('Gemini API error:', error);
      throw error;
    }
  }

  /**
   * Generate contract field suggestions based on contract type
   */
  async suggestFields(contractType: string, partialData: Record<string, any>): Promise<Record<string, string>> {
    const prompt = `Jako ekspert prawniczy, zasugeruj wartości dla pól umowy typu "${contractType}" na podstawie następujących danych:
${JSON.stringify(partialData, null, 2)}

Zwróć odpowiedź w formacie JSON z kluczami odpowiadającymi polom umowy i sugerowanymi wartościami.`;

    try {
      const response = await this.generateText(prompt);
      // Try to parse JSON from response
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return {};
    } catch (error) {
      console.error('Failed to generate suggestions:', error);
      return {};
    }
  }

  /**
   * Review contract and suggest improvements
   */
  async reviewContract(contractText: string): Promise<string> {
    const prompt = `Przejrzyj następującą umowę i zasugeruj poprawki lub brakujące klauzule:
    
${contractText}

Zwróć listę sugestii w języku polskim.`;

    try {
      return await this.generateText(prompt);
    } catch (error) {
      console.error('Failed to review contract:', error);
      return 'Nie udało się przeanalizować umowy.';
    }
  }

  /**
   * Generate contract from natural language description
   */
  async generateFromDescription(description: string, contractType: string): Promise<Record<string, string>> {
    const prompt = `Na podstawie następującego opisu wygeneruj wartości pól dla umowy typu "${contractType}":
"${description}"

Zwróć odpowiedź w formacie JSON z kluczami odpowiadającymi polom umowy i wygenerowanymi wartościami.`;

    try {
      const response = await this.generateText(prompt);
      const jsonMatch = response.match(/\{[\s\S]*\}/);
      if (jsonMatch) {
        return JSON.parse(jsonMatch[0]);
      }
      return {};
    } catch (error) {
      console.error('Failed to generate from description:', error);
      return {};
    }
  }
}

export const geminiClient = new GeminiClient();


