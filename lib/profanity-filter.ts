// A simple list of words to block. In a real app, this would be more comprehensive.
const blocklist = [
  'fuck', 'shit', 'bitch', 'asshole', 'cunt', 'dick', 'pussy', 
  'motherfucker', 'cock', 'damn', 'hell'
  // Add more words as needed
];

// In a real app, you might use a library like 'bad-words' or an API for more robust filtering.
// This is a basic implementation for demonstration purposes.

const blocklistRegex = new RegExp(`\\b(${blocklist.join('|')})\\b`, 'gi');

export function cleanInput(text: string): { text: string; isProfane: boolean } {
  let isProfane = false;
  
  const cleanedText = text.replace(blocklistRegex, (match) => {
    isProfane = true;
    return '*'.repeat(match.length);
  });

  // This is a simplified check. A more advanced system would be needed for production.
  if (blocklist.some(word => text.toLowerCase().includes(word))) {
      isProfane = true;
  }

  return { text: cleanedText, isProfane };
}
