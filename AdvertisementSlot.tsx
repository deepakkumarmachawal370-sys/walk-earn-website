
import { useEffect, useRef } from 'react';

type AdvertisementSlotProps = {
  type: 'banner' | 'native';
};

declare global {
  interface Window {
    atOptions?: {
      key: string;
      format: string;
      height: number;
      width: number;
      params: Record<string, never>;
    };
  }
}

export function AdvertisementSlot({ type }: AdvertisementSlotProps) {
  const slotRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const slot = slotRef.current;
    if (!slot) return;

    slot.replaceChildren();

    const script = document.createElement('script');
    script.setAttribute('data-cfasync', 'false');

    if (type === 'banner') {
      window.atOptions = {
        key: '23a73fdab45caefee60beea98ca96514',
        format: 'iframe',
        height: 50,
        width: 320,
        params: {},
      };

      script.src =
        'https://bicea.org/22/23a73fdab45caefee60beea98ca96514';

      slot.appendChild(script);
    } else {
      const nativeContainer = document.createElement('div');
      nativeContainer.id =
        'container-34b425a0dc19f8a2b479685d692a4f4d';

      slot.appendChild(nativeContainer);

      script.async = true;
      script.setAttribute('fetchpriority', 'high');
      script.src =
        'https://bicea.org/21/34b425a0dc19f8a2b479685d692a4f4d';

      slot.appendChild(script);
    }

    return () => {
      slot.replaceChildren();
    };
  }, [type]);

  return (
    <div
      ref={slotRef}
      className="my-6 flex min-h-[50px] w-full justify-center overflow-hidden"
      aria-label="Advertisement"
    />
  );
}
