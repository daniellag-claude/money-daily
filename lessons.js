// Money Daily — 90-day lesson library
// Each lesson: { day, phase, title, idea, why, habit, takeaway }
// Education only, not financial advice. South-Africa aware (rand, SARS, TFSA).

const LESSONS = [
  // ───────────────────────── PHASE 1: FOUNDATIONS (Days 1–30) ─────────────────────────
  {
    day: 1, phase: "Foundations", title: "Pay Yourself First",
    idea: "Most people save whatever is left at the end of the month, and there is almost never anything left. Flip it: the moment money comes in, move a set amount into savings or investing before you spend on anything else. You treat your future self like the most important bill you have to pay.",
    why: "Saving on purpose, first, beats hoping for leftovers. People who automate this build wealth steadily without relying on willpower at the end of a tiring month.",
    habit: "Pick one number, even 10% or just R200. Set up an automatic transfer to a separate account for the day after payday.",
    takeaway: "Save first, spend what's left. Not the other way around."
  },
  {
    day: 2, phase: "Foundations", title: "Compound Interest",
    idea: "Compound interest is when your money earns returns, and then those returns also start earning returns. R1,000 at 10% becomes R1,100 after year one. In year two you earn 10% on R1,100, not R1,000. Early on it feels slow. Later it goes almost vertical.",
    why: "This is the single most important idea in building wealth. Someone who starts at 25 can end up with far more than someone who starts at 35 and saves twice as much, purely because of time.",
    habit: "Find a free compound interest calculator. Put in a small monthly amount over 30 years at 8%. Look at the final number.",
    takeaway: "Time is the most powerful ingredient. Start now, even small."
  },
  {
    day: 3, phase: "Foundations", title: "The Emergency Fund",
    idea: "An emergency fund is easily-reachable cash, kept separate from everyday spending, that exists only for genuine emergencies: a job loss, a medical bill, a car that dies. The usual target is three to six months of essential expenses.",
    why: "Without it, the first emergency goes onto a credit card or a loan, and you pay interest for years. The emergency fund stops one bad month from becoming a debt spiral.",
    habit: "Work out one month of your essential costs (rent, food, transport, electricity). That number is your first mini-goal.",
    takeaway: "Build the safety net before you build anything else."
  },
  {
    day: 4, phase: "Foundations", title: "Where Your Money Goes (50/30/20)",
    idea: "A simple split: roughly 50% on needs (rent, food, transport), 30% on wants (eating out, fun, subscriptions), and 20% on saving and paying off debt. The exact numbers matter less than having a plan at all.",
    why: "Most people have no idea where their money goes, so it quietly leaks away. A rough framework turns spending from invisible into a decision.",
    habit: "Look at last month's statement and label each expense 'need' or 'want'. No judgement, just notice.",
    takeaway: "You can't manage money you're not looking at."
  },
  {
    day: 5, phase: "Foundations", title: "Good Debt vs Bad Debt",
    idea: "Bad debt charges high interest for things that lose value: credit cards, clothing accounts, payday loans. Good debt is low-interest borrowing that builds something of value, like a reasonable home loan or a qualification that raises your income. Compound interest, your friend when investing, becomes your enemy on debt.",
    why: "Paying 20%+ on a credit card while earning 8% on investments is going backwards. Clearing high-interest debt is often the best return you can get, guaranteed.",
    habit: "List your debts with their interest rates, highest first. The top of that list is where extra money should go.",
    takeaway: "Kill high-interest debt first. It's a guaranteed return."
  },
  {
    day: 6, phase: "Foundations", title: "Inflation: Why Cash Shrinks",
    idea: "Inflation is the slow rise in prices, which means each rand buys a little less each year. If inflation is 6% and your money earns 2% in an account, you are getting poorer in real terms, even though the number isn't shrinking.",
    why: "It explains why 'keeping it safe in the bank' isn't safe for long-term money, and why people invest at all. Your money needs to grow faster than inflation.",
    habit: "Check South Africa's current inflation rate. Then check what your savings account actually pays. Compare.",
    takeaway: "Money standing still is money going backwards."
  },
  {
    day: 7, phase: "Foundations", title: "Time in the Market + TFSA",
    idea: "For long-term wealth, most people do best by regularly investing small amounts into broad, low-cost funds (index funds) and leaving them alone for years. 'Time in the market beats timing the market.' In SA, a Tax-Free Savings Account lets you invest up to a yearly limit with zero tax on the growth.",
    why: "This is where compound interest gets put to work. Consistency and patience, not cleverness, win. The tax-free wrapper means more of your returns stay yours.",
    habit: "Read one plain-English explainer on what a TFSA is and which providers offer them. Just understand it for now.",
    takeaway: "Invest regularly, keep costs low, use tax-free wrappers, be patient."
  },
  {
    day: 8, phase: "Foundations", title: "Know Your Net Worth",
    idea: "Net worth is everything you own (cash, savings, investments, property) minus everything you owe (debts, loans, credit cards). It can be negative when you start, and that is completely normal. It is one honest number that sums up where you stand.",
    why: "It is the single best scoreboard for wealth. Income tells you what flows in; net worth tells you what you're actually keeping. Track it over time and you'll see real progress.",
    habit: "Write two columns: what you own, what you owe. Subtract. That's your net worth today. Diarise to repeat monthly.",
    takeaway: "Income is the flow. Net worth is the score."
  },
  {
    day: 9, phase: "Foundations", title: "Track Every Rand",
    idea: "For one month, record every single thing you spend, no matter how small. A note on your phone, an app, a notebook, anything. You are not budgeting yet, just gathering evidence about where your money really goes.",
    why: "Almost everyone underestimates their spending, especially on small, frequent things. You cannot fix a leak you can't see. One honest month of tracking is more useful than any advice.",
    habit: "Start a running note today. Log every purchase the moment it happens for the next 30 days.",
    takeaway: "Awareness comes before any budget."
  },
  {
    day: 10, phase: "Foundations", title: "The Pause Before You Buy",
    idea: "A need is something you genuinely require to live and function. A want is everything else, and there is nothing wrong with wants, as long as you choose them on purpose. The skill is the pause: noticing which one a purchase is before you tap your card.",
    why: "Most overspending is automatic, not deliberate. A two-second pause to ask 'need or want?' interrupts the autopilot and hands the decision back to you.",
    habit: "Today, before any non-essential purchase, pause and silently say 'need or want?'. Buy it or don't, but choose.",
    takeaway: "A moment's pause turns spending into a decision."
  },
  {
    day: 11, phase: "Foundations", title: "The Small Leaks",
    idea: "Small, regular expenses add up far more than they feel like they do. A R40 daily coffee is about R1,200 a month and over R14,000 a year. The point isn't to never enjoy anything, it's to notice which small habits are quietly large.",
    why: "Big wealth is rarely lost in one disaster; it leaks away in tiny, repeated, invisible drips. Spotting your leaks is where painless savings live.",
    habit: "Find one small recurring spend. Multiply it by how often you do it in a year. Decide if it's worth that yearly price.",
    takeaway: "Small and daily becomes large and yearly."
  },
  {
    day: 12, phase: "Foundations", title: "Automate Everything",
    idea: "Set up automatic transfers and debit orders so that saving, investing, and paying bills happen without you lifting a finger. Money moves to the right place the moment it arrives, before you can spend or forget it.",
    why: "Willpower runs out; automation never does. The less a good financial habit depends on you remembering or feeling motivated, the more reliably it builds wealth in the background.",
    habit: "Set up one automatic transfer today, to savings or investments, timed for just after payday.",
    takeaway: "Make the right thing happen automatically."
  },
  {
    day: 13, phase: "Foundations", title: "Set a SMART Money Goal",
    idea: "A good goal is Specific, Measurable, Achievable, Relevant and Time-bound. Not 'save more', but 'save R6,000 for an emergency fund by December, R500 a month'. The vaguer the goal, the less likely it happens.",
    why: "A clear target turns a wish into a plan with a deadline and a monthly number. It also tells you exactly how much to automate and lets you see when you're on or off track.",
    habit: "Write one SMART money goal today, with a rand amount, a date, and the monthly contribution it needs.",
    takeaway: "A goal without a number and a date is just a wish."
  },
  {
    day: 14, phase: "Foundations", title: "One Month Ahead",
    idea: "A powerful early milestone is getting one full month ahead: living this month on money you earned last month. You stop living payday to payday and start spending from a buffer instead of from hope.",
    why: "Living one month ahead removes the constant low-level money stress and the need for short-term debt. It is the bridge between surviving and building.",
    habit: "Open a 'buffer' account. Each month, add whatever you can toward holding one full month of expenses there.",
    takeaway: "Aim to spend last month's money, not next month's."
  },
  {
    day: 15, phase: "Foundations", title: "Sleep On Big Purchases",
    idea: "For anything non-essential above a set amount, impose a waiting period: 24 hours for medium buys, 30 days for big ones. If you still want it after the wait, and it fits your plan, buy it. Most urges fade.",
    why: "Retailers engineer urgency to bypass your thinking brain. A cooling-off period defeats impulse buying and the buyer's remorse that follows it, without making you feel deprived.",
    habit: "Pick a rand threshold (say R500). From today, anything above it waits at least 24 hours before you buy.",
    takeaway: "If it's a good buy today, it'll still be a good buy tomorrow."
  },
  {
    day: 16, phase: "Foundations", title: "Beware Lifestyle Creep",
    idea: "Lifestyle creep is when your spending rises to match every increase in income. You earn more, so you upgrade the car, the flat, the phone, and somehow still have nothing left. The raise vanishes.",
    why: "If spending always rises with income, you can earn a fortune and never build wealth. The gap between what you earn and what you spend is what actually makes you rich.",
    habit: "Next time your income rises, commit to saving at least half of the increase before you adjust your lifestyle.",
    takeaway: "A raise is only a raise if you keep some of it."
  },
  {
    day: 17, phase: "Foundations", title: "Sinking Funds",
    idea: "A sinking fund is money you set aside gradually for a known future expense: December holidays, car service, school fees, insurance excess. Instead of one painful hit, you save a little each month so the cost is already covered when it arrives.",
    why: "Most 'emergencies' aren't emergencies, they're predictable costs we failed to plan for. Sinking funds turn nasty surprises into non-events and keep you off credit.",
    habit: "List your big irregular costs for the year. Divide each by 12. Start saving that monthly amount.",
    takeaway: "Plan for the predictable, so it's never an emergency."
  },
  {
    day: 18, phase: "Foundations", title: "The Cost of Buy-Now-Pay-Later",
    idea: "Store accounts, clothing accounts, and buy-now-pay-later schemes make things feel affordable by splitting the price. But they often carry high interest and fees, and they encourage you to buy things you couldn't otherwise afford.",
    why: "These are among the most expensive ways to buy ordinary goods. They normalise debt for consumption, the exact opposite of building wealth.",
    habit: "Check the interest rate and fees on any store or BNPL account you have. If you can, pay it off and close it.",
    takeaway: "If you need to finance clothes, you can't afford them yet."
  },
  {
    day: 19, phase: "Foundations", title: "Your Credit Record",
    idea: "Your credit record is a history of how you've handled borrowing. Lenders use it to decide whether to lend to you and at what rate. Paying on time and keeping debt low builds a good record; missed payments and maxed accounts damage it.",
    why: "A good credit record means cheaper loans and easier approval when you genuinely need them, like a home loan. A bad one costs you thousands in higher interest, or locks you out entirely.",
    habit: "In SA you're entitled to a free credit report yearly (e.g. from a registered bureau). Request and check yours.",
    takeaway: "Your credit record is your financial reputation. Protect it."
  },
  {
    day: 20, phase: "Foundations", title: "Read Your Bank Statement",
    idea: "Your bank statement is a monthly story of your money. Most people never read it properly. Going through it line by line reveals forgotten subscriptions, bank fees, double charges, and spending patterns you didn't realise you had.",
    why: "Banks and businesses count on you not checking. A careful read often turns up money you can reclaim or stop leaking, every single month.",
    habit: "Read your last statement top to bottom. Highlight anything you don't recognise or had forgotten about.",
    takeaway: "Read the statement. It's full of clues."
  },
  {
    day: 21, phase: "Foundations", title: "Cancel One Subscription",
    idea: "Subscriptions are designed to be invisible: small monthly amounts that continue long after you stop using the service. Streaming, apps, gym, memberships. They quietly drain money for value you may not be getting.",
    why: "Recurring costs are wealth's slow puncture. Each one you cut saves not once, but every month forever, which compounds in your favour.",
    habit: "Find every subscription you pay. Cancel at least one you don't truly use, today.",
    takeaway: "Subscriptions are forever until you stop them."
  },
  {
    day: 22, phase: "Foundations", title: "The Bucket Method",
    idea: "Split your money into separate accounts or 'buckets' by job: one for bills, one for spending, one for savings, one for sinking funds. Each rand has a designated place, so you always know what's truly available to spend.",
    why: "One big pool of money is impossible to manage; you can't tell bill money from fun money. Buckets make your finances visible and stop you accidentally spending money that's already promised.",
    habit: "Open or nominate at least one separate account for savings, kept apart from your spending account.",
    takeaway: "Give every rand a job and a home."
  },
  {
    day: 23, phase: "Foundations", title: "Cash vs Card Psychology",
    idea: "Spending physical cash hurts a little; you watch it leave your hand. Tapping a card barely registers. Studies consistently show people spend more when paying by card or phone, because it feels less real.",
    why: "Understanding this lets you use it on purpose. For categories where you overspend, switching to cash can naturally curb it, because the pain of paying is back.",
    habit: "Pick one overspending category. For a week, pay for it only in cash and notice the difference.",
    takeaway: "The easier it is to pay, the more you'll spend."
  },
  {
    day: 24, phase: "Foundations", title: "Shop Around and Negotiate",
    idea: "Many regular costs are negotiable or beatable: insurance premiums, bank fees, phone contracts, medical aid. Companies rely on your loyalty and inertia. A few phone calls or comparisons a year can cut hundreds off your monthly costs.",
    why: "Money saved on a recurring bill is saved every month, with no extra effort after the initial call. It's some of the highest-value time you can spend.",
    habit: "Pick one recurring bill. Get one competing quote, then ask your current provider to match or beat it.",
    takeaway: "Loyalty is rarely rewarded. Ask, compare, switch."
  },
  {
    day: 25, phase: "Foundations", title: "The Discount Illusion",
    idea: "A sale feels like saving money, but buying something at 50% off you didn't need still costs you money, it doesn't save it. Retailers use 'was R1,000, now R500' framing to make spending feel like winning.",
    why: "Spending to save is a trap. The only real saving is the money that stays in your account. Sales are useful only for things you were already going to buy.",
    habit: "Next sale you're tempted by, ask: 'Would I buy this at this price if it weren't on sale?' If no, walk away.",
    takeaway: "You don't save money by spending it."
  },
  {
    day: 26, phase: "Foundations", title: "Build a Simple Budget",
    idea: "A budget is just a plan for your money before the month starts: expected income, minus planned spending, savings and debt payments, ideally landing at zero with every rand assigned. It's permission to spend, not a punishment.",
    why: "Without a plan, money disappears and you wonder where. A budget puts you in charge and reveals exactly how much you can save without guessing.",
    habit: "Using your tracking from Day 9, write a simple budget for next month. Income in, every rand given a job.",
    takeaway: "A budget is telling your money where to go."
  },
  {
    day: 27, phase: "Foundations", title: "Money and Emotions",
    idea: "We spend for feelings as much as for things: stress, boredom, celebration, low mood, social pressure. 'Retail therapy' is real, and so is the regret that follows. Noticing the emotion behind a purchase is a financial skill.",
    why: "You can't fix emotional spending with a spreadsheet. Recognising your triggers lets you find cheaper or free ways to meet the real need, which is rarely the thing in the basket.",
    habit: "Next time you feel an urge to spend, pause and name the feeling driving it. Often the urge passes once it's named.",
    takeaway: "Spend to meet needs, not to manage moods."
  },
  {
    day: 28, phase: "Foundations", title: "One In, One Out",
    idea: "A simple rule for stuff: when something new comes in, something similar goes out. Buy a new top, donate or sell an old one. It keeps clutter, and spending, in check by making you feel the trade-off.",
    why: "Endless accumulation is expensive and rarely makes us happier. This rule naturally slows impulse buying and keeps your life and budget lighter.",
    habit: "Apply 'one in, one out' to your next purchase of clothes, gadgets, or homeware.",
    takeaway: "Let something go each time something arrives."
  },
  {
    day: 29, phase: "Foundations", title: "Your Weekly Money Date",
    idea: "Set aside a short, regular time, say 20 minutes a week, to check your accounts, review spending, pay anything due, and look at your goals. Make it pleasant: a coffee, some music. It's maintenance, not punishment.",
    why: "Money problems grow in the dark. A regular check-in catches issues early, keeps you connected to your plan, and turns finance from a once-a-crisis panic into a calm routine.",
    habit: "Book a recurring 20-minute 'money date' in your calendar, starting this week.",
    takeaway: "What you check regularly, you control."
  },
  {
    day: 30, phase: "Foundations", title: "Review: Your First Month",
    idea: "You've covered the foundations: saving first, tracking, budgeting, killing bad debt, an emergency fund, and the habits that hold it all together. Now you pause and take stock of what's changed and what stuck.",
    why: "Reflection turns scattered actions into lasting habits. Noticing your wins builds momentum, and noticing what slipped tells you where to focus next.",
    habit: "Write down three things you've changed this month and one habit you want to lock in for the next 30 days.",
    takeaway: "Foundations first. You've laid yours."
  },

  // ───────────────────────── PHASE 2: GROWING & INVESTING (Days 31–60) ─────────────────────────
  {
    day: 31, phase: "Growing & Investing", title: "Assets vs Liabilities",
    idea: "An asset puts money in your pocket; a liability takes it out. Investments, rental property and a business are assets. A car, most gadgets, and consumer debt are liabilities. The wealthy steadily buy assets and let those assets pay for their wants.",
    why: "This single distinction quietly separates people who get richer from those who just look richer. Wealth is built by accumulating assets, not stuff that costs you money to own.",
    habit: "List your big possessions. Mark each as asset or liability. Notice the balance.",
    takeaway: "Buy assets. Let them pay for the liabilities."
  },
  {
    day: 32, phase: "Growing & Investing", title: "What Investing Really Is",
    idea: "Investing is putting money into something you expect to grow in value or pay you over time: shares in companies, funds, property, bonds. Unlike saving (safe, low growth), investing accepts some ups and downs in exchange for higher long-term returns.",
    why: "Saving alone rarely beats inflation, so it can't build serious wealth. Investing is how ordinary people let their money work and grow faster than they could ever save it.",
    habit: "Write one sentence on what you're investing for and how many years away it is. Purpose comes before product.",
    takeaway: "Saving protects money. Investing grows it."
  },
  {
    day: 33, phase: "Growing & Investing", title: "Risk vs Reward",
    idea: "In investing, higher potential returns come with higher risk, meaning bigger swings up and down. Lower-risk options (cash, bonds) are steadier but grow slowly. There is no high-return, no-risk option; anything promising that is a scam.",
    why: "Understanding the trade-off keeps you from two mistakes: taking wild risks chasing quick riches, and being so cautious that inflation eats your money. You match the risk to your time and goal.",
    habit: "Decide how you'd feel if an investment dropped 20% in a year. Your honest answer guides how much risk suits you.",
    takeaway: "No reward without risk. Be suspicious of anyone who says otherwise."
  },
  {
    day: 34, phase: "Growing & Investing", title: "Shares Explained",
    idea: "A share (or stock) is a tiny piece of ownership in a company. If the company grows and profits, your share can rise in value and may pay you a slice of profits called a dividend. If it struggles, your share can fall.",
    why: "Over long periods, shares have historically been one of the best ways to grow wealth ahead of inflation. Owning shares means owning a piece of real, productive businesses.",
    habit: "Pick a company you buy from often. Look up whether it's listed and what its share has done over five years.",
    takeaway: "A share is part-ownership of a real business."
  },
  {
    day: 35, phase: "Growing & Investing", title: "Bonds Explained",
    idea: "A bond is essentially a loan you give to a government or company. In return they pay you regular interest and give your money back on an agreed date. Bonds are generally steadier and lower-return than shares.",
    why: "Bonds add stability to a portfolio. When shares wobble, bonds often hold firmer, smoothing the ride. Knowing they exist helps you understand 'balanced' funds.",
    habit: "Look up the current interest rate on South African government bonds (RSA Retail Savings Bonds) for comparison.",
    takeaway: "Shares make you an owner. Bonds make you a lender."
  },
  {
    day: 36, phase: "Growing & Investing", title: "Index Funds and ETFs",
    idea: "An index fund or ETF buys a tiny slice of many companies at once, tracking a whole market (like the JSE Top 40 or a global index). One purchase gives you instant diversification, at very low cost, with no need to pick individual winners.",
    why: "For most people, low-cost index funds are the simplest, most reliable path to long-term wealth. They consistently beat the majority of expensive, actively-managed funds over time.",
    habit: "Read one beginner explainer on ETFs available in South Africa. Note one or two low-cost options to research later.",
    takeaway: "Don't find the needle. Buy the whole haystack, cheaply."
  },
  {
    day: 37, phase: "Growing & Investing", title: "Diversification",
    idea: "Don't put all your eggs in one basket. Spreading money across many companies, sectors, and even countries means one failure can't wipe you out. Diversification reduces risk without necessarily reducing your long-term return.",
    why: "Concentrated bets can win big, but they can also lose everything. Diversification is the closest thing to a free lunch in investing: lower risk for the same expected reward.",
    habit: "Check whether your money is concentrated in one place (one share, one property, one employer). Note the risk.",
    takeaway: "Spread your eggs across many baskets."
  },
  {
    day: 38, phase: "Growing & Investing", title: "Fees Matter Enormously",
    idea: "A fund charging 2% a year instead of 0.5% sounds trivial, but over decades that gap can swallow a huge chunk of your final wealth, because the fee compounds against you every year, just like returns compound for you.",
    why: "Fees are one of the few things in investing you can control. Cutting costs is a guaranteed boost to your returns, no market prediction required.",
    habit: "Find the total annual fee (TER or EAC) on any investment you hold. Anything above ~1% deserves a closer look.",
    takeaway: "Small fees, compounded for decades, cost a fortune."
  },
  {
    day: 39, phase: "Growing & Investing", title: "Active vs Passive",
    idea: "Active investing means paying a manager to pick investments and try to beat the market. Passive investing means cheaply tracking the whole market via an index fund. Most active managers fail to beat the market over the long run, after fees.",
    why: "Knowing this saves you from paying high fees for underperformance. For most people, boring passive investing quietly wins.",
    habit: "If you hold an actively-managed fund, look up how it's done versus its benchmark over five years, after fees.",
    takeaway: "Cheap and passive beats expensive and clever, usually."
  },
  {
    day: 40, phase: "Growing & Investing", title: "Rand-Cost Averaging",
    idea: "Instead of trying to invest a lump sum at the 'perfect' moment, you invest a fixed amount at regular intervals, say monthly. Sometimes prices are high, sometimes low, and it averages out. You buy more units when cheap, fewer when dear.",
    why: "It removes the stress and guesswork of timing, builds the habit of consistent investing, and protects you from putting everything in just before a dip.",
    habit: "Set up (or plan) a fixed monthly amount into an investment, the same date every month, automatically.",
    takeaway: "Invest steadily, on schedule, and ignore the timing game."
  },
  {
    day: 41, phase: "Growing & Investing", title: "The TFSA In Depth",
    idea: "South Africa's Tax-Free Savings Account lets you invest up to an annual limit (and a lifetime limit) with zero tax on growth, dividends, or withdrawals. You can hold cash, ETFs or funds inside it. Withdrawn amounts don't restore your limit, so use it for long-term growth.",
    why: "Over decades, escaping tax on compounding growth is worth a great deal. For most South Africans it's one of the best wealth-building tools available, and many waste it on low-growth cash.",
    habit: "Look up the current annual and lifetime TFSA limits, and one provider that lets you hold low-cost ETFs in it.",
    takeaway: "Use your TFSA, and use it for growth, not just cash."
  },
  {
    day: 42, phase: "Growing & Investing", title: "Retirement Annuities and Pensions",
    idea: "A retirement annuity (RA) or workplace pension lets you invest for retirement and get a tax deduction on contributions (within limits), so the taxman effectively helps fund your future. The trade-off is the money is locked away until retirement age.",
    why: "The upfront tax break plus tax-free growth makes retirement funds powerful. Employer pension matches are close to free money you shouldn't leave on the table.",
    habit: "Check if your employer offers a pension match. If so, find out how to get the full match. Read up on RAs.",
    takeaway: "Retirement funds give you a tax discount on your future."
  },
  {
    day: 43, phase: "Growing & Investing", title: "The Snowball Revisited",
    idea: "Back to compound interest, now that you can invest. The longer your money compounds, the more the later years dwarf the early ones. Most of a lifetime's investment growth happens in the final stretch, which is why starting early matters so much.",
    why: "It reframes patience as your greatest asset. The boring middle years, where little seems to happen, are exactly when the snowball is gathering the mass it needs to roll fast later.",
    habit: "In a calculator, compare investing R1,000/month for 40 years vs 20 years at 9%. See how time, not amount, dominates.",
    takeaway: "The snowball's biggest growth comes last. Stay in the game."
  },
  {
    day: 44, phase: "Growing & Investing", title: "The Rule of 72",
    idea: "A quick mental trick: divide 72 by your annual return to estimate how many years it takes money to double. At 9%, money doubles roughly every 8 years. At 6%, every 12 years. It works in reverse for inflation eroding value too.",
    why: "It makes the abstract power of compounding tangible and instant, no calculator needed, and helps you judge whether a return is meaningful or just noise.",
    habit: "Use the Rule of 72 on your savings rate and on inflation. Compare how fast each doubles or halves your money.",
    takeaway: "72 ÷ return = years to double."
  },
  {
    day: 45, phase: "Growing & Investing", title: "Match Money to Time",
    idea: "Money you need soon (within 1–3 years) should be safe and accessible, like cash or a money-market account. Money you won't touch for 10+ years can handle the swings of shares for higher growth. Your time horizon sets the right level of risk.",
    why: "Putting short-term money in volatile investments risks being forced to sell at a low. Putting long-term money in cash guarantees inflation slowly erodes it. Matching avoids both errors.",
    habit: "For each savings goal, note its time horizon. Short-term: keep safe. Long-term: let it grow.",
    takeaway: "Short-term money stays safe. Long-term money grows."
  },
  {
    day: 46, phase: "Growing & Investing", title: "Liquidity",
    idea: "Liquidity is how quickly you can turn something into cash without losing value. A savings account is highly liquid; property is not, it can take months to sell. Some investments lock your money away for set periods.",
    why: "You need enough liquid money for emergencies and near-term needs, while accepting that less-liquid assets like property or retirement funds often grow more. Balancing the two keeps you both safe and growing.",
    habit: "Check how fast you could access cash in a real emergency. Make sure your emergency fund stays highly liquid.",
    takeaway: "Keep enough you can reach fast, grow the rest."
  },
  {
    day: 47, phase: "Growing & Investing", title: "Emergency Fund Before Investing",
    idea: "Build (or nearly build) your emergency fund before you start serious investing. Without a cash buffer, the first emergency forces you to sell investments at the worst time or fall back into debt, undoing your progress.",
    why: "The emergency fund is what lets your investments stay invested through bad times. It's the shock absorber that makes long-term investing possible.",
    habit: "Confirm your emergency fund is on track. If it's thin, prioritise topping it up before increasing investments.",
    takeaway: "Cash cushion first, then invest with confidence."
  },
  {
    day: 48, phase: "Growing & Investing", title: "The Money Priority Ladder",
    idea: "A sensible order for spare money: 1) cover essentials, 2) any employer pension match, 3) high-interest debt, 4) emergency fund, 5) tax-advantaged investing (TFSA, RA), 6) other investing. Roughly top to bottom, though some overlap.",
    why: "When you don't know where the next rand should go, a default order stops you agonising and makes sure the highest-value moves happen first.",
    habit: "Map your own money to this ladder. Find the lowest rung you haven't yet handled, and focus there.",
    takeaway: "When unsure where money goes, follow the ladder."
  },
  {
    day: 49, phase: "Growing & Investing", title: "Don't Time the Market",
    idea: "Trying to buy at the bottom and sell at the top sounds smart but almost nobody does it consistently, including professionals. Missing just a handful of the market's best days, which often come right after the worst, can wreck long-term returns.",
    why: "Time in the market beats timing the market. Staying invested through the scary periods is what captures the recovery and the long-term growth.",
    habit: "Decide now that you will keep investing on schedule regardless of headlines. Write it down as a rule for future-you.",
    takeaway: "Don't try to time it. Just stay in it."
  },
  {
    day: 50, phase: "Growing & Investing", title: "Volatility Is Normal",
    idea: "Markets go up and down, sometimes sharply. A 10% drop happens often; bigger crashes happen every so often and always have. Volatility is the price of admission for the higher returns shares offer, not a sign something is broken.",
    why: "Most investing damage is self-inflicted: panic-selling in a crash locks in losses. Expecting volatility lets you sit tight, or even keep buying, while others panic.",
    habit: "Look at a long-term chart of a global index. Notice how every crash, in hindsight, was a blip on the way up.",
    takeaway: "Drops are normal. Panic-selling is the real risk."
  },
  {
    day: 51, phase: "Growing & Investing", title: "Reinvest Your Returns",
    idea: "When investments pay dividends or interest, you can take the cash or reinvest it to buy more. Reinvesting feeds the compounding machine: your returns earn their own returns, dramatically boosting long-term growth.",
    why: "A large share of the stock market's historical wealth comes from reinvested dividends, not just rising prices. Spending the income instead quietly halves your long-term result.",
    habit: "Check whether your investments reinvest dividends automatically. If they don't, set it up where you can.",
    takeaway: "Reinvest returns to feed the snowball."
  },
  {
    day: 52, phase: "Growing & Investing", title: "Beating Inflation",
    idea: "To grow real wealth, your money must outpace inflation. Cash usually doesn't. Historically, shares, property, and inflation-linked bonds have tended to beat it over long periods, which is why long-term wealth lives mostly in those, not in a savings account.",
    why: "It connects back to Day 6: keeping everything 'safe' guarantees slow loss. Some growth assets are necessary just to stand still in real terms, let alone get ahead.",
    habit: "Estimate your long-term money's real return: its growth rate minus inflation. Is it actually getting ahead?",
    takeaway: "If it doesn't beat inflation, it isn't really growing."
  },
  {
    day: 53, phase: "Growing & Investing", title: "Property as an Investment",
    idea: "Property can build wealth through rental income and rising value, and a bonded home is a form of forced saving. But it's costly to buy and sell, illiquid, needs maintenance, and isn't the guaranteed winner people assume. It's one tool, not a magic one.",
    why: "Many South Africans pour everything into property and ignore cheaper, more flexible options. Understanding its real pros and cons lets you decide if and how it fits, rather than following the herd.",
    habit: "If you own or want property, list its true costs: rates, levies, maintenance, insurance, transfer fees. Be honest.",
    takeaway: "Property is a real asset, not an automatic jackpot."
  },
  {
    day: 54, phase: "Growing & Investing", title: "Speculation and Hype",
    idea: "Crypto, individual hot stocks, gold, collectibles: these can soar or crash and are driven heavily by sentiment and hype. They're speculation, not the steady core of a wealth plan. If you dabble, use only money you can afford to lose entirely.",
    why: "Fortunes are lost chasing the next big thing, especially when fear of missing out takes over. Keeping speculation small and separate protects the serious, boring wealth you're building.",
    habit: "Decide a hard limit (say, no more than 5–10% of investments) for any speculative bets, and stick to it.",
    takeaway: "Speculate small, if at all. Keep the core boring."
  },
  {
    day: 55, phase: "Growing & Investing", title: "Real Returns and Honest Numbers",
    idea: "A 'nominal' return is the headline number; the 'real' return is what's left after inflation, and after fees and tax it's what you actually keep. A 12% return with 6% inflation is really about 6% of true growth, less once costs bite.",
    why: "Headline returns flatter and mislead. Thinking in real, after-cost terms keeps your expectations honest and helps you compare options fairly.",
    habit: "For any return you're quoted or earning, subtract inflation and fees in your head to see the real number.",
    takeaway: "Judge returns after inflation, fees and tax."
  },
  {
    day: 56, phase: "Growing & Investing", title: "Get-Rich-Quick Is a Trap",
    idea: "Schemes promising guaranteed high returns, doubling your money fast, or 'secret' systems are almost always scams or gambling. Real wealth-building is slow, boring and reliable. If it sounds too good to be true, it is.",
    why: "The desire to skip the slow path is exactly what fraudsters and gamblers exploit. Recognising the pattern protects both your money and your peace of mind.",
    habit: "Adopt one rule: any 'opportunity' promising guaranteed or unusually high returns gets an automatic no.",
    takeaway: "Wealth is built slowly. Quick riches are usually a trap."
  },
  {
    day: 57, phase: "Growing & Investing", title: "Easy Investing Platforms",
    idea: "You no longer need a broker in a suit. Low-cost local platforms and apps let you open an account, buy ETFs, and start a TFSA with small amounts, often from a phone. The barrier to investing has never been lower.",
    why: "Many people think investing is only for the wealthy or complicated. Knowing how accessible and cheap it now is removes the main excuse not to start.",
    habit: "Research two beginner-friendly South African investing platforms. Compare their fees and minimums.",
    takeaway: "Starting to invest is now cheap, small, and simple."
  },
  {
    day: 58, phase: "Growing & Investing", title: "How Much to Retire",
    idea: "A rough guide: you need savings of roughly 20–25 times your annual expenses to retire, so that drawing about 4% a year can fund you. It sounds enormous, but decades of compounding contributions get you there.",
    why: "A target, even a rough one, turns 'retirement' from a vague fear into a number you can plan toward and track, and shows why starting early and investing for growth matters so much.",
    habit: "Estimate your annual expenses, multiply by 25. That ballpark is your retirement target to aim toward.",
    takeaway: "Aim for roughly 25× your yearly spending."
  },
  {
    day: 59, phase: "Growing & Investing", title: "Pay Off Debt or Invest?",
    idea: "Compare the numbers: if a debt charges more interest than you'd reliably earn investing (e.g. 20% credit card vs ~9% expected returns), pay the debt first, it's a guaranteed 'return'. For low-interest debt, investing alongside can make sense.",
    why: "This is one of the most common money dilemmas. A simple interest-rate comparison usually answers it and stops you from investing while bleeding money to expensive debt.",
    habit: "Compare your debts' interest rates to a realistic investment return. Attack anything higher than that return first.",
    takeaway: "Beat your highest interest rate, wherever it lives."
  },
  {
    day: 60, phase: "Growing & Investing", title: "Review: Your Money Machine",
    idea: "You now understand how to make money work: assets over liabilities, low-cost diversified investing, the power of tax wrappers, and the patience to let compounding do the heavy lifting. The machine is taking shape.",
    why: "Knowing the parts is good; seeing how they fit together is what gives you confidence to act. Reviewing cements the mental model you'll use for decades.",
    habit: "Write your own one-paragraph investing plan: what you invest in, how much, how often, and why. Keep it simple.",
    takeaway: "A simple plan, followed for years, beats a clever one abandoned."
  },

  // ───────────────────────── PHASE 3: BUILDING WEALTH (Days 61–90) ─────────────────────────
  {
    day: 61, phase: "Building Wealth", title: "Widen the Gap",
    idea: "Wealth grows from the gap between what you earn and what you spend, then investing that gap. You can widen it from both sides: spend less, or earn more. There's a limit to cutting costs, but far less limit to growing income.",
    why: "Many people focus only on frugality and hit a floor. Pairing sensible spending with rising income is what accelerates wealth-building beyond a certain point.",
    habit: "Note your current monthly gap (income minus spending). Set a target to widen it, from either side, this quarter.",
    takeaway: "Mind the gap, then grow it from both ends."
  },
  {
    day: 62, phase: "Building Wealth", title: "Grow Your Income",
    idea: "Your earning power is usually your biggest financial asset. Skills, qualifications, performance, and negotiating your salary often move the needle more than any budgeting tweak. A successful raise compounds across your whole career.",
    why: "A R2,000/month raise, invested, can be worth a fortune over a career. Yet many never ask, or never invest in the skills that justify it. Income growth is wealth-building's accelerator.",
    habit: "Identify one skill or step that could raise your earning power, and one concrete action toward it this month.",
    takeaway: "Your biggest asset is your ability to earn."
  },
  {
    day: 63, phase: "Building Wealth", title: "Side Income",
    idea: "A side hustle or freelance skill creates extra income separate from your job, money you can throw straight at debt or investments. It also builds skills and resilience if your main income ever wobbles.",
    why: "Even a modest extra stream, fully saved or invested, can dramatically speed up your goals, because it's money you weren't relying on for living costs.",
    habit: "Brainstorm three skills or assets you could earn from on the side. Pick the most realistic one to explore.",
    takeaway: "Extra income, fully invested, is rocket fuel."
  },
  {
    day: 64, phase: "Building Wealth", title: "Multiple Income Streams",
    idea: "Wealthy people often have several income sources: salary, investments paying dividends or interest, rental income, a business, royalties. Some are 'active' (you work for them) and some 'passive' (assets pay you).",
    why: "Relying on a single income is fragile, lose the job and everything stops. Building additional streams, especially asset-based ones, adds security and accelerates wealth.",
    habit: "List your current income streams. Pick one new one (even a small investment-income stream) to begin building.",
    takeaway: "Don't depend on a single tap. Build more streams."
  },
  {
    day: 65, phase: "Building Wealth", title: "Tax Basics (SARS)",
    idea: "In South Africa, income tax is charged on a sliding scale: earn more, and the portion above each threshold is taxed at a higher rate. Understanding brackets, the tax-free threshold, and what's deductible helps you keep more of what you earn, legally.",
    why: "Tax is likely one of your biggest lifetime expenses. Basic literacy here prevents costly mistakes, missed deductions, and nasty SARS surprises, and informs smart choices like RA contributions.",
    habit: "Look up the current SARS tax brackets and the tax-free threshold. Find roughly which bracket your income sits in.",
    takeaway: "Know how you're taxed; it's a huge lifetime cost."
  },
  {
    day: 66, phase: "Building Wealth", title: "Tax-Efficient Investing",
    idea: "Where you hold investments matters as much as what you hold. Using a TFSA shelters growth from tax; an RA gives a deduction now. Outside these, you may face tax on interest, dividends and capital gains, though there are annual exemptions.",
    why: "Two people with identical investments can end up with very different wealth purely because one used tax wrappers and the other didn't. Tax efficiency is free performance.",
    habit: "Check you're using your TFSA allowance for growth assets before investing in taxable accounts.",
    takeaway: "Fill the tax-free buckets first."
  },
  {
    day: 67, phase: "Building Wealth", title: "Insurance: What You Actually Need",
    idea: "Insurance protects you from losses you couldn't afford to absorb yourself. The aim is to cover genuine catastrophes (your health, income, big assets), not to insure every small thing, which is rarely worth the premiums.",
    why: "Being uninsured against a disaster can wipe out years of saving. But over-insuring small risks wastes money every month. Knowing the difference keeps you both protected and efficient.",
    habit: "List what would financially devastate you if it happened. Those are the risks worth insuring properly.",
    takeaway: "Insure the catastrophes, not the inconveniences."
  },
  {
    day: 68, phase: "Building Wealth", title: "Medical Cover (SA)",
    idea: "In South Africa, a comprehensive medical aid covers day-to-day and hospital costs but is pricey; a hospital plan covers major events more cheaply; a gap-cover policy tops up shortfalls. The right choice depends on your health needs and budget.",
    why: "Medical bills are a leading cause of financial ruin. Matching your cover to your real risk, rather than over- or under-buying, protects both your health and your wallet.",
    habit: "Review your current medical cover (or lack of it) against your actual likely needs. Note any obvious mismatch.",
    takeaway: "Match medical cover to real need, not fear or hope."
  },
  {
    day: 69, phase: "Building Wealth", title: "Life and Disability Cover",
    idea: "If people depend on your income (children, a partner, family), life cover pays out if you die, and disability or income-protection cover replaces income if you can't work. If nobody depends on you financially, you may need little or none.",
    why: "These protect the people you'd leave behind or your own income engine. Getting the amount right, enough to actually support dependents, matters more than just having a policy.",
    habit: "Ask: who relies on my income? If anyone does, check whether your cover would truly support them.",
    takeaway: "Protect your income and the people who depend on it."
  },
  {
    day: 70, phase: "Building Wealth", title: "Short-Term Insurance",
    idea: "Car, home and contents insurance cover loss or damage to your big possessions. Premiums vary widely between insurers for the same cover, and excess amounts (what you pay per claim) affect the price. It pays to compare and review.",
    why: "Replacing a car or home contents out of pocket could destroy your finances. But overpaying, or being underinsured so a claim falls short, both cost you. Regular review keeps it right.",
    habit: "Check your car and home cover: is the insured value accurate, and have you compared quotes in the last year?",
    takeaway: "Cover your big assets, and shop the premium around."
  },
  {
    day: 71, phase: "Building Wealth", title: "Under and Over-Insured",
    idea: "Underinsured means a claim won't fully replace what you lost, you insured your home contents for R200k but they're worth R500k. Overinsured means paying premiums for cover you'll never use. Both are common and both waste money.",
    why: "Insurance only works if the cover matches reality. A yearly check keeps premiums fair and ensures a claim actually rescues you when it counts.",
    habit: "Pick one policy and sanity-check the insured amount against the real current value of what it covers.",
    takeaway: "Right-size your cover. Not too little, not too much."
  },
  {
    day: 72, phase: "Building Wealth", title: "Have a Will",
    idea: "A will says who gets what when you die, and who handles it. Without one, the law decides, often slowly, expensively, and not as you'd have wished. If you have children, a will can also name a guardian.",
    why: "Dying without a will creates stress, delay and conflict for grieving loved ones. A simple, valid will is one of the kindest, most responsible financial acts there is.",
    habit: "If you don't have a valid, signed will, make arranging one your next big money task. If you do, check it's current.",
    takeaway: "A will is a gift of clarity to those you leave behind."
  },
  {
    day: 73, phase: "Building Wealth", title: "Beneficiaries and 'What If'",
    idea: "Retirement funds, life policies and some investments let you name beneficiaries who inherit directly, often outside the will and faster. Keeping these up to date, after a marriage, divorce or death, ensures money goes where you intend.",
    why: "Outdated beneficiary forms are a classic disaster: ex-partners inheriting, or money stuck in legal limbo. A five-minute check prevents major future heartache.",
    habit: "Check the named beneficiaries on your policies and retirement funds are still who you'd choose today.",
    takeaway: "Keep your beneficiaries current. It overrides your will."
  },
  {
    day: 74, phase: "Building Wealth", title: "Spot the Scams",
    idea: "Financial scams prey on hope and urgency: guaranteed returns, pyramid and Ponzi schemes, 'investment opportunities' from strangers, prizes you didn't enter. They often pressure you to act fast and recruit others.",
    why: "Scammers can erase wealth in moments. Recognising the red flags, pressure, secrecy, guaranteed returns, recruitment, is the best defence, because once money's gone it rarely comes back.",
    habit: "Learn the red flags. Adopt a rule: never invest under time pressure or in anything you can't fully understand.",
    takeaway: "Urgency plus guarantees plus secrecy equals scam."
  },
  {
    day: 75, phase: "Building Wealth", title: "Stay Safe Online",
    idea: "Phishing emails, fake banking SMSes, and dodgy links try to trick you into handing over passwords or OTPs. Banks never ask for your PIN or full password. Strong, unique passwords and never sharing OTPs are basic financial armour.",
    why: "A single moment of inattention can drain an account. Good digital hygiene protects the wealth you've worked to build, and it costs nothing but care.",
    habit: "Never share an OTP or password. Today, enable two-factor authentication on your banking and email if you haven't.",
    takeaway: "Guard your passwords and OTPs like cash. They are."
  },
  {
    day: 76, phase: "Building Wealth", title: "Looking Rich vs Being Rich",
    idea: "Looking wealthy (new car, designer labels, flashy lifestyle) often costs money and signals spending, not wealth. Being wealthy is quiet: assets, investments, freedom, and security you can't see from the outside.",
    why: "Chasing the appearance of wealth is one of the surest ways to never achieve the real thing. Real wealth is usually invisible, it's the money you didn't spend.",
    habit: "Notice one way you might spend to look successful. Redirect that money toward actually becoming wealthy.",
    takeaway: "Real wealth is mostly the money you don't show."
  },
  {
    day: 77, phase: "Building Wealth", title: "The Quiet Millionaire",
    idea: "Studies of self-made wealthy people find many live modestly: ordinary homes and cars, steady saving, long-term investing, and avoiding debt and status spending. They got rich by building the gap, not by earning flashy salaries.",
    why: "It's proof the boring path works and that you don't need a huge income, just discipline and time. The neighbour who looks rich is often broke; the one who looks ordinary may be wealthy.",
    habit: "Reflect: are your money habits aimed at looking wealthy, or quietly becoming wealthy? Adjust one if needed.",
    takeaway: "Most real wealth is built quietly and slowly."
  },
  {
    day: 78, phase: "Building Wealth", title: "Your Brain's Money Traps",
    idea: "We're wired with biases that hurt money decisions: loss aversion (we fear losses more than we value gains), herd behaviour (following the crowd into bubbles), and anchoring (fixating on a first number). Knowing them helps you override them.",
    why: "Most investing mistakes are psychological, not technical: panic-selling, chasing hype, holding losers too long. Awareness of your biases is your defence against your own worst instincts.",
    habit: "Next money decision, ask 'is a bias driving this?' Naming the bias often defuses it.",
    takeaway: "Your biggest financial risk is often your own brain."
  },
  {
    day: 79, phase: "Building Wealth", title: "Delayed Gratification",
    idea: "The ability to forgo a smaller reward now for a bigger reward later is at the heart of all wealth-building. Every rand invested is a small 'no' to today in exchange for a bigger 'yes' tomorrow.",
    why: "Compounding only rewards those who can wait. Strengthening this muscle, in small everyday choices, is arguably the most important wealth skill of all.",
    habit: "Practise one small delay today: postpone a want, and notice that the urge usually fades and the money stays.",
    takeaway: "Wealth is delayed gratification, repeated."
  },
  {
    day: 80, phase: "Building Wealth", title: "Your Money Scripts",
    idea: "The beliefs you absorbed about money as a child ('money is scarce', 'rich people are bad', 'we don't talk about it') quietly run in the background and shape your adult choices, often without you realising.",
    why: "Unexamined beliefs can sabotage good habits. Bringing your money story into the light lets you keep what serves you and rewrite what doesn't.",
    habit: "Write down one belief about money you grew up with. Ask whether it's actually true and whether it helps you.",
    takeaway: "Examine the money story you inherited. Rewrite it if it harms you."
  },
  {
    day: 81, phase: "Building Wealth", title: "Talk About Money",
    idea: "Money is one of the biggest sources of relationship stress and one of the least discussed. Open, honest conversations with a partner or family, about goals, debts, fears and plans, prevent costly misunderstandings and align you as a team.",
    why: "Hidden debt, mismatched goals and silent resentment wreck both finances and relationships. Talking openly turns money from a source of conflict into a shared project.",
    habit: "Have one honest money conversation with someone close: a goal, a worry, or a plan. Start the habit gently.",
    takeaway: "Money silence is expensive. Talk openly."
  },
  {
    day: 82, phase: "Building Wealth", title: "Planned Generosity",
    idea: "Giving, to causes, community or people you care about, can be part of a healthy financial life when it's planned rather than impulsive or guilt-driven. Deciding in advance how much you'll give keeps generosity sustainable.",
    why: "Generosity adds meaning to wealth and, done deliberately, fits within your plan instead of derailing it. Planned giving lets you be generous without resentment or regret.",
    habit: "If giving matters to you, decide a set amount or percentage, and build it into your budget on purpose.",
    takeaway: "Give on purpose, within a plan."
  },
  {
    day: 83, phase: "Building Wealth", title: "The Car Trap",
    idea: "Cars are wealth-killers in disguise: they lose value fast, and financing an expensive one means paying interest on a depreciating asset, plus insurance and running costs. A modest, reliable car frees up large sums to invest.",
    why: "The car decision is one of the biggest of your financial life because it's so costly and so emotional. Choosing 'enough' over 'impressive' here can be worth a fortune over time.",
    habit: "Before any car purchase, calculate the total cost: repayments, interest, insurance, fuel, maintenance, over its life.",
    takeaway: "Buy the car you need, invest the difference."
  },
  {
    day: 84, phase: "Building Wealth", title: "Rent vs Buy a Home",
    idea: "Buying isn't always 'better' than renting. Buying brings stability and forced saving but also transfer costs, rates, maintenance, and money tied up. Renting offers flexibility and frees cash to invest elsewhere. The maths depends on your situation.",
    why: "The belief that 'renting is throwing money away' pushes people into buying before they're ready, or buying too much house. Understanding the real trade-offs leads to a better decision.",
    habit: "If weighing this, compare the true monthly cost of buying (incl. rates, maintenance, interest) vs renting the same.",
    takeaway: "Buying isn't always better. Run the real numbers."
  },
  {
    day: 85, phase: "Building Wealth", title: "Avoid Debt Traps",
    idea: "Payday loans, loan sharks (mashonisas charging brutal rates), and rolling debt to pay debt are traps that can spiral fast. The interest can be so high that you pay forever and never clear the principal.",
    why: "These traps target people in tight spots and deepen the hole. Recognising and avoiding them, and building the emergency fund that makes them unnecessary, protects your whole financial life.",
    habit: "If you're in any high-interest debt cycle, seek legitimate help (a registered debt counsellor) rather than more debt.",
    takeaway: "Never borrow from one trap to feed another."
  },
  {
    day: 86, phase: "Building Wealth", title: "Your Freedom Number",
    idea: "Financial independence is when your investments generate enough income to cover your living costs, so work becomes optional. The rough number, from Day 58, is about 25× your annual expenses. The lower your expenses, the sooner you reach it.",
    why: "Having a 'freedom number' gives your saving and investing a powerful purpose beyond just 'more'. It reframes frugality as buying freedom, not just denying yourself.",
    habit: "Calculate your freedom number (annual expenses × 25). Note roughly where you are on the journey to it.",
    takeaway: "Wealth's real prize is freedom, not stuff."
  },
  {
    day: 87, phase: "Building Wealth", title: "The Truth About Passive Income",
    idea: "'Passive income' is rarely effortless. Most streams (rental property, dividends, a content business) need significant money or work up front, and ongoing attention. Real passive income usually comes from assets you built or bought first.",
    why: "Hype sells the dream of money for nothing, which leads to scams and disappointment. Honest expectations point you to the genuine route: build or buy income-producing assets over time.",
    habit: "Pick one realistic income-producing asset to build toward (e.g. growing dividend-paying investments).",
    takeaway: "Passive income is earned first, then it flows."
  },
  {
    day: 88, phase: "Building Wealth", title: "The Annual Money Review",
    idea: "Once a year, step back and review everything: net worth, goals, budget, investments, fees, insurance, beneficiaries, and tax. It's the financial equivalent of a yearly health check, catching drift and resetting direction.",
    why: "Life and plans change. An annual review keeps your money aligned with your real goals, catches creeping costs, and lets you celebrate a year's progress, which keeps you motivated.",
    habit: "Diarise an annual 'money review day'. Use a simple checklist of the areas above to run through.",
    takeaway: "Review yearly. Course-correct before you drift far."
  },
  {
    day: 89, phase: "Building Wealth", title: "Pass It On",
    idea: "The fastest way to deepen your own understanding is to teach it. Sharing what you've learned, with children, friends, or family, multiplies the benefit and helps break cycles of money stress across generations.",
    why: "Financial literacy is rarely taught well, so most people learn the hard way. By passing on good habits, you build a kind of wealth that outlives and outgrows your own bank balance.",
    habit: "Share one money lesson from these 90 days with someone who'd benefit. Teaching it cements it for you too.",
    takeaway: "Teach it to keep it, and to multiply it."
  },
  {
    day: 90, phase: "Building Wealth", title: "Your Money Philosophy",
    idea: "Ninety days in, you've learned the concepts and built the habits. The last step is to distil it into your own simple philosophy: a handful of principles you'll actually live by, like 'save first, invest the gap, keep it boring, stay patient'.",
    why: "Personal finance isn't really about spreadsheets; it's about behaviour repeated over decades. A short, personal set of rules you believe in is what carries you through the years when motivation fades.",
    habit: "Write your own money philosophy in three to five short rules. Keep it somewhere you'll see it. Then keep going.",
    takeaway: "Simple rules, followed for decades, build real wealth. You've got this."
  }
];

if (typeof module !== "undefined") { module.exports = LESSONS; }
