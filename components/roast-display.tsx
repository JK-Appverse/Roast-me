'use client';

import { useEffect } from 'react';
import { Button } from '@/components/ui/button';
import { Card, CardContent } from '@/components/ui/card';
import { ArrowLeft } from 'lucide-react';

interface RoastDisplayProps {
  roast: string;
  name: string;
  emoji: string;
  onNewRoast: () => void;
}

export function RoastDisplay({ roast, name, emoji, onNewRoast }: RoastDisplayProps) {

  useEffect(() => {
    // A simple little vibration on mobile when a roast appears
    if (window.navigator.vibrate) {
      window.navigator.vibrate(200);
    }
  }, []);

  return (
    <div className="w-full animate-in fade-in-0 zoom-in-90 duration-500">
      <Card className="bg-transparent border-0 shadow-none text-center">
        <CardContent className="p-0">
           <div className="text-7xl mb-4 animate-in fade-in zoom-in-50 duration-500 delay-300 transition-transform hover:scale-125">
            {emoji}
          </div>
          <p className="text-xl md:text-2xl font-medium leading-relaxed text-white">
            {roast}
          </p>
          <p className="text-sm text-muted-foreground mt-2">
            A roast for <span className="font-bold text-white">{name}</span>
          </p>

          <Button onClick={onNewRoast} variant="link" className="mt-6 text-orange-400">
            <ArrowLeft className="mr-2 h-4 w-4" />
            Roast another one
          </Button>
        </CardContent>
      </Card>
    </div>
  );
}
