import { useEffect, useMemo, useRef, useState } from 'react';
import { CalendarHeart, MessageCircle, X } from 'lucide-react';
import { OCCASIONS, WHATSAPP_NUMBER, type Lang } from '../data/cafeData';

interface ReserveModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  initialOccasion?: string;
}

export function ReserveModal({
  isOpen,
  onClose,
  lang,
  initialOccasion = 'birthday',
}: ReserveModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [occasion, setOccasion] = useState(initialOccasion);
  const [guests, setGuests] = useState('6');
  const [timeSlot, setTimeSlot] = useState('7:30 PM');
  const [name, setName] = useState('');
  const [note, setNote] = useState('');

  useEffect(() => {
    setOccasion(initialOccasion);
  }, [initialOccasion]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (isOpen && !dialog.open) dialog.showModal();
    else if (!isOpen && dialog.open) dialog.close();
  }, [isOpen]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog || 'closedBy' in HTMLDialogElement.prototype) return;
    const isOutside = (e: PointerEvent) => {
      const r = dialog.getBoundingClientRect();
      return (
        e.clientX < r.left ||
        e.clientX > r.right ||
        e.clientY < r.top ||
        e.clientY > r.bottom
      );
    };
    let downOutside = false;
    const onDown = (e: PointerEvent) => {
      downOutside = isOutside(e);
    };
    const onUp = (e: PointerEvent) => {
      if (downOutside && isOutside(e)) dialog.close();
    };
    dialog.addEventListener('pointerdown', onDown);
    dialog.addEventListener('pointerup', onUp);
    return () => {
      dialog.removeEventListener('pointerdown', onDown);
      dialog.removeEventListener('pointerup', onUp);
    };
  }, []);

  const selectedOccasion =
    OCCASIONS.find((o) => o.id === occasion) ?? OCCASIONS[0];

  const message = useMemo(() => {
    const safeName = name.trim() || (lang === 'en' ? 'Guest' : 'गेस्ट');
    const safeNote = note.trim() ? `\nNote: ${note.trim()}` : '';
    return lang === 'hi'
      ? `नमस्ते मेज़ द कैफे,\nमैं टेबल/इवेंट बुक करना चाहता/चाहती हूँ:\n• नाम: ${safeName}\n• अवसर: ${selectedOccasion.hi}\n• मेहमान: ${guests} लोग\n• समय: आज/जल्द (${timeSlot})${safeNote}`
      : `Hello Maze The Cafe,\nI would like to reserve a table / celebration:\n• Name: ${safeName}\n• Occasion: ${selectedOccasion.en}\n• Guests: ${guests}\n• Preferred Time: ${timeSlot}${safeNote}`;
  }, [name, selectedOccasion, guests, timeSlot, note, lang]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  return (
    <dialog
      ref={dialogRef}
      id="reserve-modal"
      className="cafe-dialog"
      aria-labelledby="reserve-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-head">
        <div>
          <h1 id="reserve-modal-title" className="dialog-title">
            {lang === 'en' ? 'Reserve Table or Party' : 'टेबल या पार्टी बुक करें'}
          </h1>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.83rem', color: 'var(--ink-muted)' }}>
            {lang === 'en'
              ? 'Telephone Exchange Rd, Telipara · Open Daily 11 AM – 11 PM'
              : 'टेलीफोन एक्सचेंज रोड, तेलीपारा · रोज़ 11 AM – 11 PM'}
          </p>
        </div>
        <button
          type="button"
          className="icon-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close reservation dialog"
        >
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="res-name">{lang === 'en' ? 'Your Name' : 'आपका नाम'}</label>
            <input
              id="res-name"
              type="text"
              autoFocus
              placeholder={lang === 'en' ? 'e.g. Rohan Sahu' : 'जैसे: रोहन साहू'}
              value={name}
              onChange={(e) => setName(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="res-occasion">{lang === 'en' ? 'Occasion' : 'अवसर'}</label>
            <select
              id="res-occasion"
              value={occasion}
              onChange={(e) => setOccasion(e.target.value)}
            >
              {OCCASIONS.map((o) => (
                <option key={o.id} value={o.id}>
                  {o[lang]}
                </option>
              ))}
            </select>
          </div>
        </div>

        <div className="form-grid-2">
          <div className="field">
            <label htmlFor="res-guests">{lang === 'en' ? 'Guests' : 'लोगों की संख्या'}</label>
            <input
              id="res-guests"
              type="number"
              min={1}
              max={40}
              value={guests}
              onChange={(e) => setGuests(e.target.value)}
            />
          </div>
          <div className="field">
            <label htmlFor="res-time">{lang === 'en' ? 'Preferred Time' : 'पसंदीदा समय'}</label>
            <select id="res-time" value={timeSlot} onChange={(e) => setTimeSlot(e.target.value)}>
              <option value="12:30 PM">12:30 PM (Lunch)</option>
              <option value="4:30 PM">4:30 PM (Evening Coffee)</option>
              <option value="7:30 PM">7:30 PM (Dinner / Celebration)</option>
              <option value="9:00 PM">9:00 PM (Late Hangout)</option>
            </select>
          </div>
        </div>

        <div className="field">
          <label htmlFor="res-note">
            {lang === 'en' ? 'Cake / Decor / Corner Booth Request' : 'केक / डेकोर / बूथ की जानकारी'}
          </label>
          <textarea
            id="res-note"
            rows={2}
            placeholder={
              lang === 'en'
                ? 'e.g. Simple birthday table setup for 6 friends'
                : 'जैसे: 6 दोस्तों के लिए बर्थडे टेबल डेकोरेशन'
            }
            value={note}
            onChange={(e) => setNote(e.target.value)}
          />
        </div>

        <div className="wa-preview">{message}</div>

        <a
          href={whatsappUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="btn btn-whatsapp"
          style={{ width: '100%' }}
        >
          <CalendarHeart size={18} />
          <MessageCircle size={16} />
          {lang === 'en' ? 'Confirm via WhatsApp' : 'WhatsApp पर कन्फर्म करें'}
        </a>
      </div>
    </dialog>
  );
}
