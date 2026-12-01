import { ClaimExample } from '../part2/ClaimExample.jsx';

export default {
  kicker: 'Stage II',
  title: 'How does Trading-R1 score a claim?',
  slides: [
    { choice: 'Quote + source', props: { initialLength: 'Standard', initialSource: true } },
    { choice: 'Quote only', props: { initialLength: 'Standard', initialSource: false } },
    { choice: 'Short opinion', props: { initialLength: 'Short', initialSource: true } },
  ].map(example => ({
    ...example,
    component: ClaimExample,
    source: 'Illustrative thesis. The pump maker, quotation, and source are fictional. Reward rules from Xiao et al., Trading-R1 (2025), Appendix 10.',
  })),
};
