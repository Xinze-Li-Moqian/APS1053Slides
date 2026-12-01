// Each example adds topics to the same fictional earnings thesis and ends with the same conclusion.
export const analysis = [
  {
    tag: 'demand', heading: 'Orders outpace shipments',
    lead: 'Orders rose 12% this quarter.',
    detail: 'Most of the increase came from water utilities replacing older pumps. Those customers place orders months before delivery, so the new work will reach the income statement over several quarters.',
    followup: 'Shipments grew just 4%. The gap gives the factory more work for next quarter, provided customers keep their delivery dates.',
    metric: 'Order growth', value: '12%',
  },
  {
    tag: 'margins', heading: 'Overtime absorbs the price increase',
    lead: 'Gross margin held at 28%.',
    detail: 'The company charged more for each pump, but overtime on the assembly line consumed most of the extra revenue. Faster sales have yet to translate into higher profit on each shipment.',
    followup: 'Watch the next quarter for a drop in overtime hours. That would let more of the price increase reach operating profit.',
    metric: 'Gross margin', value: '28%',
  },
  {
    tag: 'cash', heading: 'Inventory ties up cash',
    lead: 'Inventory rose by two million dollars.',
    detail: 'The factory bought motors before their scheduled assembly dates to avoid a supply interruption. Cash left the business before the finished pumps could be shipped and the customers could be billed.',
    followup: 'Compare cash collections with shipments next quarter. A larger order book helps liquidity only when customers receive and pay for the equipment.',
    metric: 'Inventory increase', value: '$2m',
  },
  {
    tag: 'capacity', heading: 'Testing limits deliveries',
    lead: 'One test bench serves both assembly lines.',
    detail: 'Every finished pump must pass a pressure test before dispatch. Adding assembly workers alone would leave more pumps waiting at the same bench and would do little to shorten delivery times.',
    followup: 'A second bench is due next quarter. Its installation date matters more for near term shipments than the number of new orders.',
    metric: 'Test benches in service', value: '1',
  },
  {
    tag: 'pricing', heading: 'Contracts delay price changes',
    lead: 'Half of sales come from fixed price contracts.',
    detail: 'The pump maker can raise prices on new bids immediately. Municipal customers with existing contracts continue to pay the old price until their agreements come up for renewal.',
    followup: 'The renewal calendar gives a better guide to next quarter’s selling price than the increase printed in the latest catalogue.',
    metric: 'Fixed price sales', value: '50%',
  },
  {
    tag: 'risk', heading: 'Customers can defer delivery',
    lead: 'Two utilities still need budget approval.',
    detail: 'Both customers have placed orders but can move their delivery dates. A delay would leave finished pumps in the warehouse even if the factory meets its production schedule.',
    followup: 'Look for those approvals before treating the entire order book as next quarter’s revenue. The timing also affects when the company collects cash.',
    metric: 'Pending approvals', value: '2',
  },
  {
    tag: 'service', heading: 'Repairs bring repeat business',
    lead: 'Service revenue grew 6%.',
    detail: 'Utilities must keep the pumps they already own running while they wait for new units. The local repair crews can bill for that work without waiting for a new pump to leave the factory.',
    followup: 'Service growth should help cover fixed costs during a shipment delay. Its contribution depends on how many crews remain available.',
    metric: 'Service growth', value: '6%',
  },
  {
    tag: 'suppliers', heading: 'A second motor supplier qualifies',
    lead: 'Two suppliers now meet the motor specification.',
    detail: 'Purchasing can move some orders to the second supplier if the first falls behind. The new supplier has passed the technical checks but has yet to deliver a full production batch.',
    followup: 'Track the first batch for defects and delays before assuming that the factory can safely reduce its inventory buffer.',
    metric: 'Qualified suppliers', value: '2',
  },
  {
    tag: 'debt', heading: 'Borrowing comes due after the build',
    lead: 'The credit line matures in eighteen months.',
    detail: 'The company can draw on it while motors and unfinished pumps sit in inventory. Interest expense rises with each draw, even when the underlying customer order remains profitable.',
    followup: 'Compare the outstanding balance with customer collections after the pumps ship. A falling balance would show that the working capital build was temporary.',
    metric: 'Months to maturity', value: '18',
  },
  {
    tag: 'valuation', heading: 'The price assumes faster shipments',
    lead: 'The shares trade at fifteen times trailing earnings.',
    detail: 'A buyer at this price depends partly on the factory converting more of its orders into deliveries. The earnings estimate is sensitive to the date when the new test bench begins operating.',
    followup: 'Compare the current price with earnings under a delivery delay as well as under the planned production schedule.',
    metric: 'Trailing earnings multiple', value: '15×',
  },
];

export const conclusion = {
  tag: 'conclusion', heading: 'Hold pending the next shipment report',
  lead: 'The thesis supports a hold.',
  detail: 'Incoming orders suggest that utilities still need the pumps. The factory has yet to show that it can ship the extra units on time and release the cash it has spent on motors.',
  followup: 'Revisit the decision after the next report shows whether shipments caught up with orders and whether inventory stopped growing.',
  metric: 'Decision', value: 'Hold',
};
