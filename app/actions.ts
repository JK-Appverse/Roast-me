'use server';

import { generateRoast, GenerateRoastOutput } from '@/ai/flows/generate-roast';
import { getRoastOfTheDay, RoastOfTheDayOutput } from '@/ai/flows/roast-of-the-day';
import { roastBattle } from '@/ai/flows/roast-battle';
import { type RoastStyle, type ChatMessage } from '@/lib/types';
import { cleanInput } from '@/lib/profanity-filter';

interface RoastInput {
  name: string;
  roastStyle: RoastStyle;
  language: string;
  photo?: string;
}

export async function getRoast(
  input: RoastInput
): Promise<{ roastData?: GenerateRoastOutput; error?: string }> {
  try {
    if (!input.name || input.name.trim().length < 2) {
      return { error: 'Please enter a name with at least 2 characters.' };
    }
    if (!input.roastStyle) {
      return { error: 'Please select a roast style.' };
    }
    if (!input.language) {
      return { error: 'Please select a language.' };
    }

    const result = await generateRoast({
      name: input.name,
      roastStyle: input.roastStyle,
      language: input.language,
      photoDataUri: input.photo,
    });
    
    if (!result.roast) {
        return { error: 'The AI decided to be nice today. Please try again.' };
    }

    return { roastData: result };
  } catch (error) {
    console.error('Error generating roast:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}

export async function getRoastBattleReply(
  history: ChatMessage[],
  userName: string,
  userMessage: string,
  language: string
): Promise<{ reply?: string; error?: string }> {
  try {
    const cleanedMessage = cleanInput(userMessage);

    if (cleanedMessage.isProfane) {
      return { error: `Please avoid using inappropriate language. Your message was blocked.` };
    }
    
    const result = await roastBattle({
      history,
      userName,
      userMessage: cleanedMessage.text,
      language,
    });

    if (!result.reply) {
      return { error: 'The AI is speechless. You may have won this round.' };
    }

    return { reply: result.reply };
  } catch (error) {
    console.error('Error in roast battle:', error);
    return { error: 'An unexpected error occurred. Please try again later.' };
  }
}

export async function fetchRoastOfTheDay(language: string): Promise<{ data?: RoastOfTheDayOutput; error?: string }> {
  try {
    const result = await getRoastOfTheDay({ language });
    if (!result.roast) {
      return { error: 'Could not fetch the roast of the day. The AI is taking a break.' };
    }
    return { data: result };
  } catch (error) {
    console.error('Error fetching roast of the day:', error);
    return { error: 'An unexpected error occurred.' };
  }
}
