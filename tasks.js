/* ============================================================
   WEEKLY TASKS (IB Business Management SL, creative projects)
   Edit this file to change the curriculum.
   Task format:  [ "Title", "Instructions", [ fields ], "IB tag" ]
   Field format: "type|Prompt"
     s = short answer   l = long answer   n = number
     i = image upload (photo, screenshot or exported design)
     u = link (Canva, Google Slides, YouTube, Drive...)
   Role keys: ceo, cfo, cmo, ops (Operations Dept), fin (Finance Dept), mkt (Marketing Dept)
   NOTE: students' answers are matched by week and question number, so do not
   reorder or delete questions after students have started.
   ============================================================ */

const ROLES = {
  ceo: { name: "CEO",                 title: "Chief Executive Officer",  reports: "Leads the whole company and oversees Operations" },
  cfo: { name: "CFO",                 title: "Chief Financial Officer",  reports: "Leads Finance" },
  cmo: { name: "CMO",                 title: "Chief Marketing Officer",  reports: "Leads Marketing" },
  ops: { name: "Operations Dept.",    title: "Operations Department",    reports: "Reports to the CEO" },
  fin: { name: "Finance Dept.",       title: "Finance Department",       reports: "Reports to the CFO" },
  mkt: { name: "Marketing Dept.",     title: "Marketing Department",     reports: "Reports to the CMO" }
};

/* Where to make things: Canva, Google Slides, Google Drawings, Google Sheets (charts),
   or draw by hand and photograph it. Then upload the image into the task. */
const MAKE = " Make it in Canva, Google Slides/Drawings, or draw it by hand and photograph it.";

const FINAL_FIELDS = ["u|Link to my final presentation slides or video (or type 'presented live')","i|Upload a photo or screenshot of my part of the final presentation","l|Choose TWO IB concepts (Change, Creativity, Ethics, Sustainability). Explain how each shaped decisions in my area. Use examples from my portfolio","l|Evaluate the biggest challenge I faced and what I learned","l|If I started again, what would I do differently and why?"];
const finalTask = r => ["Final Presentation & Reflection: " + r, "Present your section and show the best of your portfolio. Then evaluate your own work.", FINAL_FIELDS, "IB concepts: Change, Creativity, Ethics, Sustainability"];

