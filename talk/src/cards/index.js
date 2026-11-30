// The library of cards: every file in this folder (but this one) is a card, named after its file, and any page
// can link to it with [words](card:name). A file exports the card as its default:
//
//   export default { kicker: 'Background', title: '...', slides: [{ title, blocks | cols, grid?, source? }, ...] };
//
// (components/Card.jsx says what a card can hold.)

const files = import.meta.glob(['./*.js', '!./index.js'], { eager: true, import: 'default' });

export const CARDS = Object.fromEntries(Object.entries(files).map(([path, card]) => [path.slice(2, -3), card]));
