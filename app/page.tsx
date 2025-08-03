
'use client';

import { useState, useEffect, useRef } from 'react';
import { Share2, Volume2, AlertTriangle, Download, X } from 'lucide-react';
import * as htmlToImage from 'html-to-image';


import { getRoast, fetchRoastOfTheDay } from '@/app/actions';
import { RoastForm } from '@/components/roast-form';
import { RoastDisplay } from '@/components/roast-display';
import { useRoastHistory } from '@/hooks/use-roast-history';
import { type Roast, type RoastStyle, type RoastOfTheDay } from '@/lib/types';
import { useToast } from '@/hooks/use-toast';
import { RoastSkeleton } from '@/components/roast-skeleton';
import { Button } from '@/components/ui/button';
import { Logo } from '@/components/logo';
import { SettingsPanel } from '@/components/settings-panel';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { ShareCard } from '@/components/share-card';
import { RoastOfTheDayCard } from '@/components/roast-of-the-day';
import { useLanguage } from '@/hooks/use-language';
import { getLanguageCode } from '@/lib/language-codes';

export default function Home() {
  const [isLoading, setIsLoading] = useState(false);
  const [roastResult, setRoastResult] = useState<{
    roast: string;
    name: string;
    language: string;
    emoji: string;
  } | null>(null);
  const [roastOfTheDay, setRoastOfTheDay] = useState<RoastOfTheDay | null>(null);
  const [isRotdLoading, setIsRotdLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const { history, addRoast, clearHistory } = useRoastHistory();
  const { toast } = useToast();
  const [warningAccepted, setWarningAccepted] = useState(false);
  const [showShareModal, setShowShareModal] = useState(false);
  const shareCardRef = useRef<HTMLDivElement>(null);
  const { language } = useLanguage();

  useEffect(() => {
    if (localStorage.getItem('roastWarningAccepted') === 'true') {
      setWarningAccepted(true);
    }
  }, []);
  
  useEffect(() => {
    // Fetch Roast of the Day
    async function loadRoastOfTheDay() {
      // Check session storage first
      const cachedRoast = sessionStorage.getItem(`roastOfTheDay_${language}`);
      const cacheDate = sessionStorage.getItem(`roastOfTheDayDate_${language}`);
      const today = new Date().toDateString();

      if (cachedRoast && cacheDate === today) {
        setRoastOfTheDay(JSON.parse(cachedRoast));
        setIsRotdLoading(false);
      } else {
        setIsRotdLoading(true);
        const result = await fetchRoastOfTheDay(language);
        if (result.data) {
          setRoastOfTheDay(result.data);
          sessionStorage.setItem(`roastOfTheDay_${language}`, JSON.stringify(result.data));
          sessionStorage.setItem(`roastOfTheDayDate_${language}`, today);
        }
        setIsRotdLoading(false);
      }
    }
    
    if(warningAccepted) {
      loadRoastOfTheDay();
    }
  }, [warningAccepted, language]);

  const handleAcceptWarning = () => {
    localStorage.setItem('roastWarningAccepted', 'true');
    setWarningAccepted(true);
  };

  const handleGenerateRoast = async (data: {
    name: string;
    roastStyle: RoastStyle;
    language: string;
    photo?: string;
  }) => {
    setIsLoading(true);
    setRoastResult(null);
    setError(null);
    try {
      const result = await getRoast(data);
      if (result.error) {
        throw new Error(result.error);
      } else if (result.roastData) {
        const newRoast: Roast = {
          id: new Date().toISOString() + Math.random(),
          name: data.name,
          style: data.roastStyle,
          roast: result.roastData.roast,
          date: new Date().toISOString(),
          language: data.language,
          emoji: result.roastData.emoji,
        };
        setRoastResult({
          roast: newRoast.roast,
          name: newRoast.name,
          language: newRoast.language,
          emoji: newRoast.emoji,
        });
        addRoast(newRoast);
      }
    } catch (e: any) {
      const errorMessage =
        e.message || 'Failed to generate roast. Please try again later.';
      setError(errorMessage);
      toast({
        variant: 'destructive',
        title: 'Error',
        description: errorMessage,
      });
    } finally {
      setIsLoading(false);
    }
  };

  const speakRoast = () => {
    if ('speechSynthesis' in window && roastResult) {
      window.speechSynthesis.cancel(); // Stop any currently playing speech
      const utterance = new SpeechSynthesisUtterance(roastResult.roast);
      utterance.lang = getLanguageCode(roastResult.language);
      window.speechSynthesis.speak(utterance);
    } else {
      toast({
        variant: 'destructive',
        title: 'Unsupported',
        description: 'Text-to-speech is not supported in your browser.',
      });
    }
  };

  const handleDownloadImage = async () => {
    if (!shareCardRef.current) return;
    try {
      const dataUrl = await htmlToImage.toPng(shareCardRef.current, { cacheBust: true });
      const link = document.createElement('a');
      link.download = `roast-for-${roastResult?.name}.png`;
      link.href = dataUrl;
      link.click();
       toast({
          title: 'Image Downloaded!',
          description: 'Your roast card has been saved.',
        });
    } catch (err) {
      console.error('oops, something went wrong!', err);
       toast({
        variant: 'destructive',
        title: 'Download Failed',
        description: 'Could not create the image.',
      });
    }
  };


  const handleShare = async () => {
    if (!roastResult || !shareCardRef.current) return;

    try {
        const blob = await htmlToImage.toBlob(shareCardRef.current, { cacheBust: true });
        if (!blob) {
            throw new Error('Could not generate image for sharing.');
        }

        const file = new File([blob], `roast-for-${roastResult.name}.png`, { type: 'image/png' });
        const shareData = {
            title: `A roast for ${roastResult.name}!`,
            text: `Here's a roast for ${roastResult.name}: "${roastResult.roast}" ${roastResult.emoji}\n\nGenerated by RoastMe AI.`,
            files: [file],
        };

        if (navigator.canShare && navigator.canShare(shareData)) {
            await navigator.share(shareData);
        } else {
           // Fallback to clipboard if files can't be shared
           await navigator.clipboard.writeText(shareData.text);
           toast({
               title: 'Copied to clipboard!',
               description: 'Roast is ready to be pasted.',
           });
        }
    } catch (err) {
        console.error('Share failed:', err);
        // Fallback for browsers that fail on file sharing (e.g., some desktop browsers)
        try {
            const shareText = `Here's a roast for ${roastResult.name}:\n\n"${roastResult.roast}" ${roastResult.emoji}\n\nGenerated by RoastMe AI.`;
            await navigator.clipboard.writeText(shareText);
            toast({
                title: 'Copied to clipboard!',
                description: 'Roast is ready to be pasted since direct sharing failed.',
            });
        } catch (clipErr) {
            toast({
                variant: 'destructive',
                title: 'Share Failed',
                description: 'Could not share or copy the roast.',
            });
        }
    }
  };


  if (!warningAccepted) {
    return (
      <AlertDialog open={true}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <div className="flex justify-center">
              <AlertTriangle className="w-12 h-12 text-primary" />
            </div>
            {language === 'Hindi' ? (
              <>
                <AlertDialogTitle className="text-center text-2xl font-headline">
                  चेतावनी
                </AlertDialogTitle>
                <AlertDialogDescription className="text-center">
                  रोस्ट मी में आपका स्वागत है! कृपया याद रखें कि यह ऐप केवल मनोरंजन के उद्देश्यों के लिए रोस्ट उत्पन्न करने के लिए AI का उपयोग करता है। चुटकुलों को गंभीरता से लेने का इरादा नहीं है।
                  <br /><br />
                  <strong>उपयोगकर्ता का विवेक आवश्यक है।</strong>
                </AlertDialogDescription>
              </>
            ) : (
              <>
                <AlertDialogTitle className="text-center text-2xl font-headline">
                  Disclaimer
                </AlertDialogTitle>
                <AlertDialogDescription className="text-center">
                  Welcome to Roast Me! Please remember that this app uses an AI to
                  generate roasts for entertainment purposes only. The jokes are not
                  meant to be taken seriously.
                  <br /><br />
                  <strong>User discretion is advised.</strong>
                </AlertDialogDescription>
              </>
            )}
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogAction onClick={handleAcceptWarning} className="w-full">
              {language === 'Hindi' ? 'मैं समझ गया, जारी रखें' : 'I Understand & Continue'}
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    );
  }

  return (
    <>
       {showShareModal && roastResult && (
        <div className="fixed inset-0 bg-black/80 z-50 flex items-center justify-center animate-in fade-in-50">
          <div className="relative bg-card p-4 rounded-lg max-w-sm w-full mx-4">
            <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={() => setShowShareModal(false)}>
              <X />
            </Button>
            <ShareCard
              ref={shareCardRef}
              roast={roastResult.roast}
              name={roastResult.name}
              emoji={roastResult.emoji}
            />
            <div className="flex gap-2 mt-4">
                <Button onClick={handleDownloadImage} className="w-full">
                  <Download className="mr-2 h-4 w-4" /> Download
                </Button>
                <Button onClick={handleShare} className="w-full">
                  <Share2 className="mr-2 h-4 w-4" /> Share
                </Button>
            </div>
          </div>
        </div>
      )}
      <div className="flex flex-col items-center justify-start min-h-screen p-4 sm:p-6 w-full">
        <header className="w-full max-w-sm flex justify-between items-center mb-6">
          <div className="flex items-center gap-2">
            <Logo className="w-12 h-12" />
            <h1 className="font-headline text-3xl font-bold text-white leading-tight">
              <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Roast</span>
              <br />
              Me
            </h1>
          </div>
          <SettingsPanel history={history} onClearHistory={clearHistory} />
        </header>

        <main className="w-full max-w-sm space-y-4">
          {!roastResult && !isLoading && !error && (
            <>
             <RoastOfTheDayCard roastOfTheDay={roastOfTheDay} isLoading={isRotdLoading} />
             <RoastForm onSubmit={handleGenerateRoast} isLoading={isLoading} />
            </>
           
          )}

          <div className="min-h-[200px] flex items-center justify-center">
            {isLoading ? (
              <RoastSkeleton />
            ) : error ? (
              <div className="text-center text-red-400 p-4 bg-red-900/20 rounded-lg animate-in fade-in duration-300">
                <p className="font-bold">Roast Failed!</p>
                <p>{error}</p>
                <Button onClick={() => setError(null)} variant="link" className="mt-2 text-white">Try Again</Button>
              </div>
            ) : roastResult ? (
              <RoastDisplay
                key={roastResult.roast}
                roast={roastResult.roast}
                name={roastResult.name}
                emoji={roastResult.emoji}
                onNewRoast={() => {
                  setRoastResult(null);
                  setError(null);
                }}
              />
            ) : null}
          </div>

          {roastResult && (
            <div className="grid grid-cols-2 gap-3 animate-in fade-in duration-500">
              <Button variant="bottomNav" size="icon" className="h-14 w-full" onClick={speakRoast}>
                <Volume2 size={24} />
                <span className="sr-only">Voice</span>
              </Button>
              <Button variant="bottomNav" size="icon" className="h-14 w-full" onClick={() => setShowShareModal(true)}>
                <Share2 size={24} />
                <span className="sr-only">Share</span>
              </Button>
            </div>
          )}
        </main>
         <footer className="text-center mt-8 text-sm text-muted-foreground">
          <p>Only for fun, don't take it seriously!</p>
        </footer>
      </div>
    </>
  );
}

    

    