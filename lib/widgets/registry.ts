export const widgets = [
 {id:'decisionforge',title:'Customer intelligence',category:'Data Engineering',description:'Explore synthetic customer segments, churn risk and lifetime value.',tag:'SIMULATOR'},
 {id:'atlas',title:'Placement readiness',category:'Artificial Intelligence',description:'Explore a transparent preparation score and personalized next steps.',tag:'SIMULATOR'},
 {id:'blocktrust',title:'Credential integrity',category:'Blockchain',description:'Hash a fictional credential and test a local ledger for tampering.',tag:'WEB CRYPTO'},
 {id:'neural-network',title:'Neural network',category:'Artificial Intelligence',description:'Adjust inputs and weights to explore forward propagation.',tag:'CALCULATION'},
 {id:'algorithms',title:'Algorithm visualizer',category:'Software Engineering',description:'Step through sorting and searching algorithms.',tag:'INTERACTIVE'},
 {id:'terminal',title:'Developer terminal',category:'Developer Tools',description:'Explore the portfolio using predefined commands.',tag:'COMMANDS'},
 {id:'architecture',title:'Architecture explorer',category:'Data Engineering',description:'Trace the conceptual flows behind the flagship projects.',tag:'EXPLORER'},
 {id:'research',title:'Vehicle damage research',category:'Research',description:'Explore a synthetic damage assessment and reported research results.',tag:'SIMULATION'},
 {id:'skills',title:'Technology connections',category:'Developer Tools',description:'Explore technologies, categories and related projects.',tag:'NETWORK'},
 {id:'github',title:'GitHub explorer',category:'Developer Tools',description:'Search and sort public repositories using live GitHub data.',tag:'LIVE DATA'}
] as const;
export type WidgetId = typeof widgets[number]['id'];
