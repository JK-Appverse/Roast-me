'use client';

import { zodResolver } from '@hookform/resolvers/zod';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { LoaderCircle, Image as ImageIcon, X } from 'lucide-react';
import Image from 'next/image';
import { useState, useEffect } from 'react';

import { Button } from '@/components/ui/button';
import {
  Form,
  FormControl,
  FormField,
  FormItem,
  FormMessage,
} from '@/components/ui/form';
import { Input } from '@/components/ui/input';
import { RadioGroup, RadioGroupItem } from '@/components/ui/radio-group';
import type { RoastStyle } from '@/lib/types';
import { cn } from '@/lib/utils';
import { Label } from '@/components/ui/label';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { languages } from '@/lib/languages';
import { useLanguage } from '@/hooks/use-language';

const formSchema = z.object({
  name: z
    .string()
    .min(2, 'Name must be at least 2 characters.')
    .max(50, 'Name must be 50 characters or less.'),
  roastStyle: z.enum(
    ['Savage', 'Sarcastic', 'Friendly Fire', 'Spicy', 'Dark']
  ).default('Sarcastic'),
  language: z.string({ required_error: 'Please select a language.' }),
  photo: z.string().optional(),
});

type RoastFormValues = z.infer<typeof formSchema>;

interface RoastFormProps {
  onSubmit: (values: RoastFormValues) => void;
  isLoading: boolean;
  showPhotoUpload?: boolean;
  showRoastStyle?: boolean;
}

const roastStyles: {
  value: RoastStyle;
  label: string;
}[] = [
  { value: 'Savage', label: 'Savage' },
  { value: 'Sarcastic', label: 'Sarcastic' },
  { value: 'Friendly Fire', label: 'Friendly Fire' },
  { value: 'Spicy', label: 'Spicy' },
  { value: 'Dark', label: 'Dark' },
];

