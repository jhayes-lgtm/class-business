/* ============================================================
   WEEKLY TASKS (IB Business Management, SL)  —  edit this file to change the curriculum.
   Task format:  [ "Title", "Instructions", [ fields ], "IB tag" ]
   Field format: "type|Prompt"   type: s = short answer, l = long answer, n = number
   Role keys: ceo, cfo, cmo, ops (Operations Dept), fin (Finance Dept), mkt (Marketing Dept)
   NOTE: students' answers are matched by week and question number, so do not
   reorder or delete questions after students have started.
   IB tags name the unit and topic. Check them against your own copy of the guide.
   ============================================================ */

const ROLES = {
  ceo: { name: "CEO",                 title: "Chief Executive Officer",  reports: "Leads the whole company and oversees Operations" },
  cfo: { name: "CFO",                 title: "Chief Financial Officer",  reports: "Leads Finance" },
  cmo: { name: "CMO",                 title: "Chief Marketing Officer",  reports: "Leads Marketing" },
  ops: { name: "Operations Dept.",    title: "Operations Department",    reports: "Reports to the CEO" },
  fin: { name: "Finance Dept.",       title: "Finance Department",       reports: "Reports to the CFO" },
  mkt: { name: "Marketing Dept.",     title: "Marketing Department",     reports: "Reports to the CMO" }
};

/* Shared reflection tasks for the last two weeks */
const FINAL_FIELDS = ["l|Summary of the section I presented","l|Choose TWO IB concepts (Change, Creativity, Ethics, Sustainability). Explain how each shaped decisions in my area. Use examples from my portfolio","l|Evaluate the biggest challenge I faced and what I learned","l|If I started again, what would I do differently and why?"];
const finalTask = r => ["Final Presentation & Reflection: " + r, "Summarize your section of the final presentation and evaluate your own work.", FINAL_FIELDS, "IB concepts: Change, Creativity, Ethics, Sustainability"];

