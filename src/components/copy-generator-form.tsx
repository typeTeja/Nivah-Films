'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { handleGenerateAdCopy } from '@/app/copy-generator/actions';
import type { GenerateAdCopyOutput } from '@/ai/flows/generate-ad-copy';
import { Loader2, ClipboardCopy, Check } from 'lucide-react';
import { useToast } from "@/hooks/use-toast";

const formSchema = z.object({
  talkingPoints: z.string().min(20, { message: 'Please provide at least 20 characters of talking points.' }),
  numberOfCopies: z.coerce.number().min(1).max(5).default(3),
});

type FormValues = z.infer<typeof formSchema>;

function CopyResult({ text }: { text: string }) {
    const [copied, setCopied] = useState(false);
  
    const handleCopy = () => {
      navigator.clipboard.writeText(text);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    };
  
    return (
      <Card className="bg-background/50 relative group">
        <CardContent className="p-6">
          <p>{text}</p>
          <Button variant="ghost" size="icon" className="absolute top-2 right-2 opacity-0 group-hover:opacity-100 transition-opacity" onClick={handleCopy}>
            {copied ? <Check className="h-4 w-4 text-green-500" /> : <ClipboardCopy className="h-4 w-4" />}
          </Button>
        </CardContent>
      </Card>
    );
  }

export function CopyGeneratorForm() {
  const [result, setResult] = useState<GenerateAdCopyOutput | null>(null);
  const [isLoading, setIsLoading] = useState(false);
  const { toast } = useToast();

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      talkingPoints: '',
      numberOfCopies: 3,
    },
  });

  const onSubmit: SubmitHandler<FormValues> = async (data) => {
    setIsLoading(true);
    setResult(null);
    
    const response = await handleGenerateAdCopy(data);

    setIsLoading(false);

    if (response.success && response.data) {
      setResult(response.data);
    } else {
        toast({
            variant: "destructive",
            title: "Error",
            description: response.error || "An unknown error occurred.",
        })
    }
  };

  return (
    <div className="space-y-8">
      <Card>
        <CardHeader>
          <CardTitle className="font-headline text-2xl">Your Talking Points</CardTitle>
        </CardHeader>
        <CardContent>
          <Form {...form}>
            <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6">
              <FormField
                control={form.control}
                name="talkingPoints"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Product/Service Details</FormLabel>
                    <FormControl>
                      <Textarea placeholder="e.g., A premium, all-natural dog food brand that uses human-grade ingredients. Focus on health, shiny coats, and energy levels..." rows={6} {...field} />
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <FormField
                control={form.control}
                name="numberOfCopies"
                render={({ field }) => (
                  <FormItem>
                    <FormLabel>Number of Options (1-5)</FormLabel>
                    <FormControl>
                        <div className="flex items-center gap-4">
                            <input type="range" min="1" max="5" {...field} className="w-full" />
                            <span className="font-bold text-lg">{field.value}</span>
                        </div>
                    </FormControl>
                    <FormMessage />
                  </FormItem>
                )}
              />
              <Button type="submit" className="w-full" disabled={isLoading}>
                {isLoading && <Loader2 className="mr-2 h-4 w-4 animate-spin" />}
                {isLoading ? 'Generating...' : 'Generate Copy'}
              </Button>
            </form>
          </Form>
        </CardContent>
      </Card>

      {isLoading && (
         <div className="text-center">
            <Loader2 className="mx-auto h-8 w-8 animate-spin text-primary" />
            <p className="mt-2 text-muted-foreground">Our AI is warming up...</p>
         </div>
      )}

      {result && (
        <div>
          <h3 className="text-2xl font-bold mb-4 text-center font-headline">Generated Ad Copy</h3>
          <div className="space-y-4">
            {result.adCopies.map((copy, index) => (
              <CopyResult key={index} text={copy} />
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
