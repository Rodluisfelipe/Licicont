import { Fragment } from 'react';

/**
 * Texto con **negrita** y [enlaces](https://…), sin HTML crudo. Los enlaces
 * externos abren en otra pestaña.
 */
export default function InlineText({ text }: { text: string }) {
  const parts = text.split(/(\*\*[^*]+\*\*|\[[^\]]+\]\([^)\s]+\))/g).filter(Boolean);
  return (
    <>
      {parts.map((part, i) => {
        const bold = part.match(/^\*\*([^*]+)\*\*$/);
        if (bold) return <strong key={i} className="font-semibold text-primary">{bold[1]}</strong>;
        const link = part.match(/^\[([^\]]+)\]\(([^)\s]+)\)$/);
        if (link) {
          const external = /^https?:\/\//.test(link[2]);
          return (
            <a
              key={i}
              href={link[2]}
              className="font-medium text-gold-dark underline decoration-gold/40 underline-offset-2 hover:decoration-gold"
              {...(external ? { target: '_blank', rel: 'noopener noreferrer' } : {})}
            >
              {link[1]}
            </a>
          );
        }
        return <Fragment key={i}>{part}</Fragment>;
      })}
    </>
  );
}
