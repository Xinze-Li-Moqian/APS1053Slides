import { createContext, useContext } from 'react';

// The cards a page can open, and how to open them: given by <CardProvider> (Card.jsx).
export const CardContext = createContext({ open: () => {}, has: () => false });

/** `{ open(id, page = 0), close(), has(id) }` of the nearest <CardProvider>. */
export const useCard = () => useContext(CardContext);
