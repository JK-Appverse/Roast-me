'use client';

import { useState, useRef, useEffect } from 'react';
import { ArrowLeft, LoaderCircle, Send, Bot, Download, Share2 } from 'lucide-react';
import Link from 'next/link';
import * as Tone from 'tone';

import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Card, CardContent, CardHeader, CardTitle, CardFooter } from '@/components/ui/card';
import { ScrollArea } from '@/components/ui/scroll-area';
import { useToast } from '@/hooks/use-toast';
import { type ChatMessage } from '@/lib/types';
import { getRoastBattleReply } from '@/app/actions';
import { Avatar, AvatarFallback } from '@/components/ui/avatar';
import { cn } from '@/lib/utils';
import { Skeleton } from '@/components/ui/skeleton';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Label } from '@/components/ui/label';
import { languages } from '@/lib/languages';
import { useLanguage } from '@/hooks/use-language';

export default function BattlePage() {
  const [userName, setUserName] = useState('');
  const [isNameSet, setIsNameSet] = useState(false);
  const [isLoading, setIsLoading] = useState(false);
  const [chatHistory, setChatHistory] = useState<ChatMessage[]>([]);
  const [currentMessage, setCurrentMessage] = useState('');
  const { toast } = useToast();
  const scrollAreaRef = useRef<HTMLDivElement>(null);
  const viewportRef = useRef<HTMLDivElement>(null);
  const { language, setLanguage } = useLanguage();

  useEffect(() => {
    if (viewportRef.current) {
      viewportRef.current.scrollTo({
        top: viewportRef.current.scrollHeight,
        behavior: 'smooth',
      });
    }
  }, [chatHistory, isLoading]);
  
  useEffect(() => {
    // Play a sound when a new message from the model is added
    const lastMessage = chatHistory[chatHistory.length - 1];
    if (lastMessage && lastMessage.role === 'model') {
       try {
        const synth = new Tone.MembraneSynth().toDestination();
        synth.triggerAttackRelease("C2", "8n");
      } catch (error) {
        console.error("Failed to play sound", error);
      }
    }
  }, [chatHistory]);


  const handleStartBattle = (e: React.FormEvent) => {
    e.preventDefault();
    if (userName.trim().length < 2) {
      toast({
        variant: 'destructive',
        title: 'Invalid Name',
        description: 'Please enter a name with at least 2 characters.',
      });
      return;
    }
    setIsNameSet(true);
    setIsLoading(true);

    const initialMessage: ChatMessage = { role: 'user', content: `Let's start the roast battle in ${language}! Roast me!` };
    
    getRoastBattleReply([], userName, initialMessage.content, language)
      .then((result) => {
        if (result.error) {
          toast({ variant: 'destructive', title: 'Error', description: result.error });
          setIsNameSet(false); // Go back if there's an error
        } else if (result.reply) {
          setChatHistory([{ role: 'model', content: result.reply }]);
        }
      })
      .finally(() => {
        setIsLoading(false);
      });
  };

  const handleSendMessage = async (e: React.FormEvent) => {
    e.preventDefault();
    if (currentMessage.trim() === '' || isLoading) return;

    // Play sound on send
    try {
      const synth = new Tone.Synth().toDestination();
      synth.triggerAttackRelease('C4', '8n');
    } catch (error) {
      console.error("Failed to play sound", error);
    }


    const newUserMessage: ChatMessage = { role: 'user', content: currentMessage };
    const newHistory = [...chatHistory, newUserMessage];
    setChatHistory(newHistory);
    setCurrentMessage('');
    setIsLoading(true);

    try {
      const result = await getRoastBattleReply(newHistory, userName, newUserMessage.content, language);
      if (result.error) {
        toast({ variant: 'destructive', title: 'Error', description: result.error });
         // Remove the user's message if the AI fails to reply
        setChatHistory(prev => prev.slice(0, prev.length -1));
      } else if (result.reply) {
        setChatHistory((prev) => [...prev, { role: 'model', content: result.reply! }]);
      }
    } catch (e: any) {
      toast({ variant: 'destructive', title: 'Error', description: 'An unexpected error occurred.' });
       // Remove the user's message if there's an exception
       setChatHistory(prev => prev.slice(0, prev.length -1));
    } finally {
      setIsLoading(false);
    }
  };

   const formatChatHistory = () => {
    return chatHistory.map(msg => `${msg.role === 'user' ? userName : 'AI'}: ${msg.content}`).join('\n');
  };

  const handleDownloadChat = () => {
    const chatText = formatChatHistory();
    const blob = new Blob([chatText], { type: 'text/plain' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = 'roast-battle.txt';
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    URL.revokeObjectURL(url);
    toast({ title: 'Success', description: 'Chat history downloaded!' });
  };

  const handleShareChat = async () => {
    const shareText = `My Roast Battle with an AI:\n\n${formatChatHistory()}\n\nGenerated by RoastMe AI.`;
     const shareData = {
      title: 'My Roast Battle!',
      text: shareText,
    };
    if (navigator.share && navigator.canShare(shareData)) {
      try {
        await navigator.share(shareData);
      } catch (err) {
        console.error('Share failed:', err);
      }
    } else {
       try {
        await navigator.clipboard.writeText(shareText);
        toast({
          title: 'Copied to clipboard!',
          description: 'Chat is ready to be pasted.',
        });
      } catch (err) {
        toast({
          variant: 'destructive',
          title: 'Copy Failed',
          description: 'Could not copy text to clipboard.',
        });
      }
    }
  };
  
  if (!isNameSet) {
    return (
      <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
        <Card className="w-full max-w-md animate-in fade-in-90 slide-in-from-bottom-10 duration-500">
           <CardHeader>
            <CardTitle className="text-center text-2xl font-headline">Enter the Roast Arena</CardTitle>
          </CardHeader>
          <form onSubmit={handleStartBattle}>
            <CardContent className="space-y-4">
                <div>
                  <Label htmlFor="userName" className="text-muted-foreground text-center mb-2 block">What should the AI call you?</Label>
                  <Input
                    id="userName"
                    value={userName}
                    onChange={(e) => setUserName(e.target.value)}
                    placeholder="Enter your name..."
                    className="py-6 text-lg text-center"
                    maxLength={50}
                  />
                </div>
                 <div>
                   <Label htmlFor="language" className="text-muted-foreground text-center mb-2 block">Choose a language</Label>
                   <Select value={language} onValueChange={setLanguage}>
                     <SelectTrigger id="language" className="py-6 text-lg">
                       <SelectValue placeholder="Select a language" />
                     </SelectTrigger>
                     <SelectContent>
                       {languages.map((lang) => (
                         <SelectItem key={lang.value} value={lang.value}>
                           {lang.label}
                         </SelectItem>
                       ))}
                     </SelectContent>
                   </Select>
                 </div>
            </CardContent>
            <CardFooter className="flex flex-col gap-4">
              <Button type="submit" size="lg" className="w-full">
                Start Battle
              </Button>
               <Link href="/" passHref>
                 <Button variant="ghost" className="text-sm text-muted-foreground">
                   <ArrowLeft className="mr-2 h-4 w-4" /> Go Back
                 </Button>
               </Link>
            </CardFooter>
          </form>
        </Card>
      </div>
    );
  }

  return (
    <div className="flex flex-col items-center justify-center min-h-screen p-4 bg-background">
      <Card className="w-full max-w-2xl h-[85vh] flex flex-col">
        <CardHeader className="flex flex-row items-center justify-between">
          <CardTitle className="font-headline text-2xl">Roast Battle vs. AI</CardTitle>
           <div className="flex items-center gap-2">
            <Button variant="outline" size="icon" onClick={handleDownloadChat} disabled={chatHistory.length === 0} aria-label="Download Chat">
              <Download className="h-4 w-4" />
            </Button>
            <Button variant="outline" size="icon" onClick={handleShareChat} disabled={chatHistory.length === 0} aria-label="Share Chat">
              <Share2 className="h-4 w-4" />
            </Button>
            <Link href="/" passHref>
              <Button variant="outline" size="sm">
                <ArrowLeft className="mr-2 h-4 w-4" />
                Exit
              </Button>
            </Link>
          </div>
        </CardHeader>
        <ScrollArea className="flex-1 p-4" viewportRef={viewportRef}>
          <div className="space-y-4">
            {chatHistory.map((msg, index) => (
              <div key={index} className={cn('flex items-end gap-2 animate-in fade-in-25 slide-in-from-bottom-4 duration-300', msg.role === 'user' ? 'justify-end' : 'justify-start' )}>
                {msg.role === 'model' && (
                  <Avatar className="h-8 w-8">
                    <AvatarFallback><Bot size={20} /></AvatarFallback>
                  </Avatar>
                )}
                 <div className={cn('max-w-[75%] rounded-lg p-3 text-sm', msg.role === 'user' ? 'bg-primary text-primary-foreground' : 'bg-muted')}>
                  <p>{msg.content}</p>
                </div>
                {msg.role === 'user' && (
                  <Avatar className="h-8 w-8">
                     <AvatarFallback>{userName.substring(0, 2).toUpperCase()}</AvatarFallback>
                  </Avatar>
                )}
              </div>
            ))}
            {isLoading && chatHistory.length > 0 && chatHistory[chatHistory.length - 1].role === 'user' && (
               <div className="flex items-end gap-2 justify-start">
                   <Avatar className="h-8 w-8">
                     <AvatarFallback><Bot size={20} /></AvatarFallback>
                   </Avatar>
                  <div className="max-w-[75%] rounded-lg p-3 text-sm bg-muted space-y-2">
                     <Skeleton className="h-4 w-24" />
                     <Skeleton className="h-4 w-16" />
                  </div>
               </div>
             )}
          </div>
        </ScrollArea>
        <CardFooter className="pt-4 border-t">
          <form onSubmit={handleSendMessage} className="flex w-full items-center gap-2">
            <Input
              value={currentMessage}
              onChange={(e) => setCurrentMessage(e.target.value)}
              placeholder="Your comeback..."
              className="flex-1"
              disabled={isLoading}
            />
            <Button type="submit" size="icon" disabled={isLoading || currentMessage.trim() === ''}>
              {isLoading ? (
                <LoaderCircle className="h-5 w-5 animate-spin" />
              ) : (
                <Send className="h-5 w-5" />
              )}
              <span className="sr-only">Send</span>
            </Button>
          </form>
        </CardFooter>
      </Card>
      <footer className="text-center mt-4 text-sm text-muted-foreground">
        <p>Only for fun, don't take it seriously!</p>
      </footer>
    </div>
  );
}
