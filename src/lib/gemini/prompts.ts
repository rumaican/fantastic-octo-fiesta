/**
 * Prompt templates for Gemini AI
 */

export const prompts = {
  /**
   * Generate field suggestions prompt
   */
  fieldSuggestions: (contractType: string, fields: string[], partialData: Record<string, any>) => `
Jako ekspert prawniczy, zasugeruj wartości dla następujących pól umowy typu "${contractType}":
${fields.map(f => `- ${f}`).join('\n')}

Dostępne dane częściowe:
${JSON.stringify(partialData, null, 2)}

Zwróć odpowiedź w formacie JSON z kluczami odpowiadającymi nazwom pól i sugerowanymi wartościami w języku polskim.
`,

  /**
   * Contract review prompt
   */
  contractReview: (contractText: string) => `
Przejrzyj następującą umowę prawną i:
1. Zidentyfikuj brakujące klauzule
2. Zasugeruj poprawki
3. Wskaż potencjalne problemy prawne

Umowa:
${contractText}

Zwróć odpowiedź w języku polskim w formacie listy punktowanej.
`,

  /**
   * Clause suggestion prompt
   */
  clauseSuggestion: (contractType: string, context: string) => `
Jako ekspert prawniczy, zasugeruj odpowiednie klauzule dla umowy typu "${contractType}".

Kontekst:
${context}

Zwróć sugestie klauzul w języku polskim.
`,

  /**
   * Natural language to contract fields prompt
   */
  naturalLanguageToFields: (description: string, contractType: string, requiredFields: string[]) => `
Na podstawie następującego opisu w języku naturalnym wygeneruj wartości dla pól umowy typu "${contractType}".

Opis: "${description}"

Wymagane pola:
${requiredFields.map(f => `- ${f}`).join('\n')}

Zwróć odpowiedź w formacie JSON z kluczami odpowiadającymi nazwom pól i wygenerowanymi wartościami w języku polskim.
`,
};


