'use client';

export default function SplitText({ text = '', as: Tag = 'h2', className = '', style = {} }) {
  const words = String(text).split(/\s+/).filter(Boolean);

  return (
    <Tag className={`dc-split-heading ${className}`.trim()} style={style}>
      {words.map((word, idx) => (
        <span
          key={`${word}-${idx}`}
          className="dc-split-word"
          style={{ animationDelay: `${idx * 55}ms` }}
        >
          {word}
          {idx < words.length - 1 ? '\u00A0' : ''}
        </span>
      ))}
    </Tag>
  );
}
