/**
 * Renders backtick-wrapped identifiers (e.g. `base.py`) as real <code> elements
 * so literal markdown backticks never leak into visible UI text.
 */
export default function InlineText({ text }) {
  if (!text) return null
  const parts = String(text).split(/(`[^`]+`)/g)
  return (
    <>
      {parts.map((part, index) => {
        if (part.startsWith('`') && part.endsWith('`') && part.length > 2) {
          return (
            <code key={index} className="inline-code">
              {part.slice(1, -1)}
            </code>
          )
        }
        return part
      })}
    </>
  )
}
