import { useEffect, useState } from 'react';
import { zodResolver } from '@hookform/resolvers/zod';
import { ArrowLeft, ArrowRight, Check, ImagePlus, MapPin, Sparkles, UploadCloud } from 'lucide-react';
import { useForm } from 'react-hook-form';
import { z } from 'zod';
import { Link, useNavigate } from 'react-router-dom';
import { api } from '../api';
import type { EventCategory } from '../api';
import { useAuth } from '../context/AuthContext';

const eventSchema = z.object({
  title: z.string().trim().min(4, 'Give your event a name (at least 4 characters).').max(90, 'Keep the name under 90 characters.'),
  organizer: z.string().trim().min(2, 'Add the organizer name.'),
  date: z.string().min(1, 'Choose the date of your event.'),
  startTime: z.string().min(1, 'Add a start time.'),
  endTime: z.string().min(1, 'Add an end time.'),
  category: z.enum(['Pop Culture', 'Markets', 'Music', 'Wellness', 'Technology', 'Food & Drink', 'Arts']),
  area: z.string().trim().min(2, 'Add a Bengaluru neighbourhood.'),
  venue: z.string().trim().min(3, 'Add the venue name.'),
  description: z.string().trim().min(20, 'Tell people a little more (at least 20 characters).').max(900, 'Keep the description under 900 characters.'),
  price: z.number().min(0, 'Price cannot be below zero.'),
  imageUrl: z.string().url('Use a valid image URL.').or(z.string().startsWith('/uploads/')),
});
type EventFormValues = z.infer<typeof eventSchema>;

function FieldError({ message }: { message?: string }) {
  return message ? <span className="field-error" role="alert">{message}</span> : null;
}