const WEEKS = [
{ theme: "Business Entity & Objectives", goal: "Decide what kind of business this is and what it is trying to achieve.", t: {
  ceo: ["Launch Poster: Our Mission & Objectives", "Design the poster that announces the company. It must show the company name, mission statement and three SMART objectives." + MAKE, ["i|Upload your launch poster","s|Company name and the type of business entity (sole trader, partnership, private limited company...)","l|Justify the choice of business entity (liability, control, finance)","l|Explain how ONE of your objectives is strategic and ONE is tactical"], "Unit 1 · Types of business entity; Business objectives"],
  cfo: ["Start-up Needs Infographic", "Design an infographic that shows what the business must buy to open (capital expenditure) and what it will pay for to keep running (revenue expenditure), plus three financial objectives." + MAKE, ["i|Upload your infographic","l|Explain why a start-up needs finance","l|State THREE financial objectives","l|Explain how your financial objectives support the business objectives"], "Unit 3 · Introduction to finance"],
  cmo: ["Brand Mood Board", "Create a mood board that captures the brand: colours, imagery, fonts and tone. A stranger should be able to feel the personality of the company." + MAKE, ["i|Upload your mood board","l|Is the business market-orientated or product-orientated? Justify","l|Is the target market mass or niche? Explain why","s|One SMART marketing objective"], "Unit 4 · Introduction to marketing"],
  ops: ["Inputs-to-Outputs Process Poster", "Draw a clear diagram of how inputs become the finished product or service. Label inputs, processes and outputs." + MAKE, ["i|Upload your diagram","l|Does the business provide goods, services or both? Explain how operations differ for each","l|Outline THREE operational objectives (cost, quality, speed, flexibility, environmental targets)"], "Unit 5 · Role of operations management"],
  fin: ["Capital vs Revenue Chart", "List 10 expected items of spending with amounts. Classify each as capital or revenue expenditure. Show them in a chart or colour-coded table (Google Sheets works well)." , ["i|Upload a screenshot of your chart or table","n|Total capital expenditure ($)","n|Total revenue expenditure ($)","l|Define revenue, profit, capital expenditure and revenue expenditure in your own words"], "Unit 3 · Introduction to finance"],
  mkt: ["Logo, Name & Slogan", "Design the company logo and slogan. Show your best design." + MAKE, ["i|Upload your logo","l|Your top 3 names or slogans and why you chose them","l|Define market, market share and market growth. Estimate the size of your market and cite your source"], "Unit 4 · Introduction to marketing"]
}},
{ theme: "Stakeholders & External Environment", goal: "Understand who is affected by the business and what outside forces act on it.", t: {
  ceo: ["Stakeholder Map", "Design a visual map of every stakeholder. Place each on a power/interest grid and show who might conflict." + MAKE, ["i|Upload your stakeholder map","l|Explain the interests and influence of TWO stakeholders","l|Discuss a likely conflict between two stakeholders. Recommend how to resolve it"], "Unit 1 · Stakeholders"],
  cfo: ["Economy Impact Dashboard", "Create a one-page visual showing how interest rates, inflation, exchange rates and taxation could change our costs, revenue and finance. Use arrows, icons or charts." + MAKE, ["i|Upload your dashboard","l|Analyse the most serious economic risk to the business","l|Recommend one action to reduce our exposure"], "Unit 1 · External environment (STEEPLE)"],
  cmo: ["STEEPLE Wheel", "Design a wheel or poster that shows Social, Technological, Economic, Environmental, Political, Legal and Ethical factors in our market. One clear point per factor." + MAKE, ["i|Upload your STEEPLE wheel","l|Select the TWO most important factors and justify your choice"], "Unit 1 · External environment (STEEPLE)"],
  ops: ["Eco-Friendly Operations Poster", "Design a poster for staff showing three actions that cut our environmental impact. Make it persuasive." + MAKE, ["i|Upload your poster","l|Outline legal and environmental factors that affect how we operate","l|Evaluate the cost of ONE of your three actions"], "Unit 1 · External environment; Concept: Sustainability"],
  fin: ["Economy Data Snapshot", "Find 3 real pieces of data (inflation, interest rate, minimum wage...). Present them in a clean infographic with sources." + MAKE, ["i|Upload your infographic","l|List the source of each data point","l|Explain how each could change our costs or revenue"], "Unit 1 · External environment"],
  mkt: ["Competitor & SWOT Board", "Create a visual comparison of three competitors and a SWOT analysis of our business." + MAKE, ["i|Upload your board","l|Three competitors: strengths and weaknesses of each","l|Which opportunity should we prioritize? Justify"], "Unit 1 · SWOT analysis; Unit 4 · Marketing planning"]
}},
{ theme: "Market Research & Marketing Planning", goal: "Gather evidence that customers want what we plan to sell.", t: {
  ceo: ["Investor Update Video or Slide", "Make a 60-second video or a single slide that tells investors whether the research supports going ahead." , ["u|Link to your video or slide","l|Summarize the market research evidence so far","s|Decision: proceed, modify or stop?","l|Justify your decision and note limitations of the evidence"], "Unit 4 · Market research; Unit 1 · Decision making"],
  cfo: ["Revenue Potential Infographic", "Turn market data into a visual that shows our potential annual revenue." + MAKE, ["i|Upload your infographic","n|Number of potential customers","n|Expected market share (%)","n|Average annual spend per customer ($)","l|Calculate potential annual revenue. State your assumptions"], "Unit 4 · Market research; Unit 3 · Revenue"],
  cmo: ["Customer Persona Cards", "Create persona cards for two target customers: a photo or collage, a name, age, lifestyle, needs and the media they use." + MAKE, ["i|Upload your persona cards","l|Describe how you will segment the market (demographic, geographic, psychographic)","l|State the marketing objective and overall strategy","l|Primary vs. secondary research: which will you use and why?"], "Unit 4 · Marketing planning; Market research"],
  ops: ["Demand & Capacity Sketch", "Draw a diagram showing a typical week: how many customers come, and what people, equipment and space are needed to serve them." + MAKE, ["i|Upload your sketch","n|Estimated units (or customers) per week","l|What resources are needed to meet this demand?"], "Unit 5 · Operations planning"],
  fin: ["Survey Results Graphic", "Survey at least 10 people. Present the results in a chart or infographic." + MAKE, ["i|Upload your results graphic","n|Number surveyed","n|Number who would buy","l|Describe your sampling method (random, quota, convenience, snowball) and its limitations"], "Unit 4 · Market research"],
  mkt: ["Build the Survey", "Create the real survey in Google Forms with at least 6 questions (a mix of open and closed). Share the form link.", ["u|Link to your Google Form","l|Choose a sampling method and justify it","l|Outline one qualitative method (interview or focus group) and explain why it adds value"], "Unit 4 · Market research"]
}},
{ theme: "The Marketing Mix (7 Ps)", goal: "Decide product, price, place, promotion, people, process and physical evidence.", t: {
  ceo: ["7 Ps Pitch Slide", "Design one slide that shows all 7 Ps at a glance and how they fit together." + MAKE, ["i|Upload your slide","l|Is our marketing mix consistent with our business objectives? Explain","l|Which of the 7 Ps is MOST important for our business? Justify"], "Unit 4 · Marketing mix"],
  cfo: ["Price List Design", "Design the actual price list or price display customers will see. Work out contribution per unit first." + MAKE, ["i|Upload your price list","n|Selling price ($)","n|Variable cost per unit ($)","n|Contribution per unit ($)","l|Evaluate the pricing strategy chosen (cost-plus, penetration, skimming, competitive, psychological)"], "Unit 4 · Price; Unit 3 · Costs and revenues"],
  cmo: ["Create an Advertisement", "Create a print, poster or social media advertisement for the product. It must grab attention and make people want to buy." + MAKE, ["i|Upload your advertisement","s|Pricing strategy","l|Justify your promotion method and who the ad is aimed at","l|Which distribution channels (place) will you use? Justify"], "Unit 4 · Marketing mix; Promotion"],
  ops: ["Product Prototype & Customer Journey", "Sketch or build a prototype of the product (or service layout), and map the customer journey." + MAKE, ["i|Upload your prototype or journey map","l|Product life cycle: where is it and what is one extension strategy?","l|Process: the steps a customer goes through","l|Physical evidence: premises, packaging, website"], "Unit 4 · Extended marketing mix (7 Ps)"],
  fin: ["Marketing Budget Chart", "Build a pie or bar chart showing how the marketing budget is split by promotion method." + MAKE, ["i|Upload your chart","n|Total marketing budget ($)","l|Compare the budget with forecast revenue. Is it affordable?"], "Unit 4 · Promotion; Unit 3 · Costs"],
  mkt: ["Packaging & Product Mock-up", "Design the product packaging, label or product page. Show branding and your unique selling point." + MAKE, ["i|Upload your mock-up","l|Describe your product features, branding and unique selling point (USP)","l|People: how will staff interact with customers?","l|Write the ad copy or slogan that goes with it"], "Unit 4 · Product; People"]
}},
{ theme: "Operations: Methods & Location", goal: "Choose how and where the product will be made or delivered.", t: {
  ceo: ["Make-or-Buy Map", "Create an annotated map or visual of where we operate and what we make ourselves vs outsource." + MAKE, ["i|Upload your map","l|Evaluate whether to produce in-house or outsource","l|Justify the choice of location"], "Unit 5 · Operations methods; Location"],
  cfo: ["Cost Structure Visual", "Show fixed and variable costs in a chart and how unit cost falls as we grow." + MAKE, ["i|Upload your chart","n|Total fixed costs per month ($)","n|Total variable cost per unit ($)","l|Explain how economies of scale might reduce our unit costs"], "Unit 3 · Costs and revenues; Unit 5 · Economies of scale"],
  cmo: ["Quality Promise Badge", "Design a quality guarantee badge, label or customer promise card." + MAKE, ["i|Upload your badge or card","l|How do delivery speed and quality affect customer perception?","l|State the quality standards we promise customers"], "Unit 5 · Operations; Unit 4 · Marketing"],
  ops: ["Floor Plan & Production Flowchart", "Draw the floor plan or flowchart of the real production process. Mark the bottleneck." + MAKE, ["i|Upload your plan","l|Which production method suits us: job, batch, flow or mass customization? Justify","l|Location: compare two options using factors such as cost, proximity to market, labour, infrastructure. Justify your choice","l|Where is the bottleneck and how will you fix it?"], "Unit 5 · Production methods; Location"],
  fin: ["Operations Budget Sheet", "Build a monthly operations budget in Google Sheets." , ["i|Upload a screenshot of your budget","n|Total monthly operations cost ($)","l|Which three costs are largest? What could you do about them?"], "Unit 3 · Costs and revenues"],
  mkt: ["Shop or Website Mock-up", "Design the place where customers buy: a shop layout or a website home page." + MAKE, ["i|Upload your mock-up","l|How does our location and distribution affect who can buy from us?","l|Where will customers buy: shop, online, both? Justify"], "Unit 4 · Place; Unit 5 · Location"]
}},
{ theme: "People in the Business", goal: "Decide how the business is organized, led and motivated.", t: {
  ceo: ["Org Chart Poster", "Design the organization chart as a poster for the staff room, showing roles and reporting lines." + MAKE, ["i|Upload your org chart","l|Describe the structure (hierarchical or flat), chain of command and span of control, and justify","l|Which leadership style (autocratic, democratic, paternalistic, laissez-faire) will you use? Justify","l|Apply Maslow or Herzberg to explain how you will motivate staff"], "Unit 2 · Organizational structure; Leadership; Motivation"],
  cfo: ["Job Advertisement", "Create a real job advertisement for one role, including pay and benefits." + MAKE, ["i|Upload your job ad","n|Total monthly payroll ($)","l|List employees, roles and wages","l|Evaluate financial vs non-financial motivation in terms of cost"], "Unit 2 · Motivation; Unit 3 · Costs"],
  cmo: ["Team Charter Poster", "Design a team charter for the marketing team: roles, delegation, how you will work together." + MAKE, ["i|Upload your charter","l|Structure of the marketing team and who reports to whom","l|What will you delegate and why?","l|How will you motivate a creative team?"], "Unit 2 · Organizational structure; Leadership"],
  ops: ["Training Guide Page", "Design one page of the new-staff training guide." + MAKE, ["i|Upload your training page","l|Staff needed for operations and any shift pattern","l|Recruitment: internal or external? Justify"], "Unit 2 · Human resource management"],
  fin: ["Payroll Chart", "Build a chart showing wages by role and total monthly wages." + MAKE, ["i|Upload your chart","n|Total monthly wages ($)","l|How do wages affect our break-even point?"], "Unit 2 · HRM; Unit 3 · Costs"],
  mkt: ["Employee Recognition Campaign", "Design an 'Employee of the Month' poster or internal newsletter that motivates staff." + MAKE, ["i|Upload your design","l|Apply Maslow or Herzberg: which needs does this meet?","l|Communication plan inside the company (meetings, tools)"], "Unit 2 · Motivation; Communication"]
}},
{ theme: "Sources of Finance & Costs", goal: "Decide how to fund the business and where it breaks even.", t: {
  ceo: ["Funding Pitch Slide", "Design the slide you would show investors to explain how the business will be funded." + MAKE, ["i|Upload your slide","l|Evaluate internal vs external sources of finance for our business","l|Recommend a funding mix and justify"], "Unit 3 · Sources of finance"],
  cfo: ["Funding Proposal One-Pager", "Create a one-page proposal, like a pitch to investors: how much, what for, and what they get back." + MAKE, ["i|Upload your proposal","n|Amount requested ($)","l|Outline possible sources (owner capital, bank loan, overdraft, crowdfunding, retained profit, venture capital)","l|Evaluate TWO options. Consider short-term vs long-term need"], "Unit 3 · Sources of finance"],
  cmo: ["Campaign Budget Pitch", "Create a slide that asks for the marketing budget and shows the expected return." + MAKE, ["i|Upload your pitch slide","n|Requested annual marketing budget ($)","l|Allocation by method","l|Expected sales return from the spending"], "Unit 4 · Promotion; Unit 3 · Budgeting"],
  ops: ["Equipment Comparison Chart", "Design a chart comparing buying, leasing and borrowing for major equipment." + MAKE, ["i|Upload your chart","l|Recommend one option and justify"], "Unit 3 · Sources of finance"],
  fin: ["Break-Even Graph", "Draw the break-even graph: fixed costs, total costs and revenue lines. Show the margin of safety." + MAKE, ["i|Upload your graph","n|Fixed costs per month ($)","n|Selling price per unit ($)","n|Variable cost per unit ($)","n|Break-even output (units per month)","n|Margin of safety (units), compared with expected sales","l|Explain what the result means for the business"], "Unit 3 · Costs and revenues; Break-even"],
  mkt: ["Marketing Costs & Revenue Chart", "Chart your marketing costs (fixed vs variable) and expected revenue." + MAKE, ["i|Upload your chart","l|List marketing costs as fixed or variable","l|Estimate revenue streams"], "Unit 3 · Costs and revenues"]
}},
{ theme: "Final Accounts & Ratios", goal: "Measure how well the business performs financially.", t: {
  ceo: ["Annual Report Cover & Letter", "Design the cover of the annual report and write the CEO's letter to shareholders." + MAKE, ["i|Upload your cover design","l|Review the key financial results","l|Evaluate profitability and liquidity","l|Recommend improvements and justify"], "Unit 3 · Ratio analysis"],
  cfo: ["Ratio Dashboard", "Build a one-page dashboard showing the five ratios with colour-coded good/bad signals." + MAKE, ["i|Upload your dashboard","n|Gross profit margin (%)","n|Net profit margin (%)","n|ROCE (%)","n|Current ratio","n|Acid test (quick) ratio","l|Evaluate profitability and liquidity. Suggest how to improve one ratio"], "Unit 3 · Profitability and liquidity ratios"],
  cmo: ["Marketing-to-Profit Flow Diagram", "Draw a diagram showing how marketing decisions flow through to profit." + MAKE, ["i|Upload your diagram","l|How could marketing raise our gross profit margin?","l|How do marketing expenses affect net profit margin?"], "Unit 3 · Ratio analysis; Unit 4 · Marketing"],
  ops: ["Cost-Saving Poster", "Design a poster for staff that shows where we can save money without harming quality." + MAKE, ["i|Upload your poster","l|Where can operations cut costs without harming quality?","n|Estimated yearly savings ($)","l|Explain the effect on gross profit margin"], "Unit 3 · Costs; Unit 5 · Operations"],
  fin: ["Final Accounts", "Prepare the income statement and statement of financial position in Google Sheets. Make them neat." , ["i|Upload a screenshot of your income statement","i|Upload a screenshot of your statement of financial position","n|Revenue ($)","n|Cost of sales ($)","n|Gross profit ($)","n|Expenses ($)","n|Net profit ($)"], "Unit 3 · Final accounts"],
  mkt: ["Sales Dashboard", "Create a chart of projected monthly sales." + MAKE, ["i|Upload your dashboard","n|Total projected revenue ($)","l|State your assumptions"], "Unit 3 · Revenue"]
}},
{ theme: "Cash Flow & Investment Appraisal", goal: "Make sure the business never runs out of cash and invests wisely.", t: {
  ceo: ["Decision Memo with Infographic", "Create a one-page visual memo on whether to make a major investment." + MAKE, ["i|Upload your memo","l|Explain why cash flow matters for the survival of a start-up","l|Should we invest? Use payback and ARR results to justify your decision"], "Unit 3 · Cash flow; Investment appraisal"],
  cfo: ["Cash Flow Forecast Chart", "Build a six-month cash flow forecast and chart the closing balance." + MAKE, ["i|Upload your forecast and chart","l|Summarize the forecast: inflows, outflows, net cash flow","n|Lowest closing balance ($)","l|Evaluate two strategies to improve cash flow"], "Unit 3 · Cash flow forecasts"],
  cmo: ["Campaign Calendar", "Design a calendar graphic that shows when campaign spending happens and when sales come in." + MAKE, ["i|Upload your calendar","l|How would the timing of our launch campaign affect cash flow?","l|What credit terms will we offer customers and what is the effect on cash?"], "Unit 3 · Cash flow; Unit 4 · Promotion"],
  ops: ["Investment Comparison Visual", "Compare two possible investments in a clear visual." + MAKE, ["i|Upload your comparison","n|Cost of the investment you prefer ($)","l|Expected extra yearly returns","l|Which investment do you prefer? Justify"], "Unit 3 · Investment appraisal; Unit 5 · Operations"],
  fin: ["Payback Timeline Graphic", "Draw a timeline that shows when the investment pays back." + MAKE, ["i|Upload your timeline","n|Initial investment ($)","l|Annual net cash flows for 5 years","n|Payback period (years)","n|Average rate of return (%)","l|Show your work and make a recommendation"], "Unit 3 · Investment appraisal"],
  mkt: ["Campaign ROI Infographic", "Create an infographic that shows whether a campaign pays back." + MAKE, ["i|Upload your infographic","n|Campaign cost ($)","n|Extra revenue generated ($)","l|Calculate the payback and evaluate"], "Unit 3 · Investment appraisal; Unit 4 · Marketing"]
}},
{ theme: "Growth, E-commerce, Ethics & Sustainability", goal: "Plan how the business grows responsibly.", t: {
  ceo: ["Growth Roadmap & Code of Ethics", "Design a roadmap showing how we will grow, with our code of ethics at the centre." + MAKE, ["i|Upload your roadmap","l|Compare internal (organic) and external growth (merger, takeover, franchising)","l|Evaluate one growth strategy for our business","l|State TWO ethical or sustainability commitments and explain how they affect decisions"], "Unit 1 · Growth and evolution; Concepts: Ethics, Sustainability"],
  cfo: ["Ethical Finance Code", "Design a poster for the finance team: our rules for honest reporting, tax and spending." + MAKE, ["i|Upload your poster","l|Outline ethical issues in finance (honest reporting, tax, fraud)","l|How would you fund growth? Evaluate"], "Unit 3 · Finance; Concept: Ethics"],
  cmo: ["Website Landing Page Mock-up", "Design the home page of the online shop." + MAKE, ["i|Upload your landing page","l|Evaluate selling online (advantages and disadvantages)","l|Outline the social media plan","l|Ethical marketing commitments (honest advertising, data privacy)"], "Unit 4 · E-commerce; Concept: Ethics"],
  ops: ["Sustainability Campaign Poster", "Design a poster that shows our sustainable practices to customers." + MAKE, ["i|Upload your poster","l|Environmental impact of our operations","l|Outline THREE sustainable practices","l|Evaluate their cost vs. benefit"], "Unit 5 · Operations; Concept: Sustainability"],
  fin: ["Cost-Benefit Chart of Sustainability", "Chart the cost and the benefit of a sustainable choice over time." + MAKE, ["i|Upload your chart","n|Extra cost of a sustainable option ($)","n|Expected savings or extra revenue ($)","l|Calculate the payback and evaluate"], "Unit 3 · Investment appraisal; Concept: Sustainability"],
  mkt: ["Social Media Video", "Make a 15 to 30 second video for social media (Reels, TikTok style) that promotes the business honestly. Share the link.", ["u|Link to your video","i|Upload a still image or your two-week content calendar","l|Ethical issues in advertising and how we avoid them"], "Unit 4 · E-commerce; Concept: Ethics"]
}},
{ theme: "Pitch Preparation", goal: "Pull everything together into a recommendation.", t: {
  ceo: ["Pitch Deck: Opening & Close", "Build the opening and closing slides of the company pitch and write your script. Share the link.", ["u|Link to your slides","l|Opening hook","l|Make a clear recommendation and justify it using evidence from other roles","l|Call to action"], "Unit 1 · Business plan; All units"],
  cfo: ["Financial Slides", "Build the financial slides of the pitch. Share the link.", ["u|Link to your slides","l|Key numbers you will show","l|The ask: how much and what for","l|Evaluate the financial risks"], "Unit 3 · All finance topics"],
  cmo: ["Marketing Slides & Mini Ad", "Build the marketing slides and include your best advertisement. Share the link.", ["u|Link to your slides","i|Upload the best ad or campaign visual","l|Explain how the marketing supports the business objectives"], "Unit 4 · Marketing planning; Mix"],
  ops: ["Operations Slides & Demo Plan", "Build the operations slides. Plan a quick demo or visual.", ["u|Link to your slides","l|Describe your demo or visual","l|Explain how operations supports quality and cost"], "Unit 5 · Operations"],
  fin: ["Financial Appendix Pages", "Create tidy appendix pages with your key tables and calculations. Share the link.", ["u|Link to your appendix","l|List every table and calculation, and explain each in one sentence"], "Unit 3 · All finance topics"],
  mkt: ["Creative Showcase Board", "Create a single board showing the best logo, ad and campaign pieces for the presentation." + MAKE, ["i|Upload your showcase board","l|How does each piece support the pitch?"], "Unit 4 · Marketing mix"]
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
