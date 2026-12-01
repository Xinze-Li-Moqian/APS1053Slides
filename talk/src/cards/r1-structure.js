import { StructureExample } from '../part2/StructureExample.jsx';

export default {
  kicker: 'Stage I',
  title: 'How does Trading-R1 score a thesis?',
  slides: [3, 6, 10].map(count => ({
    choice: `${count} sections`,
    component: StructureExample,
    props: { count },
    source: 'Illustrative outputs for a fictional pump maker. Reward rules from Xiao et al., Trading-R1 (2025), Appendix 10.',
  })),
};
