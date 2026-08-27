import { zodResolver } from '@hookform/resolvers/zod';
import { Mail } from 'lucide-react';

import { Instagram, Linkedin, X } from '@/components/BrandIcons';
import { useEffect } from 'react';
import { useForm } from 'react-hook-form';
import { useSearchParams } from 'react-router-dom';
import { z } from 'zod';

import { ImagePlaceholder } from '@/components/ImagePlaceholder';
import { PageHeader } from '@/components/PageHeader';
import { SEO } from '@/components/SEO';
import { Section } from '@/components/Section';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import {
  Select,
  SelectContent,
  SelectItem,
  SelectTrigger,
  SelectValue,
} from '@/components/ui/select';
import { Textarea } from '@/components/ui/textarea';
import { toast } from '@/components/ui/use-toast';
import { CLUB, MEMBERSHIP_NOTE, TOKENS } from '@/data/club';
import { isToken } from '@/lib/utils';

/* ------------------------------------------------------------------ */
/* Form schema                                                         */
/* ------------------------------------------------------------------ */

const CATEGORIES = [
  { value: 'general', label: 'General Enquiry' },
  { value: 'sponsorship', label: 'Sponsorship and Partnerships' },
  { value: 'collaboration', label: 'Collaboration' },
  { value: 'media', label: 'Media and Press' },
] as const;

const contactSchema = z.object({
  name: z.string().trim().min(2, 'Please enter your name.'),
  email: z.string().trim().email('Please enter a valid email address.'),
  category: z.string().min(1, 'Please choose a subject area.'),
  subject: z.string().trim().min(3, 'Please enter a subject.'),
  message: z.string().trim().min(10, 'Please write a slightly longer message.'),
});

type ContactValues = z.infer<typeof contactSchema>;

/* Netlify expects the payload url encoded, exactly as a plain form would send it. */
function encode(data: Record<string, string>): string {
  return Object.keys(data)
    .map((key) => encodeURIComponent(key) + '=' + encodeURIComponent(data[key]))
    .join('&');
}

