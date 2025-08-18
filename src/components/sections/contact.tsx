'use client';

import { useState } from 'react';
import { useForm, type SubmitHandler } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import * as z from 'zod';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';
import { Form, FormControl, FormField, FormItem, FormLabel, FormMessage } from '@/components/ui/form';
import { Card, CardContent, CardHeader, CardTitle } from '@/components/ui/card';
import { ClipboardCopy, Check } from 'lucide-react';

const formSchema = z.object({
  name: z.string().min(2, { message: 'Name must be at least 2 characters.' }),
  email: z.string().email({ message: 'Please enter a valid email address.' }),
  company: z.string().optional(),
  message: z.string().min(10, { message: 'Message must be at least 10 characters.' }),
});

type FormValues = z.infer<typeof formSchema>;

export function Contact() {
  const [submittedData, setSubmittedData] = useState<string | null>(null);
  const [copied, setCopied] = useState(false);

  const form = useForm<FormValues>({
    resolver: zodResolver(formSchema),
    defaultValues: {
      name: '',
      email: '',
      company: '',
      message: '',
    },
  });

  const onSubmit: SubmitHandler<FormValues> = data => {
    const formattedData = `Name: ${data.name}\nEmail: ${data.email}\nCompany: ${data.company || 'N/A'}\nMessage: ${data.message}`;
    setSubmittedData(formattedData);
    form.reset();
  };

  const handleCopy = () => {
    if (submittedData) {
      navigator.clipboard.writeText(submittedData);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <section id="contact" className="py-20 lg:py-32 bg-card ">
      <div className="container mx-auto px-4">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          <div>
            <div>
            <h2 className="text-4xl md:text-5xl font-bold font-headline">Let's Create Together</h2>
            <p className="mt-4 text-lg text-muted-foreground">
              Have a project in mind? We'd love to hear about it. Fill out the form, and we'll get back to you to discuss how we can bring your vision to life.
            </p>
          </div>
          <Card className="h-[150px] w-60 text-center border-border/50 hover:border-primary/50 transition-colors duration-300 ml-40 bg-white/5 backdrop-blur-md border border-white/10 text-white">
                <CardHeader className="items-center">
                 
                  <CardTitle className="font-headline text-2xl"> Email Us</CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground"> hello@gravityfilms.com</p>
                  <p className="text-muted-foreground"> info@gravityfilms.com</p>
                </CardContent>
              </Card>
              <Card className="h-[150px] w-60 text-center mt-10  border-border/50 hover:border-primary/50 transition-colors  ml-40 duration-300 bg-white/5 backdrop-blur-md border border-white/10 text-white">
                <CardHeader className="items-center">
                 
                  <CardTitle className="font-headline text-2xl">Call Us </CardTitle>
                </CardHeader>
                <CardContent>
                  <p className="text-muted-foreground"> +1 (555) 123-4567</p>
                  <p className="text-muted-foreground"> +1 (555) 987-6543</p>
                </CardContent>
              </Card>
          </div>
          <Card>
            <CardHeader>
              <CardTitle className="font-headline text-2xl ">
                {submittedData ? 'Submission Received' : 'Contact Us'}
              </CardTitle>
            </CardHeader>
            <CardContent>
              {submittedData ? (
                <div className="space-y-4 ">
                  <p className="text-muted-foreground">Thank you for your message! Here is your submission data for your records. You can copy it to your clipboard.</p>
                  <div className="relative rounded-md  p-4 border ">
                    <pre className="text-sm whitespace-pre-wrap">{submittedData}</pre>
                    <Button variant="ghost" size="icon" className="absolute top-2 right-2" onClick={handleCopy}>
                      {copied ? <Check className="h-4 w-4 text-green-500" /> : <ClipboardCopy className="h-4 w-4" />}
                    </Button>
                  </div>
                  <Button onClick={() => setSubmittedData(null)}>Send Another Message</Button>
                </div>
              ) : (
                <Form {...form}  >
                  <form onSubmit={form.handleSubmit(onSubmit)} className="space-y-6 ">
                    <FormField
                      control={form.control}
                      name="name"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Full Name</FormLabel>
                          <FormControl>
                            <Input placeholder="John Doe" {...field}  />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="email"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Email Address</FormLabel>
                          <FormControl>
                            <Input placeholder="john.doe@example.com" {...field} />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="company"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Company (Optional)</FormLabel>
                          <FormControl>
                            <Input placeholder="Your Company Inc." {...field}  />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <FormField
                      control={form.control}
                      name="message"
                      render={({ field }) => (
                        <FormItem>
                          <FormLabel>Your Message</FormLabel>
                          <FormControl>
                            <Textarea placeholder="Tell us about your project..." rows={5} {...field}   />
                          </FormControl>
                          <FormMessage />
                        </FormItem>
                      )}
                    />
                    <Button type="submit" className="w-full bg-gray-300 hover:bg-gray-500 hover:text-black" disabled={form.formState.isSubmitting}>
                      Send Message
                    </Button>
                  </form>
                </Form>
              )}
            </CardContent>
          </Card>
        </div>
      </div>
    </section>
  );
}
