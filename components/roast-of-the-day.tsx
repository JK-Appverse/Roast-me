'use client';

import { Lightbulb } from 'lucide-react';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Skeleton } from './ui/skeleton';
import { RoastOfTheDay } from '@/lib/types';

interface RoastOfTheDayCardProps {
    roastOfTheDay: RoastOfTheDay | null;
    isLoading: boolean;
}

export function RoastOfTheDayCard({ roastOfTheDay, isLoading }: RoastOfTheDayCardProps) {
    if (isLoading) {
        return (
            <Card className="bg-secondary/50 border-border/50">
                <CardHeader>
                    <CardTitle className="flex items-center gap-2 text-base font-semibold text-muted-foreground">
                        <Skeleton className="h-5 w-5 rounded-full" />
                        <Skeleton className="h-5 w-32" />
                    </CardTitle>
                </CardHeader>
                <CardContent>
                     <Skeleton className="h-4 w-full" />
                     <Skeleton className="h-4 w-2/3 mt-2" />
                </CardContent>
            </Card>
        )
    }

    if (!roastOfTheDay) {
        return null;
    }
    
    return (
        <Card className="bg-secondary/50 border-border/50 animate-in fade-in-0 zoom-in-95 duration-500">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-base font-semibold text-muted-foreground">
                    <Lightbulb className="w-5 h-5 text-primary" />
                    Roast of the Day
                </CardTitle>
            </CardHeader>
            <CardContent>
                <p className="italic text-sm text-foreground">
                   &ldquo;{roastOfTheDay.roast}&rdquo; <span className="not-italic">{roastOfTheDay.emoji}</span>
                </p>
            </CardContent>
        </Card>
    );
}
