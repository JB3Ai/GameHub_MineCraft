import React, { useEffect } from 'react';
import { serializeJsonLd } from '../../utils/seoSchema';

interface JsonLdScriptProps {
  id: string;
  data: unknown;
}

export const JsonLdScript: React.FC<JsonLdScriptProps> = ({ id, data }) => {
  useEffect(() => {
    const serialized = serializeJsonLd(data);
    let script = document.head.querySelector<HTMLScriptElement>(
      `script[type="application/ld+json"][data-schema="${id}"]`
    );

    if (!script) {
      script = document.createElement('script');
      script.type = 'application/ld+json';
      script.setAttribute('data-schema', id);
      document.head.appendChild(script);
    }

    script.textContent = serialized;

    return () => {
      script?.remove();
    };
  }, [id, data]);

  return null;
};
