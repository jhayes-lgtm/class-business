/* ============================================================
   WEEKLY TASKS  —  edit this file to change the curriculum.
   Each week has a theme and one task per role.
   Task format:  [ "Title", "Instructions", [ fields ] ]
   Field format: "type|Prompt"   type: s = short answer, l = long answer, n = number
   Role keys: ceo, cfo, cmo, ops (Operations Dept), fin (Finance Dept), mkt (Marketing Dept)
   ============================================================ */

const ROLES = {
  ceo: { name: "CEO",                 title: "Chief Executive Officer",  reports: "Leads the whole company and oversees Operations" },
  cfo: { name: "CFO",                 title: "Chief Financial Officer",  reports: "Leads Finance" },
  cmo: { name: "CMO",                 title: "Chief Marketing Officer",  reports: "Leads Marketing" },
  ops: { name: "Operations Dept.",    title: "Operations Department",    reports: "Reports to the CEO" },
  fin: { name: "Finance Dept.",       title: "Finance Department",       reports: "Reports to the CFO" },
  mkt: { name: "Marketing Dept.",     title: "Marketing Department",     reports: "Reports to the CMO" }
};

const WEEKS = [
{ theme: "Concept & Mission", goal: "Define what the company is and why it exists.", t: {
  ceo: ["Vision & Mission Statement", "Define the company's reason for existing and where it is headed.", ["s|Company name and tagline","l|Mission statement (2-3 sentences)","l|Vision: where will the company be in 5 years?"]],
  cfo: ["Financial Goals", "Decide what financial success looks like for the first year.", ["l|What does financial success look like in Year 1?","l|Which 3-5 financial numbers will you track?","l|Why would an investor care about this business?"]],
  cmo: ["Brand Vision", "Describe the personality and feeling of the brand.", ["s|Brand personality in three words","l|Who is the brand for, and what feeling do you want them to have?","l|Name, slogan and logo ideas"]],
  ops: ["Operations Overview", "Explain how the product or service will actually be made or delivered.", ["l|How will the product/service be made or delivered?","l|Key resources needed (people, equipment, space, materials)","l|Biggest operational challenge you can foresee"]],
  fin: ["Financial Vocabulary & Setup", "Build the financial foundation for the team.", ["l|Define revenue, expense, profit and break-even in your own words","l|List 5 types of expenses this business will have"]],
  mkt: ["Brand Brainstorm", "Generate lots of ideas before choosing the best.", ["l|10 possible company names or slogans","l|Your top 3 and why you chose them"]]
}},
{ theme: "Market & Customer", goal: "Understand who the customers are and what they need.", t: {
  ceo: ["Problem & Opportunity", "Show that there is a real problem worth solving.", ["l|What problem does our company solve?","l|What evidence shows this problem is real?","l|Why is now the right time?"]],
  cfo: ["Market Size Estimate", "Estimate how big the opportunity is in dollars.", ["n|Estimated number of potential customers","l|How did you arrive at that number?","n|Average amount a customer might spend per year ($)"]],
  cmo: ["Customer Personas", "Create a detailed picture of your ideal customers.", ["l|Persona 1: name, age, lifestyle","l|Their needs and frustrations","l|Where they spend their time and what media they use"]],
  ops: ["Customer Needs → Operations", "Translate what customers want into what operations must deliver.", ["l|Top 3 customer needs and what operations must do to meet each","n|How many customers must we serve per week?"]],
  fin: ["Market Research Data", "Collect and summarize real survey data.", ["l|Survey at least 10 people. Summarize what you learned","n|Number surveyed","n|Number who said they would buy"]],
  mkt: ["Competitor Scan", "Study who you are up against.", ["l|Three competitors: strengths and weaknesses of each","l|What gap in the market can we fill?"]]
}},
{ theme: "Product & Value Proposition", goal: "Pin down exactly what we sell and why it is better.", t: {
  ceo: ["Value Proposition", "Explain the unique value you give customers.", ["l|Describe the product/service","l|Our unique value statement (1-2 sentences)","l|Why will customers choose us over others?"]],
  cfo: ["Cost to Deliver", "Work out what it costs to make or deliver one unit.", ["n|Cost to make/deliver one unit ($)","l|List each cost component","n|Target gross margin (%)"]],
  cmo: ["Positioning Statement", "Write: For [target customer] who [need], our [product] is a [category] that [benefit], unlike [competitor].", ["l|Positioning statement","l|Our single biggest differentiator"]],
  ops: ["Process Map", "Map each step from customer order to delivery.", ["l|Steps from order to delivery, in order","l|Where could delays or errors happen?","n|Minutes needed per unit"]],
  fin: ["Unit Cost Table", "Itemize costs for a single unit.", ["l|Cost line items with dollar amounts","n|Total unit cost ($)"]],
  mkt: ["Product Messaging", "Write the words that sell the product.", ["s|Headline","l|Three benefit statements","s|Tagline"]]
}},
{ theme: "Brand & Organization", goal: "Build the identity and structure of the company.", t: {
  ceo: ["Org Chart & Hiring Plan", "Design how the company is organized.", ["l|Describe your organization structure","l|Positions to hire in Year 1","l|Three core values / culture"]],
  cfo: ["Budget Framework", "Set up the monthly budget categories.", ["l|Budget categories with monthly amounts","n|Total monthly budget ($)","l|Reasoning behind the amounts"]],
  cmo: ["Brand Identity Guide", "Define the look and voice of the brand.", ["l|Colors and fonts, and why","l|Voice and tone","l|Logo description or sketch notes"]],
  ops: ["Location & Facilities", "Decide where and how you will operate.", ["l|Where will we operate and why?","n|Monthly rent/utilities ($)","l|Equipment list"]],
  fin: ["Startup Cost Worksheet", "List everything needed to open the doors.", ["l|Itemized startup costs","n|Total startup cost ($)"]],
  mkt: ["Brand Assets", "Create the first pieces of the brand kit.", ["l|Social handle, logo concept and color palette","l|Write a sample social media post"]]
}},
{ theme: "Funding the Business", goal: "Decide how much money is needed and where it comes from.", t: {
  ceo: ["Funding Strategy", "Choose how to raise the money.", ["n|How much money do we need? ($)","l|Funding sources considered","l|Loan vs. investor: what do we give up?"]],
  cfo: ["Funding Request & Use of Funds", "Write the ask and show where each dollar goes.", ["n|Amount requested ($)","l|Breakdown of use of funds","l|How will investors/lenders get repaid?"]],
  cmo: ["Marketing Budget Proposal", "Request and justify a marketing budget.", ["n|Requested annual marketing budget ($)","l|Allocation by channel","l|Expected return on that spending"]],
  ops: ["Operations Budget Request", "Request and justify an operations budget.", ["n|Requested annual operations budget ($)","l|Biggest line items","l|Ways to save money"]],
  fin: ["Funding Comparison", "Compare ways to fund the business.", ["l|Compare a bank loan, an investor and crowdfunding","l|Total cost of each option","l|Your recommendation"]],
  mkt: ["Channel Cost Research", "Find real prices for marketing channels.", ["l|Three marketing channels and what each costs","l|Which gives the best reach per dollar?"]]
}},
{ theme: "Pricing & Revenue", goal: "Choose a price that customers accept and that makes a profit.", t: {
  ceo: ["Pricing Philosophy", "Decide the company's pricing approach.", ["s|Pricing strategy (premium, value, low-cost, etc.)","l|Why this strategy fits our brand","n|Price per unit ($)"]],
  cfo: ["Pricing & Margin Analysis", "Show profit per unit at your price.", ["n|Selling price ($)","n|Unit cost ($)","n|Profit per unit ($)","l|Explain whether the margin is healthy"]],
  cmo: ["Price & Perception", "Connect the price to the brand.", ["l|How does our price support our brand positioning?","l|Promotions or discounts plan"]],
  ops: ["Capacity & Scaling", "Figure out how much you can produce.", ["n|Maximum units per month","l|How do costs change as we grow?"]],
  fin: ["Break-Even Analysis", "Calculate how many units must be sold to cover costs.", ["n|Fixed costs per month ($)","n|Price per unit ($)","n|Variable cost per unit ($)","n|Break-even units per month","l|Show your work"]],
  mkt: ["Price Testing", "Test price with real people.", ["l|Ask 10 people about price; summarize results","n|Recommended price ($)"]]
}},
{ theme: "Marketing Strategy", goal: "Plan how customers will find out about us.", t: {
  ceo: ["SMART Goals", "Set measurable company goals.", ["l|Three SMART goals (specific, measurable, achievable, relevant, time-bound)","l|How will each be measured?"]],
  cfo: ["Marketing ROI Review", "Decide if the marketing plan is worth the money.", ["n|Expected sales from marketing ($)","n|Marketing cost ($)","l|Is it worth it? Explain"]],
  cmo: ["Marketing Plan", "Lay out the full plan to reach customers.", ["l|Channels you will use and why","l|Launch timeline","l|How will you measure success?"]],
  ops: ["Launch Fulfillment Plan", "Make sure you can handle launch demand.", ["l|Can we handle a big launch? What would we need?","l|Contingency plan if demand is higher than expected"]],
  fin: ["Marketing Spend Tracker", "Schedule and track marketing spending.", ["l|Month-by-month marketing spend schedule","n|Total marketing spend ($)"]],
  mkt: ["Campaign Creation", "Create a real piece of the campaign.", ["l|Campaign concept and ad copy","l|Two-week social media calendar"]]
}},
{ theme: "Operations & People", goal: "Plan the team, suppliers and day-to-day running of the company.", t: {
  ceo: ["Leadership & Team Plan", "Explain how you will lead the team.", ["l|How will you communicate and lead?","l|Meeting schedule","l|How will conflicts be resolved?"]],
  cfo: ["Payroll Plan", "Plan what employees will cost.", ["l|Employees, roles and wages","n|Total monthly payroll ($)"]],
  cmo: ["Customer Experience Journey", "Map the customer from first awareness to loyalty.", ["l|Stages from awareness to loyal customer","l|Ideas to keep customers coming back"]],
  ops: ["Supply Chain & Vendors", "Choose suppliers and plan for problems.", ["l|Suppliers and why you chose them","l|Backup supplier","l|Lead times and ordering schedule"]],
  fin: ["Payroll & Expense Schedule", "Build a monthly expense schedule.", ["l|Monthly expense table","n|Total monthly expenses ($)"]],
  mkt: ["Customer Feedback Plan", "Plan how you will listen to customers.", ["l|How will we collect feedback?","l|Write 5 survey questions"]]
}},
{ theme: "Financial Projections", goal: "Put numbers on the first year.", t: {
  ceo: ["Financial Review", "Decide if the numbers make the business viable.", ["l|What do the financial numbers say about viability?","l|What should we adjust?"]],
  cfo: ["12-Month Projection", "Project the first year.", ["n|Projected year revenue ($)","n|Projected year expenses ($)","n|Projected net profit ($)","l|Key assumptions"]],
  cmo: ["Sales Forecast Support", "Estimate how marketing turns into sales.", ["l|Projected customers per month by channel","l|Assumptions behind the forecast"]],
  ops: ["Cost Efficiency Review", "Find savings.", ["l|Where can we reduce costs?","n|Estimated yearly savings ($)"]],
  fin: ["Income Statement", "Build a simple income statement.", ["n|Revenue ($)","n|Cost of goods sold ($)","n|Operating expenses ($)","n|Net income ($)"]],
  mkt: ["Sales Funnel", "Show how people move from aware to buyer.", ["l|Numbers at awareness, interest and purchase stages","n|Overall conversion rate (%)"]]
}},
{ theme: "Risk & Ethics", goal: "Plan for what can go wrong and do the right thing.", t: {
  ceo: ["Risk Assessment", "Identify and plan for the biggest risks.", ["l|Top 5 risks with likelihood and impact","l|How will you reduce each risk?"]],
  cfo: ["Financial Risk & Contingency", "Test the plan under bad conditions.", ["l|What happens if revenue is 30% lower than expected?","n|Size of contingency fund ($)"]],
  cmo: ["Ethical Marketing & Reputation", "Commit to honest marketing.", ["l|Our commitments to honest advertising","l|Plan if our reputation is damaged"]],
  ops: ["Operational Risks & Sustainability", "Prepare for disruptions and responsible practices.", ["l|Operational risks (supply, safety, quality)","l|Environmental and social responsibility actions"]],
  fin: ["Sensitivity Analysis", "Compare best, expected and worst case.", ["l|Describe best, expected and worst case assumptions","n|Profit in best case ($)","n|Profit in expected case ($)","n|Profit in worst case ($)"]],
  mkt: ["Social Responsibility Campaign", "Design a campaign that does good.", ["l|Campaign idea","l|How does it connect to our brand?"]]
}},
{ theme: "Pitch Preparation", goal: "Pull everything together for the final presentation.", t: {
  ceo: ["Pitch Script", "Write the opening, middle and close of the company pitch.", ["l|Opening hook","l|Key points you will cover","l|Call to action"]],
  cfo: ["Investor Financial Slide", "Prepare the financial slide.", ["l|Key numbers and the chart/visual you will show","l|The ask: how much and what for"]],
  cmo: ["Brand & Marketing Slide", "Prepare the marketing slide content.", ["l|Slide content: brand, target market, campaign","l|Visuals you will use"]],
  ops: ["Operations Slide & Demo Plan", "Prepare the operations slide or demo.", ["l|Slide content: process, location, suppliers","l|Demo or visual you will show"]],
  fin: ["Financial Appendix", "Collect your supporting numbers.", ["l|List all tables and calculations you will include","l|Explain each in one sentence"]],
  mkt: ["Creative Assets", "Finalize creative pieces for the presentation.", ["l|Describe the logo, ads or posts you will present","l|How each supports the pitch"]]
}},
{ theme: "Final Presentation & Reflection", goal: "Present the company and reflect on your own work.", t: {
  ceo: ["Final Presentation & Reflection: CEO", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]],
  cfo: ["Final Presentation & Reflection: CFO", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]],
  cmo: ["Final Presentation & Reflection: CMO", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]],
  ops: ["Final Presentation & Reflection: Operations", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]],
  fin: ["Final Presentation & Reflection: Finance", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]],
  mkt: ["Final Presentation & Reflection: Marketing", "Summarize your presentation section and reflect.", ["l|Summary of what I presented","l|What I am most proud of","l|Biggest challenge and what I learned","l|What I would do differently"]]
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