const WEEKS = [
{ theme: "Business Entity & Objectives", goal: "Decide what kind of business this is and what it is trying to achieve.", t: {
  ceo: ["Business Entity & Objectives", "Describe the business and set its direction. Justify your decisions.", ["s|Company name and the product/service","l|State the legal type of business entity (sole trader, partnership, private limited company, etc.) and justify the choice (liability, control, finance)","l|Mission and vision statements","l|Outline THREE SMART business objectives. Label each as strategic or tactical"], "Unit 1 · Types of business entity; Business objectives"],
  cfo: ["Financial Objectives & Needs for Finance", "Explain why the business needs money and what it must achieve financially.", ["l|Explain why the business needs finance at start-up. Give three examples each of capital and revenue expenditure","l|State THREE financial objectives (e.g. profit, cash flow, return on investment)","l|Explain how the financial objectives support the overall business objectives"], "Unit 3 · Introduction to finance"],
  cmo: ["Marketing & Business Objectives", "Show how marketing helps the business reach its objectives.", ["l|Define marketing. Explain how it supports the business objectives","l|Is the business market-orientated or product-orientated? Justify","l|Is the target market mass or niche? Explain why","s|One SMART marketing objective"], "Unit 4 · Introduction to marketing"],
  ops: ["Role of Operations", "Explain what operations will actually do.", ["l|Identify the inputs, transformation processes and outputs of the business","l|Does the business provide goods, services or both? Explain how operations differ for each","l|Outline THREE operational objectives (e.g. cost, quality, speed, flexibility, environmental targets)"], "Unit 5 · Role of operations management"],
  fin: ["Capital & Revenue Expenditure", "Classify the spending the business will make.", ["l|Define revenue, profit, capital expenditure and revenue expenditure in your own words","l|List 10 expected items of spending with amounts. Classify each as capital or revenue expenditure","n|Total capital expenditure ($)","n|Total revenue expenditure ($)"], "Unit 3 · Introduction to finance"],
  mkt: ["Market & Brand Foundations", "Define the market and brainstorm the brand.", ["l|Define market, market share and market growth","l|Estimate the size of your market and cite your source","l|10 possible names or slogans. Give your top 3 with reasons"], "Unit 4 · Introduction to marketing"]
}},
{ theme: "Stakeholders & External Environment", goal: "Understand who is affected by the business and what outside forces act on it.", t: {
  ceo: ["Stakeholder Analysis", "Identify and analyse the people with an interest in the business.", ["l|List internal and external stakeholders","l|Explain the interests and influence of TWO stakeholders","l|Discuss a likely conflict between two stakeholders. Recommend how to resolve it"], "Unit 1 · Stakeholders"],
  cfo: ["Economic Environment & Finance", "Analyse how the economy affects the finances of the business.", ["l|Analyse how interest rates, inflation, exchange rates and taxation could affect our costs, revenue and finance","l|Recommend one action to reduce our exposure to the most serious risk"], "Unit 1 · External environment (STEEPLE)"],
  cmo: ["STEEPLE for Marketing", "Examine how outside forces affect customers.", ["l|Complete a STEEPLE analysis (Social, Technological, Economic, Environmental, Political, Legal, Ethical) for our market. One point per factor","l|Select the TWO most important factors and justify your choice"], "Unit 1 · External environment (STEEPLE)"],
  ops: ["Environment & Operations", "Show how legal and environmental factors shape production.", ["l|Outline legal and environmental factors that affect how we operate (regulations, resource costs, waste)","l|Outline THREE actions to reduce our environmental impact"], "Unit 1 · External environment; Concept: Sustainability"],
  fin: ["External Data Collection", "Gather real data about the economy.", ["l|Find 3 pieces of external data (e.g. inflation, interest rate, minimum wage) and cite the source of each","l|Explain how each could change our costs or revenue"], "Unit 1 · External environment"],
  mkt: ["Competitor Scan & SWOT", "Study competitors and assess the business.", ["l|Three competitors: strengths and weaknesses of each","l|SWOT analysis of our business (at least two points per quadrant)","l|Which opportunity should we prioritize? Justify"], "Unit 1 · SWOT analysis; Unit 4 · Marketing planning"]
}},
{ theme: "Market Research & Marketing Planning", goal: "Gather evidence that customers want what we plan to sell.", t: {
  ceo: ["Evidence & Decision", "Judge whether the research supports going ahead.", ["l|Summarize the market research evidence so far","l|Evaluate whether the evidence is strong enough to proceed. Note limitations","s|Decision: proceed, modify or stop?","l|Justify your decision"], "Unit 4 · Market research; Unit 1 · Decision making"],
  cfo: ["Market Size & Revenue Potential", "Turn market data into a revenue estimate.", ["n|Number of potential customers","n|Expected market share (%)","n|Average annual spend per customer ($)","l|Calculate potential annual revenue. State your assumptions"], "Unit 4 · Market research; Unit 3 · Revenue"],
  cmo: ["Marketing Plan Outline", "Plan how you will reach the right customers.", ["l|Target market and segmentation (demographic, geographic, psychographic)","l|Marketing objectives and overall strategy","l|Primary vs. secondary research: which will you use and why?"], "Unit 4 · Marketing planning; Market research"],
  ops: ["Meeting Demand", "Estimate what operations must deliver.", ["n|Estimated units (or customers) per week","l|What resources (people, equipment, space) are needed to meet this demand?"], "Unit 5 · Operations planning"],
  fin: ["Primary Research Results", "Run a survey and report the results.", ["l|Describe your sampling method (random, quota, convenience, snowball) and its limitations","n|Number surveyed (at least 10)","n|Number who would buy","l|Summarize the results using numbers"], "Unit 4 · Market research"],
  mkt: ["Market Research Design", "Design research that gives useful answers.", ["l|Write 6 survey questions, a mix of open and closed","l|Choose a sampling method and justify it","l|Outline one qualitative method (interview or focus group) and explain why it adds value"], "Unit 4 · Market research"]
}},
{ theme: "The Marketing Mix (7 Ps)", goal: "Decide product, price, place, promotion, people, process and physical evidence.", t: {
  ceo: ["Evaluate the Marketing Mix", "Check that the mix fits the objectives and brand.", ["l|Is our marketing mix consistent with our business objectives? Explain","l|Which of the 7 Ps is MOST important for our business? Justify"], "Unit 4 · Marketing mix"],
  cfo: ["Pricing & Contribution", "Test the price against the costs.", ["n|Selling price ($)","n|Variable cost per unit ($)","n|Contribution per unit ($)","l|Evaluate the pricing strategy chosen (cost-plus, penetration, skimming, competitive, psychological)"], "Unit 4 · Price; Unit 3 · Costs and revenues"],
  cmo: ["Price, Place & Promotion", "Make the key marketing mix decisions.", ["s|Pricing strategy","l|Justify the pricing strategy","l|Promotion: which promotion methods (advertising, sales promotion, PR, social media)? Justify","l|Place: which distribution channels? Justify"], "Unit 4 · Marketing mix"],
  ops: ["Product, Process & Physical Evidence", "Design the parts of the mix that operations delivers.", ["l|Product design and where it sits in the product life cycle. Plan one extension strategy","l|Process: the steps a customer goes through","l|Physical evidence: premises, packaging, website"], "Unit 4 · Extended marketing mix (7 Ps)"],
  fin: ["Marketing Budget", "Set what can be spent on promotion.", ["l|Marketing budget by promotion type","n|Total marketing budget ($)","l|Compare the budget with forecast revenue. Is it affordable?"], "Unit 4 · Promotion; Unit 3 · Costs"],
  mkt: ["Product & People", "Define the product experience and write real marketing content.", ["l|Product features, branding and unique selling point (USP)","l|People: how will staff interact with customers?","l|Write sample ad copy or a social media post"], "Unit 4 · Product; People"]
}},
{ theme: "Operations: Methods & Location", goal: "Choose how and where the product will be made or delivered.", t: {
  ceo: ["Operations Strategy Decision", "Make the big operations decisions.", ["l|Evaluate whether to produce in-house or outsource","l|Justify the choice of location in brief"], "Unit 5 · Operations methods; Location"],
  cfo: ["Costs of Operations", "Work out fixed and variable costs and economies of scale.", ["l|List fixed and variable costs of operations","n|Total fixed costs per month ($)","n|Total variable cost per unit ($)","l|Explain how economies of scale might reduce our unit costs as we grow"], "Unit 3 · Costs and revenues; Unit 5 · Economies of scale"],
  cmo: ["Operations & the Customer", "Link delivery to what customers see.", ["l|How do delivery speed and quality affect customer perception?","l|State the quality standards we promise customers"], "Unit 5 · Operations; Unit 4 · Marketing"],
  ops: ["Production Method & Location", "Choose and justify how and where to produce.", ["l|Which production method suits us: job, batch, flow or mass customization? Justify","l|Location: compare two options using factors such as cost, proximity to market, labour, infrastructure. Justify your choice","l|Describe the production process steps and identify one possible bottleneck"], "Unit 5 · Production methods; Location"],
  fin: ["Operations Cost Budget", "Itemize the cost of running operations.", ["l|Itemized monthly operations costs","n|Total monthly operations cost ($)"], "Unit 3 · Costs and revenues"],
  mkt: ["Location & Market Access", "Link where we are to who we reach.", ["l|How does our location and distribution affect who can buy from us?","l|Where will customers buy: shop, online, both? Justify"], "Unit 4 · Place; Unit 5 · Location"]
}},
{ theme: "People in the Business", goal: "Decide how the business is organized, led and motivated.", t: {
  ceo: ["Structure, Leadership & Motivation", "Design how people work together and stay motivated.", ["l|Describe the organizational structure (hierarchical or flat). Include chain of command and span of control, and justify","l|Which leadership style (autocratic, democratic, paternalistic, laissez-faire) will you use? Justify","l|Apply one motivation theory (Maslow or Herzberg) to explain how you will motivate staff"], "Unit 2 · Organizational structure; Leadership; Motivation"],
  cfo: ["Labour Costs & Incentives", "Plan what staff will cost.", ["l|Employees, roles and wages","n|Total monthly payroll ($)","l|Evaluate financial (pay, bonus) vs non-financial (job enrichment, recognition) motivation in terms of cost"], "Unit 2 · Motivation; Unit 3 · Costs"],
  cmo: ["Marketing Team Plan", "Organize and motivate the marketing team.", ["l|Structure of the marketing team and who reports to whom","l|What will you delegate and why?","l|How will you motivate a creative team?"], "Unit 2 · Organizational structure; Leadership"],
  ops: ["Staffing Plan", "Plan the people needed to run operations.", ["l|Staff needed for operations and any shift pattern","l|Training plan","l|Recruitment: internal or external? Justify"], "Unit 2 · Human resource management"],
  fin: ["Payroll Schedule", "Build a staffing cost table.", ["l|Monthly wage table by role","n|Total monthly wages ($)","l|How do wages affect our break-even point?"], "Unit 2 · HRM; Unit 3 · Costs"],
  mkt: ["Teamwork & Communication", "Plan how the team will communicate.", ["l|Apply Maslow or Herzberg to a marketing team member. What do they need?","l|Communication plan inside the company (meetings, tools)"], "Unit 2 · Motivation; Communication"]
}},
{ theme: "Sources of Finance & Costs", goal: "Decide how to fund the business and where it breaks even.", t: {
  ceo: ["Choosing Finance", "Pick the best way to fund the business.", ["l|Evaluate internal vs external sources of finance for our business","l|Recommend a funding mix and justify"], "Unit 3 · Sources of finance"],
  cfo: ["Funding Request", "Ask for the money and justify it.", ["n|Amount requested ($)","l|Outline possible sources (owner capital, bank loan, overdraft, crowdfunding, retained profit, venture capital)","l|Evaluate TWO options. Consider short-term vs long-term need"], "Unit 3 · Sources of finance"],
  cmo: ["Marketing Budget Justification", "Justify the marketing spend.", ["n|Requested annual marketing budget ($)","l|Allocation by method","l|Expected sales return from the spending"], "Unit 4 · Promotion; Unit 3 · Budgeting"],
  ops: ["Equipment Finance", "Decide how to pay for equipment.", ["l|Compare buying, leasing and borrowing for major equipment","l|Recommend one and justify"], "Unit 3 · Sources of finance"],
  fin: ["Break-Even Analysis", "Calculate the break-even point and margin of safety.", ["n|Fixed costs per month ($)","n|Selling price per unit ($)","n|Variable cost per unit ($)","n|Break-even output (units per month)","n|Margin of safety (units), compared with expected sales","l|Show your work and explain what the result means"], "Unit 3 · Costs and revenues; Break-even"],
  mkt: ["Costs & Revenue of Marketing", "Estimate what marketing costs and earns.", ["l|List marketing costs as fixed or variable","l|Estimate revenue streams"], "Unit 3 · Costs and revenues"]
}},
{ theme: "Final Accounts & Ratios", goal: "Measure how well the business performs financially.", t: {
  ceo: ["Interpret Financial Performance", "Read the numbers and decide what to do.", ["l|Review the key financial results","l|Evaluate profitability and liquidity","l|Recommend improvements and justify"], "Unit 3 · Ratio analysis"],
  cfo: ["Ratio Analysis", "Calculate and evaluate key ratios.", ["n|Gross profit margin (%)","n|Net profit margin (%)","n|ROCE (%)","n|Current ratio","n|Acid test (quick) ratio","l|Evaluate profitability and liquidity using these ratios. Suggest how to improve one"], "Unit 3 · Profitability and liquidity ratios"],
  cmo: ["Marketing Impact on Profit", "Link marketing to the profit figures.", ["l|How could marketing raise our gross profit margin?","l|How do marketing expenses affect net profit margin?"], "Unit 3 · Ratio analysis; Unit 4 · Marketing"],
  ops: ["Cost Reduction & Profit", "Show how operations improve profit.", ["l|Where can operations cut costs without harming quality?","n|Estimated yearly savings ($)","l|Explain the effect on gross profit margin"], "Unit 3 · Costs; Unit 5 · Operations"],
  fin: ["Income Statement & Balance Sheet", "Prepare simple final accounts.", ["n|Revenue ($)","n|Cost of sales ($)","n|Gross profit ($)","n|Expenses ($)","n|Net profit ($)","l|Statement of financial position: list non-current assets, current assets, current liabilities, non-current liabilities and equity, with amounts and totals"], "Unit 3 · Final accounts"],
  mkt: ["Sales & Revenue Data", "Provide the sales numbers the accounts need.", ["l|Projected revenue by month","n|Total projected revenue ($)","l|Assumptions"], "Unit 3 · Revenue"]
}},
{ theme: "Cash Flow & Investment Appraisal", goal: "Make sure the business never runs out of cash and invests wisely.", t: {
  ceo: ["Liquidity & Investment Decision", "Decide on a major investment.", ["l|Explain why cash flow matters for the survival of a start-up","l|Should we make a major investment? Use payback and ARR results to justify your decision"], "Unit 3 · Cash flow; Investment appraisal"],
  cfo: ["Cash Flow Forecast", "Forecast the first six months.", ["l|Six-month cash flow forecast: opening balance, cash inflows, cash outflows, net cash flow, closing balance","n|Lowest closing balance ($)","l|Evaluate two strategies to improve cash flow"], "Unit 3 · Cash flow forecasts"],
  cmo: ["Campaign Timing & Cash Flow", "Show how marketing affects cash.", ["l|How would the timing of our launch campaign affect cash flow?","l|What credit terms will we offer customers and what is the effect on cash?"], "Unit 3 · Cash flow; Unit 4 · Promotion"],
  ops: ["Investment Data", "Provide the numbers for an investment.", ["n|Cost of the investment ($)","l|Expected extra yearly returns","l|Which of two investments do you prefer? Justify"], "Unit 3 · Investment appraisal; Unit 5 · Operations"],
  fin: ["Payback & ARR", "Appraise one investment.", ["n|Initial investment ($)","l|Annual net cash flows for 5 years","n|Payback period (years)","n|Average rate of return (%)","l|Show your work and make a recommendation"], "Unit 3 · Investment appraisal"],
  mkt: ["Return on Marketing Investment", "Judge whether a campaign pays back.", ["n|Campaign cost ($)","n|Extra revenue generated ($)","l|Calculate the payback and evaluate"], "Unit 3 · Investment appraisal; Unit 4 · Marketing"]
}},
{ theme: "Growth, E-commerce, Ethics & Sustainability", goal: "Plan how the business grows responsibly.", t: {
  ceo: ["Growth Strategy & Responsibility", "Decide how to grow and what values guide you.", ["l|Compare internal (organic) and external growth (merger, takeover, franchising)","l|Evaluate one growth strategy for our business","l|State TWO ethical or sustainability commitments (CSR) and explain how they affect decisions"], "Unit 1 · Growth and evolution; Concepts: Ethics, Sustainability"],
  cfo: ["Ethical Finance & Funding Growth", "Handle money honestly while growing.", ["l|Outline ethical issues in finance (honest reporting, tax, fraud)","l|How would you fund growth? Evaluate"], "Unit 3 · Finance; Concept: Ethics"],
  cmo: ["E-commerce & Digital Marketing", "Plan the online side of the business.", ["l|Evaluate selling online (advantages and disadvantages)","l|Social media plan","l|Ethical marketing commitments (honest advertising, data privacy)"], "Unit 4 · E-commerce; Concept: Ethics"],
  ops: ["Sustainable Operations", "Plan environmentally responsible operations.", ["l|Environmental impact of our operations","l|Outline THREE sustainable practices","l|Evaluate their cost vs. benefit"], "Unit 5 · Operations; Concept: Sustainability"],
  fin: ["Cost of Sustainability", "Put numbers on sustainable choices.", ["n|Extra cost of a sustainable option ($)","n|Expected savings or extra revenue ($)","l|Calculate the payback and evaluate"], "Unit 3 · Investment appraisal; Concept: Sustainability"],
  mkt: ["Digital Campaign & Ethics", "Create a digital campaign that is honest.", ["l|Two-week social media calendar","l|Ethical issues in advertising and how we avoid them"], "Unit 4 · E-commerce; Concept: Ethics"]
}},
{ theme: "Pitch Preparation", goal: "Pull everything together into a recommendation.", t: {
  ceo: ["Pitch Script & Recommendation", "Write the company pitch and recommend a course of action.", ["l|Opening hook","l|Key points you will cover","l|Make a clear recommendation and justify it using evidence from other roles","l|Call to action"], "Unit 1 · Business plan; All units"],
  cfo: ["Investor Financial Slide", "Prepare the financial case.", ["l|Key numbers and the chart or table you will show","l|The ask: how much and what for","l|Evaluate the financial risks"], "Unit 3 · All finance topics"],
  cmo: ["Marketing Slide", "Prepare the marketing case.", ["l|Slide content: target market, marketing mix, campaign","l|Visuals you will use"], "Unit 4 · Marketing planning; Mix"],
  ops: ["Operations Slide & Demo Plan", "Prepare the operations case.", ["l|Slide content: method, location, process","l|Demo or visual you will show"], "Unit 5 · Operations"],
  fin: ["Financial Appendix", "Collect the supporting numbers.", ["l|List all tables and calculations you will include","l|Explain each in one sentence"], "Unit 3 · All finance topics"],
  mkt: ["Creative Assets", "Finalize creative pieces for the presentation.", ["l|Describe the logo, ads or posts you will present","l|How does each support the pitch?"], "Unit 4 · Marketing mix"]
}},
{ theme: "Final Presentation & Reflection", goal: "Present the company and evaluate your own work.", t: {
  ceo: finalTask("CEO"), cfo: finalTask("CFO"), cmo: finalTask("CMO"),
  ops: finalTask("Operations"), fin: finalTask("Finance"), mkt: finalTask("Marketing")
}}
];

/* Company profile fields (filled in once, shared idea of the class business) */
const COMPANY_FIELDS = [
  ["name","s","Company name"],
  ["tagline","s","Tagline"],
  ["industry","s","Industry"],
  ["product","l","What do we sell? (product or service)"],
  ["customer","l","Who is our target customer?"],
  ["problem","l","What problem do we solve?"],
  ["mission","l","Mission statement"]
];

/* Show the IB unit tag inside each task's instructions (so existing pages display it). */
WEEKS.forEach(w => Object.values(w.t).forEach(t => { if (t[3]) t[1] = t[1] + " [IB: " + t[3] + "]"; }));
