import * as React from "react"
import { Logo } from "./logo";
import { cn } from "@/lib/utils";

interface ShareCardProps extends React.HTMLAttributes<HTMLDivElement> {
    roast: string;
    name: string;
    emoji: string;
}

export const ShareCard = React.forwardRef<HTMLDivElement, ShareCardProps>(
    ({ roast, name, emoji, className, ...props }, ref) => {
    return (
        <div 
        ref={ref} 
        className={cn("bg-[#1A1032] p-6 rounded-2xl w-full max-w-sm aspect-[9/16] flex flex-col items-center justify-center text-center text-white font-body", className)} 
        {...props}
        >
            <div className="flex items-center gap-2 mb-8">
                <Logo className="w-16 h-16" />
                <h1 className="font-headline text-4xl font-bold text-white leading-tight">
                    <span className="text-transparent bg-clip-text bg-gradient-to-r from-orange-400 to-pink-500">Roast</span>
                    <br />
                    Me
                </h1>
            </div>

            <div className="text-8xl mb-6">
                {emoji}
            </div>
            <p className="text-2xl font-medium leading-relaxed">
                &ldquo;{roast}&rdquo;
            </p>
            <p className="text-base text-white/60 mt-4">
                A roast for <span className="font-bold text-white">{name}</span>
            </p>

            <div className="mt-auto text-sm text-white/50">
                roastme.ai
            </div>
        </div>
    )
});
ShareCard.displayName = "ShareCard";