export function RoastForm({ onSubmit, isLoading, showPhotoUpload = false, showRoastStyle = true }: RoastFormProps) {
  const [imagePreview, setImagePreview] = useState<string | null>(null);
  const { language: defaultLanguage } = useLanguage();

  const form = useForm<RoastFormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      roastStyle: 'Sarcastic',
      language: defaultLanguage,
    },
  });

  useEffect(() => {
    form.setValue('language', defaultLanguage);
  }, [defaultLanguage, form]);

  const handleImageChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const file = event.target.files?.[0];
    if (file) {
      if (file.size > 2 * 1024 * 1024) { // 2MB limit
        form.setError('photo', { type: 'manual', message: 'Image size should be less than 2MB' });
        return;
      }
      const reader = new FileReader();
      reader.onloadend = () => {
        const base64String = reader.result as string;
        setImagePreview(base64String);
        form.setValue('photo', base64String);
        form.clearErrors('photo');
      };
      reader.readAsDataURL(file);
    }
  };

  const removeImage = () => {
    setImagePreview(null);
    form.setValue('photo', undefined);
  };

  return (
    <Form {...form}>
      <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 animate-in fade-in duration-500">
        <FormField
          control={form.control}
          name="name"
          render={({ field }) => (
            <FormItem>
              <Label className="text-center block font-semibold text-muted-foreground mb-2">Who is getting roasted?</Label>
              <FormControl>
                <Input
                  placeholder="Enter a name..."
                  {...field}
                  className="py-6 text-lg text-center"
                  disabled={isLoading}
                />
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
        
        <FormField
          control={form.control}
          name="language"
          render={({ field }) => (
            <FormItem>
              <Label className="text-center block font-semibold text-muted-foreground mb-2">In which language?</Label>
              <Select onValueChange={field.onChange} value={field.value} disabled={isLoading}>
                <FormControl>
                  <SelectTrigger className="py-6 text-lg">
                    <SelectValue placeholder="Select a language" />
                  </SelectTrigger>
                </FormControl>
                <SelectContent>
                  {languages.map((lang) => (
                    <SelectItem key={lang.value} value={lang.value}>
                      {lang.label}
                    </SelectItem>
                  ))}
                </SelectContent>
              </Select>
              <FormMessage />
            </FormItem>
          )}
        />
        
        {showPhotoUpload && (
          <FormField
            control={form.control}
            name="photo"
            render={({ field }) => (
              <FormItem>
                <Label className="text-center block font-semibold text-muted-foreground mb-2">Upload a Photo (Required)</Label>
                <FormControl>
                  <div className="relative flex items-center justify-center w-full">
                    <label htmlFor="photo-upload" className={cn("flex flex-col items-center justify-center w-full h-32 border-2 border-dashed rounded-lg cursor-pointer bg-secondary hover:bg-accent", { 'border-primary': imagePreview })}>
                      {imagePreview ? (
                        <div className="relative w-full h-full">
                          <Image src={imagePreview} alt="Preview" fill style={{ objectFit: 'contain' }} className="rounded-lg p-1" />
                          <Button type="button" variant="destructive" size="icon" className="absolute top-1 right-1 h-6 w-6 z-10" onClick={removeImage}>
                            <X className="h-4 w-4" />
                          </Button>
                        </div>
                      ) : (
                        <div className="flex flex-col items-center justify-center pt-5 pb-6">
                          <ImageIcon className="w-8 h-8 mb-2 text-muted-foreground" />
                          <p className="mb-2 text-sm text-muted-foreground"><span className="font-semibold">Click to upload</span> or drag and drop</p>
                          <p className="text-xs text-muted-foreground">PNG, JPG or WEBP (MAX. 2MB)</p>
                        </div>
                      )}
                      <input id="photo-upload" type="file" className="hidden" accept="image/png, image/jpeg, image/webp" onChange={handleImageChange} disabled={isLoading} />
                    </label>
                  </div>
                </FormControl>
                <FormMessage />
              </FormItem>
            )}
          />
        )}


       {showRoastStyle && <FormField
          control={form.control}
          name="roastStyle"
          render={({ field }) => (
            <FormItem className="space-y-3">
               <Label className="text-center block font-semibold text-muted-foreground">Choose the Roast Style</Label>
              <FormControl>
                <RadioGroup
                  onValueChange={field.onChange}
                  defaultValue={field.value}
                  className="grid grid-cols-3 gap-2"
                  disabled={isLoading}
                >
                  {roastStyles.map((style) => (
                    <FormItem key={style.value} className="flex-1">
                      <FormControl>
                        <RadioGroupItem
                          value={style.value}
                          id={style.value}
                          className="sr-only"
                        />
                      </FormControl>
                      <Label
                        htmlFor={style.value}
                        className={cn(
                          'flex items-center justify-center rounded-lg border-2 border-transparent bg-secondary p-3 hover:bg-accent hover:text-accent-foreground cursor-pointer transition-all duration-300 transform hover:scale-105',
                          'data-[state=checked]:border-primary data-[state=checked]:bg-primary/20 data-[state=checked]:text-primary-foreground font-semibold data-[state=checked]:scale-105'
                        )}
                      >
                        {style.label}
                      </Label>
                    </FormItem>
                  ))}
                </RadioGroup>
              </FormControl>
              <FormMessage />
            </FormItem>
          )}
        />
       }

        <Button
          type="submit"
          size="lg"
          className="w-full text-lg py-7 font-bold text-primary-foreground bg-gradient-to-r from-orange-400 to-pink-500 hover:from-orange-500 hover:to-pink-600 shadow-lg transition-transform duration-300 transform hover:scale-105"
          disabled={isLoading}
        >
          {isLoading ? (
            <>
              <LoaderCircle className="mr-2 h-6 w-6 animate-spin" />
              Getting a roast...
            </>
          ) : (
            "GET ROASTED"
          )}
        </Button>
      </form>
    </Form>
  );
}
