import { useCard } from './cardContext.js';

/**
 * Words in running text that open a card: <CardLink card="futurex">FutureX</CardLink>.
 * In the text of a block, [FutureX](card:futurex) does the same. A link to a card that is not given
 * is shown as plain text.
 */
export function CardLink({ card, page = 0, children }) {
  const { open, has } = useCard();
  if (!has(card)) return children;
  return (
    <button
      type="button"
      className="card-link"
      onClick={(e) => {
        e.currentTarget.blur(); // so that the arrow keys go to the card, not to this button
        open(card, page);
      }}
    >
      {children}
    </button>
  );
}
