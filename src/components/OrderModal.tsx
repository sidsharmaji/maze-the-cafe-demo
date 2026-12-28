import { useEffect, useMemo, useRef, useState } from 'react';
import { Check, Copy, MessageCircle, Minus, Plus, Trash2, X } from 'lucide-react';
import { MENU_ITEMS, WHATSAPP_NUMBER, type Lang } from '../data/cafeData';

interface OrderModalProps {
  isOpen: boolean;
  onClose: () => void;
  lang: Lang;
  cart: Record<string, number>;
  onUpdateQty: (id: string, delta: number) => void;
  onClearCart: () => void;
}

export function OrderModal({
  isOpen,
  onClose,
  lang,
  cart,
  onUpdateQty,
  onClearCart,
}: OrderModalProps) {
  const dialogRef = useRef<HTMLDialogElement>(null);
  const [orderType, setOrderType] = useState<'takeaway' | 'dine-in'>('takeaway');
  const [guestName, setGuestName] = useState('');
  const [note, setNote] = useState('');
  const [copied, setCopied] = useState(false);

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

  const itemsInCart = useMemo(
    () =>
      Object.entries(cart)
        .filter(([, qty]) => qty > 0)
        .map(([id, qty]) => {
          const item = MENU_ITEMS.find((m) => m.id === id);
          return item ? { item, qty } : null;
        })
        .filter((v): v is NonNullable<typeof v> => v !== null),
    [cart]
  );

  const knownSubtotal = useMemo(
    () =>
      itemsInCart.reduce(
        (sum, { item, qty }) => sum + (item.price ? item.price * qty : 0),
        0
      ),
    [itemsInCart]
  );

  const hasUnpricedItem = itemsInCart.some(({ item }) => item.price === null);

  const message = useMemo(() => {
    const modeLabel =
      orderType === 'takeaway'
        ? lang === 'en'
          ? 'Direct Takeaway Pickup'
          : 'डायरेक्ट टेकअवे पिकअप'
        : lang === 'en'
        ? 'Dine-In Table Pre-Order'
        : 'डाइन-इन टेबल प्री-ऑर्डर';

    const lines = itemsInCart
      .map(({ item, qty }) => {
        const priceTxt = item.price ? `₹${item.price * qty}` : lang === 'en' ? 'confirm price' : 'कीमत बताएं';
        return `• ${qty}x ${item.name[lang]} (${priceTxt})`;
      })
      .join('\n');

    const totalLine = hasUnpricedItem
      ? `${lang === 'en' ? 'Known subtotal' : 'ज्ञात कुल'}: ₹${knownSubtotal}+`
      : `${lang === 'en' ? 'Estimated subtotal' : 'अनुमानित कुल'}: ₹${knownSubtotal}`;

    const namePart = guestName.trim() ? `\nName: ${guestName.trim()}` : '';
    const notePart = note.trim() ? `\nNote: ${note.trim()}` : '';

    return lang === 'hi'
      ? `नमस्ते मेज़ द कैफे,\nमैं डायरेक्ट ऑर्डर करना चाहता/चाहती हूँ (${modeLabel}):\n${lines || '• (मेनू से आइटम चुनें)'}\n${totalLine}${namePart}${notePart}`
      : `Hello Maze The Cafe,\nDirect order request (${modeLabel}):\n${lines || '• (Add dishes from menu)'}\n${totalLine}${namePart}${notePart}`;
  }, [itemsInCart, knownSubtotal, hasUnpricedItem, orderType, guestName, note, lang]);

  const whatsappUrl = `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(message);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  return (
    <dialog
      ref={dialogRef}
      id="order-modal"
      className="cafe-dialog"
      aria-labelledby="order-modal-title"
      onClose={() => {
        if (dialogRef.current) dialogRef.current.returnValue = '';
        onClose();
      }}
      {...({ closedby: 'any' } as Record<string, string>)}
    >
      <div className="dialog-head">
        <div>
          <h1 id="order-modal-title" className="dialog-title">
            {lang === 'en' ? 'Your Direct Order Bag' : 'आपका डायरेक्ट ऑर्डर बैग'}
          </h1>
          <p style={{ margin: '0.25rem 0 0', fontSize: '0.83rem', color: 'var(--ink-muted)' }}>
            {lang === 'en'
              ? 'Zero aggregator fee · Sent straight to Telephone Exchange Rd cafe'
              : 'जीरो ऐप कमीशन · सीधे कैफे WhatsApp पर ऑर्डर'}
          </p>
        </div>
        <button
          type="button"
          className="icon-close"
          onClick={() => dialogRef.current?.close()}
          aria-label="Close order bag"
        >
          <X size={18} />
        </button>
      </div>

      <div className="dialog-body">
        {itemsInCart.length === 0 ? (
          <p style={{ margin: '0.5rem 0', color: 'var(--ink-muted)', fontSize: '0.94rem' }}>
            {lang === 'en'
              ? 'Your bag is empty. Add coffee, garlic bread, Maggi, or Asian dishes from the menu to compose your direct WhatsApp order.'
              : 'आपका बैग खाली है। डायरेक्ट WhatsApp ऑर्डर बनाने के लिए मेनू से आइटम जोड़ें।'}
          </p>
        ) : (
          <>
            <div className="cart-lines">
              {itemsInCart.map(({ item, qty }) => (
                <div key={item.id} className="cart-line">
                  <div style={{ minWidth: 0 }}>
                    <div style={{ fontWeight: 600 }}>{item.name[lang]}</div>
                    <div style={{ fontSize: '0.78rem', color: 'var(--ink-muted)' }}>
                      {item.price ? `₹${item.price} × ${qty} = ₹${item.price * qty}` : lang === 'en' ? 'Confirm price on WhatsApp' : 'WhatsApp पर कीमत कन्फर्म करें'}
                    </div>
                  </div>
                  <div className="qty-control">
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Remove one ${item.name.en}`}
                      onClick={() => onUpdateQty(item.id, -1)}
                    >
                      <Minus size={14} />
                    </button>
                    <span style={{ fontWeight: 700, minWidth: 18, textAlign: 'center', fontSize: '0.86rem' }}>
                      {qty}
                    </span>
                    <button
                      type="button"
                      className="qty-btn"
                      aria-label={`Add one ${item.name.en}`}
                      onClick={() => onUpdateQty(item.id, 1)}
                    >
                      <Plus size={14} />
                    </button>
                  </div>
                </div>
              ))}
              <div
                style={{
                  borderTop: '1px dashed var(--border-warm)',
                  paddingTop: '0.55rem',
                  display: 'flex',
                  justifyContent: 'space-between',
                  alignItems: 'center',
                  fontWeight: 700,
                }}
              >
                <span>{lang === 'en' ? 'Estimated Subtotal' : 'अनुमानित कुल'}</span>
                <span>
                  ₹{knownSubtotal}
                  {hasUnpricedItem ? '+' : ''}
                </span>
              </div>
            </div>

            <div className="form-grid-2">
              <div className="field">
                <label htmlFor="ord-type">{lang === 'en' ? 'Order Type' : 'ऑर्डर प्रकार'}</label>
                <select
                  id="ord-type"
                  value={orderType}
                  onChange={(e) => setOrderType(e.target.value as 'takeaway' | 'dine-in')}
                >
                  <option value="takeaway">
                    {lang === 'en' ? 'Takeaway Pickup' : 'टेकअवे पिकअप'}
                  </option>
                  <option value="dine-in">
                    {lang === 'en' ? 'Dine-In Pre-Order' : 'डाइन-इन प्री-ऑर्डर'}
                  </option>
                </select>
              </div>
              <div className="field">
                <label htmlFor="ord-name">{lang === 'en' ? 'Your Name' : 'आपका नाम'}</label>
                <input
                  id="ord-name"
                  type="text"
                  placeholder={lang === 'en' ? 'e.g. Ananya' : 'जैसे: अनन्या'}
                  value={guestName}
                  onChange={(e) => setGuestName(e.target.value)}
                />
              </div>
            </div>

            <div className="field">
              <label htmlFor="ord-note">
                {lang === 'en' ? 'Spice / Arrival Time Note' : 'स्पाइस या आने का समय (वैकल्पिक)'}
              </label>
              <textarea
                id="ord-note"
                rows={2}
                placeholder={
                  lang === 'en'
                    ? 'e.g. Less spicy, picking up in 20 mins'
                    : 'जैसे: कम तीखा, 20 मिनट में पिकअप'
                }
                value={note}
                onChange={(e) => setNote(e.target.value)}
              />
            </div>

            <div className="wa-preview">{message}</div>

            <div style={{ display: 'flex', flexWrap: 'wrap', gap: '0.6rem' }}>
              <a
                href={whatsappUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="btn btn-whatsapp"
                style={{ flex: '1 1 200px' }}
              >
                <MessageCircle size={18} />
                {lang === 'en' ? 'Order on WhatsApp' : 'WhatsApp पर ऑर्डर करें'}
              </a>
              <button type="button" className="btn btn-outline-dark" onClick={handleCopy}>
                {copied ? <Check size={16} /> : <Copy size={16} />}
                {copied ? 'Copied' : 'Copy'}
              </button>
              <button
                type="button"
                className="btn btn-outline-dark"
                onClick={onClearCart}
                aria-label="Clear bag"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </>
        )}
      </div>
    </dialog>
  );
}
