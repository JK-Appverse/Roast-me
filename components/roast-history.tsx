'use client';

import {
  Flame,
  MessageSquareQuote,
  HeartHandshake,
  Trash2,
  Inbox,
  Sprout,
  Drama
} from 'lucide-react';
import { formatDistanceToNow } from 'date-fns';

import { type Roast, type RoastStyle } from '@/lib/types';
import { Button } from '@/components/ui/button';
import { ScrollArea } from '@/components/ui/scroll-area';
import {
  Card,
  CardContent,
  CardDescription,
  CardFooter,
  CardHeader,
  CardTitle,
} from '@/components/ui/card';
import { Badge } from '@/components/ui/badge';
import { Separator } from './ui/separator';

interface RoastHistoryProps {
  history: Roast[];
  onClear: () => void;
}

const styleIcons: Record<RoastStyle, React.ElementType> = {
  Savage: Flame,
  Sarcastic: MessageSquareQuote,
  'Friendly Fire': HeartHandshake,
  Spicy: Sprout,
  Dark: Drama
};

export function RoastHistory({ history, onClear }: RoastHistoryProps) {
  if (history.length === 0) {
    return (
      <div className="text-center p-8 flex flex-col items-center">
        <Inbox className="w-16 h-16 text-muted-foreground mb-4" />
        <h3 className="font-headline text-xl font-semibold">No Roasts Yet</h3>
        <p className="text-muted-foreground">
          Your roast history is empty. Go roast someone!
        </p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      <div className="flex justify-between items-center">
        <h3 className="font-headline text-2xl font-semibold">Roast History</h3>
        <Button variant="destructive" size="sm" onClick={onClear}>
          <Trash2 className="mr-2 h-4 w-4" /> Clear
        </Button>
      </div>
      <Separator />
      <ScrollArea className="h-[400px] pr-4">
        <div className="space-y-4">
          {history.map((roast) => {
            const Icon = styleIcons[roast.style] || Flame;
            return (
              <Card key={roast.id} className="animate-in fade-in duration-300 bg-muted/20">
                <CardHeader>
                  <div className="flex justify-between items-start">
                    <div>
                      <CardTitle className="text-lg">
                        Roast for <span className="text-primary">{roast.name}</span>
                      </CardTitle>
                      <CardDescription>
                        {formatDistanceToNow(new Date(roast.date), {
                          addSuffix: true,
                        })}
                      </CardDescription>
                    </div>
                     <span className="text-2xl">{roast.emoji}</span>
                  </div>
                </CardHeader>
                <CardContent>
                  <p className="italic">"{roast.roast}"</p>
                </CardContent>
                <CardFooter className="flex justify-between">
                  <Badge variant="secondary" className="flex items-center gap-1">
                    <Icon className="h-3 w-3" />
                    {roast.style}
                  </Badge>
                  <Badge variant="outline">{roast.language}</Badge>
                </CardFooter>
              </Card>
            );
          })}
        </div>
      </ScrollArea>
    </div>
  );
}