export function SubmitEventPage() {
  const { user } = useAuth();
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState('');
  const [success, setSuccess] = useState(false);
  const [uploading, setUploading] = useState(false);
  const [imageName, setImageName] = useState('');
  const [saving, setSaving] = useState(false);
  const [categories, setCategories] = useState<EventCategory[]>([]);
  const {
    register,
    handleSubmit,
    setValue,
    formState: { errors },
  } = useForm<EventFormValues>({
    resolver: zodResolver(eventSchema),
    defaultValues: {
      title: 'Bengaluru Design Meetup',
      organizer: user?.name ?? 'Ananya Rao',
      date: '2027-01-09',
      startTime: '10:00',
      endTime: '13:00',
      category: 'Technology',
      area: 'Koramangala',
      venue: 'The Design Barn',
      description: 'A community session on inclusive product design in Bengaluru.',
      price: 0,
      imageUrl: 'https://images.unsplash.com/photo-1531058020387-3be344556be6?auto=format&fit=crop&w=1200&q=85',
    },
  });

  useEffect(() => {
    api.listCategories().then((items) => {
      setCategories(items);
      if (items.includes('Technology')) setValue('category', 'Technology');
    }).catch(() => setCategories([]));
  }, [setValue]);

  async function onSubmit(values: EventFormValues) {
    setSaving(true);
    setSubmitError('');
    try {
      const event = await api.createEvent(values);
      setSuccess(true);
      window.setTimeout(() => navigate(`/events/${event.id}`), 1100);
    } catch (reason) {
      setSubmitError(reason instanceof Error ? reason.message : 'We could not save your event. Try again.');
    } finally {
      setSaving(false);
    }
  }

  async function handleUpload(file?: File) {
    if (!file) return;
    setUploading(true);
    setSubmitError('');
    try {
      const result = await api.uploadImage(file);
      setValue('imageUrl', result.imageUrl, { shouldValidate: true });
      setImageName(file.name);
    } catch (reason) {
      setSubmitError(reason instanceof Error ? reason.message : 'The image could not be uploaded.');
    } finally {
      setUploading(false);
    }
  }

  return (
    <main className="page-main route-view submit-page">
      <Link to="/" className="back-link"><ArrowLeft size={15} /> Back to the good stuff</Link>
      <div className="submit-intro">
        <div className="submit-intro-copy"><div className="section-kicker"><span className="kicker-line" /><Sparkles size={13} />YOUR CITY, YOUR SCENE</div><h1>Make a little <em>noise.</em></h1><p>Tell Bengaluru what you’re bringing to the table. We’ll help the right people find you.</p></div>
        <div className="submit-doodle"><Sparkles size={19} /><span>GOOD THINGS<br />START WITH<br /><strong>YOU.</strong></span></div>
      </div>
      <div className="submit-layout">
        <form className="submit-form" onSubmit={handleSubmit(onSubmit)} noValidate>
          <div className="form-section-heading"><span className="form-step">01</span><div><h2>The who & what</h2><p>Give your event a name people will remember.</p></div><span className="form-heading-icon"><Sparkles size={18} /></span></div>
          <div className="form-grid two-col">
            <label className="form-field"><span>Event name <b>*</b></span><input {...register('title')} placeholder="e.g. Bengaluru Design Meetup" aria-invalid={Boolean(errors.title)} />{errors.title ? <FieldError message={errors.title.message} /> : <small className="field-hint">Required · At least 4 characters for a publish-ready title.</small>}</label>
            <label className="form-field"><span>Organizer <b>*</b></span><input {...register('organizer')} placeholder="Who’s putting this together?" aria-invalid={Boolean(errors.organizer)} /><FieldError message={errors.organizer?.message} /></label>
          </div>
          <label className="form-field"><span>Tell us about it <b>*</b></span><textarea rows={4} {...register('description')} placeholder="What will people do, see, or take away?" aria-invalid={Boolean(errors.description)} /><div className="field-bottom"><FieldError message={errors.description?.message} /><small>Help people picture the day.</small></div></label>

          <div className="form-section-heading form-section-spaced"><span className="form-step">02</span><div><h2>When & where</h2><p>The practical bits, so people can show up.</p></div><span className="form-heading-icon"><MapPin size={18} /></span></div>
          <div className="form-grid two-col">
            <label className="form-field"><span>Date <b>*</b></span><input type="date" {...register('date')} aria-invalid={Boolean(errors.date)} /><FieldError message={errors.date?.message} /></label>
            <label className="form-field"><span>Category <b>*</b></span><select {...register('category')} aria-invalid={Boolean(errors.category)}>{categories.map((item) => <option key={item} value={item}>{item}</option>)}</select><FieldError message={errors.category?.message} /></label>
            <label className="form-field"><span>Area <b>*</b></span><input {...register('area')} placeholder="e.g. Koramangala" aria-invalid={Boolean(errors.area)} /><FieldError message={errors.area?.message} /></label>
            <label className="form-field"><span>Venue <b>*</b></span><input {...register('venue')} placeholder="Name of the place" aria-invalid={Boolean(errors.venue)} /><FieldError message={errors.venue?.message} /></label>
            <label className="form-field"><span>Starts at <b>*</b></span><input type="time" {...register('startTime')} aria-invalid={Boolean(errors.startTime)} /><FieldError message={errors.startTime?.message} /></label>
            <label className="form-field"><span>Wraps up at <b>*</b></span><input type="time" {...register('endTime')} aria-invalid={Boolean(errors.endTime)} /><FieldError message={errors.endTime?.message} /></label>
          </div>

          <div className="form-section-heading form-section-spaced"><span className="form-step">03</span><div><h2>Set the scene</h2><p>A good image makes someone stop scrolling.</p></div><span className="form-heading-icon"><ImagePlus size={18} /></span></div>
          <div className="form-grid media-fields">
            <label className="form-field"><span>Entry price (₹)</span><div className="price-input"><span>₹</span><input type="number" min="0" {...register('price', { valueAsNumber: true })} aria-invalid={Boolean(errors.price)} /></div><FieldError message={errors.price?.message} /></label>
            <div className="form-field"><span>Event image</span><label className="upload-box"><UploadCloud size={21} /><span>{uploading ? 'Uploading your image…' : imageName || 'Choose a poster or event photo'}</span><small>JPG or PNG · A link works too</small><input type="file" accept="image/png,image/jpeg,image/webp" onChange={(event) => void handleUpload(event.target.files?.[0])} /></label><input className="image-url-input" {...register('imageUrl')} placeholder="Or paste an image URL" aria-label="Event image URL" /><FieldError message={errors.imageUrl?.message} /></div>
          </div>
          <div className="form-actions">
            <span className="form-privacy">By sharing, you agree to our community guidelines.</span>
            <button type="submit" className="button button-primary publish-button" disabled={saving || uploading}>{saving ? 'Saving your event…' : success ? <>Event saved <Check size={16} /></> : <>Share your event <ArrowRight size={16} /></>}</button>
          </div>
          {submitError && <p className="form-submit-error" role="alert">{submitError}</p>}
          {success && <p className="form-submit-success" role="status">Lovely. Your event is on its way to the city feed.</p>}
        </form>
        <aside className="submit-aside">
          <div className="aside-note"><span className="aside-note-mark"><Sparkles size={19} /></span><div className="section-kicker">A LITTLE HEADS UP</div><h3>Good plans deserve good details.</h3><p>A date, a real Bengaluru location, and a few thoughtful words help the right crowd find you.</p>          <span className="aside-note-foot">WE’RE GLAD YOU’RE HERE <Sparkles size={16} /></span></div>
          <div className="aside-example"><span>YOUR COMMUNITY IS WAITING</span><div className="aside-photo"><img src="https://images.unsplash.com/photo-1511795409834-ef04bbd61622?auto=format&fit=crop&w=800&q=80" alt="Friends gathering at an outdoor event" /></div><p>Make it local. Make it yours.</p></div>
        </aside>
      </div>
    </main>
  );
}
