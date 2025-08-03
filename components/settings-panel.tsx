
'use client';

import * as React from 'react';
import { History, Swords, Home, Image as ImageIcon, X, Menu, Languages, Heart } from 'lucide-react';
import Link from 'next/link';
import { usePathname } from 'next/navigation';


import {
  Sheet,
  SheetContent,
  SheetHeader,
  SheetTitle,
  SheetTrigger,
} from '@/components/ui/sheet';
import { Button } from '@/components/ui/button';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogDescription,
  DialogFooter,
  DialogClose,
} from '@/components/ui/dialog';
import { RoastHistory } from '@/components/roast-history';
import { type Roast } from '@/lib/types';
import { Separator } from './ui/separator';
import { cn } from '@/lib/utils';
import { useLanguage } from '@/hooks/use-language';
import { Label } from './ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { languages } from '@/lib/languages';

interface SettingsPanelProps {
  history: Roast[];
  onClearHistory: () => void;
}

export function SettingsPanel({ history, onClearHistory }: SettingsPanelProps) {
  const [showHistoryDialog, setShowHistoryDialog] = React.useState(false);
  const [showSheet, setShowSheet] = React.useState(false);
  const pathname = usePathname();
  const { language, setLanguage } = useLanguage();

  // TODO: PASTE YOUR LINK HERE
  // Step 1: Create a free account on buymeacoffee.com
  // Step 2: Get your link (e.g., buymeacoffee.com/YourName)
  // Step 3: Paste your link below
  const supportLink = "https://www.buymeacoffee.com/YourName"; 

  const navItems = [
    { href: '/', icon: Home, label: 'Home (Name Roast)' },
    { href: '/photo-roast', icon: ImageIcon, label: 'Photo Roast' },
    { href: '/battle', icon: Swords, label: '1v1 Roast Battle' },
  ];

  return (
    <>
      <Sheet open={showSheet} onOpenChange={setShowSheet}>
        <SheetTrigger asChild>
          <Button variant="ghost" size="icon" className="text-white hover:bg-white/10 hover:text-white rounded-full group">
             <Menu className="h-6 w-6 transition-transform duration-300 group-data-[state=open]:rotate-90 group-data-[state=open]:scale-0" />
             <X className="h-6 w-6 absolute transition-transform duration-300 scale-0 group-data-[state=open]:scale-100 group-data-[state=open]:rotate-0" />
            <span className="sr-only">Open Menu</span>
          </Button>
        </SheetTrigger>
        <SheetContent className="bg-card border-border w-[300px] sm:w-[400px]">
          <SheetHeader>
            <SheetTitle>Menu</SheetTitle>
          </SheetHeader>
          <div className="py-4 space-y-4">
            {navItems.map((item) => (
                <Link href={item.href} key={item.href} passHref>
                    <Button 
                      variant={pathname === item.href ? 'secondary' : 'outline'}
                      className="w-full justify-start text-base py-6 group" 
                      onClick={() => setShowSheet(false)}
                    >
                        <item.icon className="mr-2 h-5 w-5" />
                        {item.label}
                    </Button>
                </Link>
            ))}

            <Separator className='my-4' />
            
             <div className="space-y-2 rounded-lg border border-border p-4">
                <Label className="flex items-center gap-2 font-semibold">
                    <Languages className="h-5 w-5" />
                    Default Language
                </Label>
               <Select value={language} onValueChange={setLanguage}>
                 <SelectTrigger className="w-full text-base py-5">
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

            <Button
              variant="outline"
              className="w-full justify-start text-base py-6"
              onClick={() => {
                setShowHistoryDialog(true);
                setShowSheet(false);
              }}
            >
              <History className="mr-2 h-5 w-5" />
              Roast History
            </Button>
             
            <a href={supportLink} target="_blank" rel="noopener noreferrer" className="w-full">
               <Button
                 variant="default"
                 className="w-full justify-center text-base py-6 bg-gradient-to-r from-pink-500 to-orange-500 text-white"
               >
                 <Heart className="mr-2 h-5 w-5" />
                 Support the Creator
               </Button>
            </a>
            
          </div>
        </SheetContent>
      </Sheet>

      <Dialog open={showHistoryDialog} onOpenChange={setShowHistoryDialog}>
        <DialogContent className="bg-card border-border max-w-sm">
          <DialogHeader>
            <DialogTitle>Roast History</DialogTitle>
            <DialogDescription>
              Here are your latest roasts.
            </DialogDescription>
          </DialogHeader>
          <RoastHistory
            history={history}
            onClear={() => {
              onClearHistory();
              setShowHistoryDialog(false);
            }}
          />
          <DialogFooter>
            <DialogClose asChild>
              <Button type="button" variant="secondary">
                Close
              </Button>
            </DialogClose>
          </DialogFooter>
        </DialogContent>
      </Dialog>
    </>
  );
}