export default function Contact() {
  const [searchParams] = useSearchParams();

  const {
    register,
    handleSubmit,
    setValue,
    watch,
    reset,
    formState: { errors, isSubmitting },
  } = useForm<ContactValues>({
    resolver: zodResolver(contactSchema),
    defaultValues: {
      name: '',
      email: '',
      category: 'general',
      subject: '',
      message: '',
    },
  });

  /*
   * The Sponsors page links here as /contact?category=sponsorship, so someone
   * arriving from a partnership pitch does not have to reselect the obvious.
   */
  useEffect(() => {
    const category = searchParams.get('category');
    if (category && CATEGORIES.some((option) => option.value === category)) {
      setValue('category', category);
    }
  }, [searchParams, setValue]);

  const categoryValue = watch('category');

  const onSubmit = async (values: ContactValues) => {
    const categoryLabel =
      CATEGORIES.find((option) => option.value === values.category)?.label ??
      values.category;

    try {
      const response = await fetch('/', {
        method: 'POST',
        headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
        body: encode({
          'form-name': 'contact',
          name: values.name,
          email: values.email,
          category: categoryLabel,
          subject: values.subject,
          message: values.message,
        }),
      });

      if (!response.ok) throw new Error('Submission failed');

      toast({
        title: 'Message sent',
        description: 'Thanks for reaching out. We will get back to you shortly.',
      });
      reset();
    } catch {
      toast({
        variant: 'destructive',
        title: 'Message not sent',
        description:
          'Something went wrong. Please email us directly at ' + TOKENS.email + '.',
      });
    }
  };

  const emailResolved = !isToken(TOKENS.email);
  const instagramResolved = !isToken(TOKENS.instagramUrl);
  const linkedinResolved = !isToken(TOKENS.linkedinUrl);
  const xResolved = !isToken(TOKENS.xUrl);

  return (
    <>
      <SEO title="Contact | Grapevine" />

      <PageHeader title="Contact" subtitle="Get in touch with the Grapevine team." />

      <Section>
        {/*
          Single column through tablet, two from lg. The form is the primary
          action so it comes first in the DOM and therefore first on mobile.
        */}
        <div className="grid gap-12 lg:grid-cols-[minmax(0,1.3fr)_minmax(0,1fr)] lg:gap-16">
          {/* ------------------------------------------------------ */}
          {/* Form                                                    */}
          {/* ------------------------------------------------------ */}
          <div>
            <h2 className="font-display text-2xl font-semibold sm:text-3xl">
              Send Us a Message
            </h2>

            {/*
              NETLIFY FORMS WIRING
              A real form element with name, data-netlify and a honeypot. The
              hidden form-name input is what identifies the submission once
              JavaScript takes over the POST. The build time parser reads
              public/__forms.html rather than this file, because Netlify cannot
              see markup that React renders at runtime.
            */}
            <form
              name="contact"
              method="POST"
              data-netlify="true"
              netlify-honeypot="bot-field"
              onSubmit={handleSubmit(onSubmit)}
              className="mt-8 flex flex-col gap-5"
            >
              <input type="hidden" name="form-name" value="contact" />
              <p className="hidden">
                <label>
                  Do not fill this out if you are human: <input name="bot-field" />
                </label>
              </p>

              <div className="flex flex-col gap-2">
                <Label htmlFor="name">Name</Label>
                <Input id="name" autoComplete="name" {...register('name')} />
                {errors.name && (
                  <p className="text-sm text-destructive">{errors.name.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="email">Email</Label>
                <Input
                  id="email"
                  type="email"
                  inputMode="email"
                  autoComplete="email"
                  {...register('email')}
                />
                {errors.email && (
                  <p className="text-sm text-destructive">{errors.email.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="category">Subject Area</Label>
                {/*
                  Radix Select is not a native input, so the value is mirrored
                  into a hidden field for the Netlify payload.
                */}
                <Select
                  value={categoryValue}
                  onValueChange={(value) => setValue('category', value)}
                >
                  <SelectTrigger id="category">
                    <SelectValue placeholder="Choose a subject area" />
                  </SelectTrigger>
                  <SelectContent>
                    {CATEGORIES.map((option) => (
                      <SelectItem key={option.value} value={option.value}>
                        {option.label}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
                <input type="hidden" {...register('category')} />
                {errors.category && (
                  <p className="text-sm text-destructive">{errors.category.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="subject">Subject</Label>
                <Input id="subject" {...register('subject')} />
                {errors.subject && (
                  <p className="text-sm text-destructive">{errors.subject.message}</p>
                )}
              </div>

              <div className="flex flex-col gap-2">
                <Label htmlFor="message">Message</Label>
                <Textarea id="message" rows={6} {...register('message')} />
                {errors.message && (
                  <p className="text-sm text-destructive">{errors.message.message}</p>
                )}
              </div>

              <Button
                type="submit"
                variant="accent"
                size="lg"
                disabled={isSubmitting}
                className="w-full sm:w-auto sm:self-start"
              >
                {isSubmitting ? 'Sending' : 'Send Message'}
              </Button>
            </form>
          </div>

          {/* ------------------------------------------------------ */}
          {/* Side panel                                              */}
          {/* ------------------------------------------------------ */}
          <aside className="flex flex-col gap-10">
            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl font-semibold sm:text-2xl">
                Reach Us Directly
              </h2>
              <ul className="flex flex-col gap-3 text-sm">
                <li className="flex items-center gap-3">
                  <Mail className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {emailResolved ? (
                    <a
                      href={'mailto:' + TOKENS.email}
                      className="break-all hover:text-accent"
                    >
                      {TOKENS.email}
                    </a>
                  ) : (
                    <span className="break-all text-muted-foreground">
                      {TOKENS.email}
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Instagram
                    className="h-4 w-4 shrink-0 text-accent"
                    aria-hidden="true"
                  />
                  {instagramResolved ? (
                    <a
                      href={TOKENS.instagramUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="break-all hover:text-accent"
                    >
                      Instagram
                    </a>
                  ) : (
                    <span className="break-all text-muted-foreground">
                      {TOKENS.instagramUrl}
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <Linkedin className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {linkedinResolved ? (
                    <a
                      href={TOKENS.linkedinUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="break-all hover:text-accent"
                    >
                      LinkedIn
                    </a>
                  ) : (
                    <span className="break-all text-muted-foreground">
                      {TOKENS.linkedinUrl}
                    </span>
                  )}
                </li>
                <li className="flex items-center gap-3">
                  <X className="h-4 w-4 shrink-0 text-accent" aria-hidden="true" />
                  {xResolved ? (
                    <a
                      href={TOKENS.xUrl}
                      target="_blank"
                      rel="noreferrer noopener"
                      className="break-all hover:text-accent"
                    >
                      X
                    </a>
                  ) : (
                    <span className="break-all text-muted-foreground">
                      {TOKENS.xUrl}
                    </span>
                  )}
                </li>
              </ul>
            </div>

            <div className="flex flex-col gap-4">
              <h2 className="font-display text-xl font-semibold sm:text-2xl">Find Us</h2>
              <address className="not-italic text-sm leading-relaxed text-muted-foreground">
                {CLUB.address.map((line) => (
                  <span key={line} className="block">
                    {line}
                  </span>
                ))}
              </address>

              {/*
                MAP EMBED PLACEHOLDER
                Swap the ImagePlaceholder below for this iframe once the exact
                location is confirmed. Keep the aspect ratio wrapper so the
                embed stays responsive rather than fixed at a pixel height.

                <div className="aspect-[16/9] w-full overflow-hidden rounded-lg border border-border">
                  <iframe
                    title="Grapevine location, School of Management, NIT Rourkela"
                    src="[MAP_EMBED_URL]"
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    className="h-full w-full border-0"
                  />
                </div>
              */}
              <ImagePlaceholder
                ratio="16:9"
                label="Map embed, School of Management, NIT Rourkela"
                src={null}
                className="w-full rounded-lg"
              />
            </div>

            <div className="flex flex-col gap-3">
              <h2 className="font-display text-xl font-semibold sm:text-2xl">
                Joining Grapevine
              </h2>
              <p className="text-sm leading-relaxed text-muted-foreground">
                {MEMBERSHIP_NOTE}
              </p>
            </div>
          </aside>
        </div>
      </Section>
    </>
  );
}
