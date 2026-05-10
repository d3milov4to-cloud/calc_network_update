// All 5 calculator configurations
// Set CALC_ID env var to pick which one this deployment shows

export const CALCULATORS = {
  // ─────────────────────────────────────────────
  // 1. CONCRETE YARDAGE CALCULATOR
  // ─────────────────────────────────────────────
  concrete: {
    id: 'concrete',
    domain: 'concreteyardagecalc.com',
    title: 'Concrete Yardage Calculator — Slab, Wall & Footing',
    description: 'Free concrete calculator. Calculate cubic yards needed for slabs, walls, footings, and columns. Includes 10% waste factor and bag conversion.',
    keyword: 'concrete yardage calculator',
    h1: 'Concrete Yardage Calculator',
    subheading: 'Calculate exactly how many cubic yards of concrete you need for slabs, walls, and footings.',
    accentColor: '#475569',
    bgColor: '#f7f3ee',

    inputs: [
      { id: 'shape', label: 'Project Type', type: 'select', options: [
        { value: 'slab', label: 'Slab / Pad / Floor' },
        { value: 'wall', label: 'Wall / Foundation' },
        { value: 'footing', label: 'Footing' },
        { value: 'column', label: 'Column / Cylinder' },
      ], default: 'slab' },
      { id: 'length', label: 'Length (feet)', type: 'number', default: 10, step: 0.5, min: 0.5, condShape: ['slab','wall','footing'] },
      { id: 'width', label: 'Width (feet)', type: 'number', default: 10, step: 0.5, min: 0.5, condShape: ['slab','footing'] },
      { id: 'height', label: 'Height (feet)', type: 'number', default: 4, step: 0.5, min: 0.5, condShape: ['wall'] },
      { id: 'thickness', label: 'Thickness (inches)', type: 'number', default: 4, step: 0.5, min: 0.5, condShape: ['slab','wall','footing'] },
      { id: 'diameter', label: 'Diameter (inches)', type: 'number', default: 12, step: 1, min: 1, condShape: ['column'] },
      { id: 'colHeight', label: 'Column Height (feet)', type: 'number', default: 8, step: 0.5, min: 0.5, condShape: ['column'] },
      { id: 'count', label: 'Quantity', type: 'number', default: 1, step: 1, min: 1 },
    ],

    calculate: (v) => {
      let cubicFeet = 0
      const shape = v.shape

      if (shape === 'slab') {
        cubicFeet = v.length * v.width * (v.thickness / 12)
      } else if (shape === 'wall') {
        cubicFeet = v.length * v.height * (v.thickness / 12)
      } else if (shape === 'footing') {
        cubicFeet = v.length * v.width * (v.thickness / 12)
      } else if (shape === 'column') {
        const radiusFt = (v.diameter / 12) / 2
        cubicFeet = Math.PI * radiusFt * radiusFt * v.colHeight
      }

      cubicFeet *= v.count
      const cubicYards = cubicFeet / 27
      const cubicYardsWithWaste = cubicYards * 1.1
      const bags60 = Math.ceil(cubicFeet / 0.45 * 1.1)
      const bags80 = Math.ceil(cubicFeet / 0.6 * 1.1)
      const cost = cubicYardsWithWaste * 130 // avg $130/yd delivered

      return [
        { label: 'Cubic Yards Needed', value: cubicYards.toFixed(2), unit: 'yd³', primary: true },
        { label: 'With 10% Waste Factor', value: cubicYardsWithWaste.toFixed(2), unit: 'yd³', highlight: true },
        { label: '60lb Bags Equivalent', value: bags60, unit: 'bags' },
        { label: '80lb Bags Equivalent', value: bags80, unit: 'bags' },
        { label: 'Estimated Delivery Cost', value: `$${cost.toFixed(0)}`, unit: '(at $130/yd)' },
      ]
    },

    intro: `This concrete yardage calculator gives you the exact amount of ready-mix concrete you need for any common project — slabs, walls, footings, and round columns. The calculator automatically adds a 10% waste factor and converts the total into 60-pound and 80-pound bag equivalents in case you are mixing your own.

Most concrete suppliers require you to order in quarter-yard increments, with a minimum delivery typically between 1 and 3 yards. The "with waste factor" number is what you should actually order — concrete that comes up short on a pour is expensive to fix.`,

    howToUse: [
      'Select your project type — slab, wall, footing, or column.',
      'Enter the dimensions in feet (the calculator automatically converts thickness from inches).',
      'Set quantity if you have multiple identical pieces — for example, 4 fence post footings of the same size.',
      'Read the "With 10% Waste Factor" number — that is what to order from the supplier.',
      'For DIY mixes, use the bag count rows to know how many 60lb or 80lb bags to buy.',
    ],

    faq: [
      { q: 'Why add 10% waste?', a: 'Concrete pours always lose some volume to spillage, uneven subgrade, and forms that bow slightly under pressure. Suppliers and contractors universally recommend 10% extra to avoid running short. A short pour means a cold joint or an emergency second batch — both are expensive.' },
      { q: 'How thick should my concrete slab be?', a: 'Standard residential slabs are 4 inches thick. Driveways for cars are usually 4 inches. Driveways that need to support trucks or RVs should be 5 to 6 inches. Garage floors, patios, and walkways are typically 4 inches. Anything bearing structural load — like a foundation slab — is engineered to spec.' },
      { q: 'How many 80-pound bags equal one cubic yard?', a: 'One cubic yard of concrete equals approximately 45 bags of 80-pound concrete mix. For 60-pound bags, you need approximately 60 bags per cubic yard. Mixing this many bags by hand is extremely labor intensive — most pros recommend ordering ready-mix for anything over 1 cubic yard.' },
      { q: 'How much does a yard of concrete cost?', a: 'In 2025, ready-mix concrete delivered to your site averages $125 to $160 per cubic yard, depending on region and current cement prices. Short-load fees apply to orders under 5 yards and can add $50 to $100. Concrete pump trucks for difficult-access pours add $200 to $500 per hour.' },
      { q: 'Can I mix my own for a small project?', a: 'For projects under 1 cubic yard, mixing bags is usually cheaper than ordering ready-mix because of short-load fees. Above 1 cubic yard, ready-mix is almost always cheaper and faster. A standard rental mixer can mix about half a yard per hour.' },
      { q: 'What is the difference between a slab, footing, and footer?', a: 'A slab is a flat horizontal pour like a floor or driveway. A footing is a wider, deeper pour at the base of a foundation wall or column that spreads load over a larger area. "Footer" is the same thing — regional terminology. Footings are typically 8 to 12 inches thick and twice the width of the wall they support.' },
      { q: 'Does this account for rebar or wire mesh?', a: 'No — rebar and wire mesh take up negligible volume. The 10% waste factor in this calculator already covers small displacements. If your project uses heavy structural steel (column cages, mat foundations), reduce your concrete order by approximately 1% for the steel volume.' },
    ],

    notes: 'Estimates are based on typical ready-mix concrete at 4,000 psi. Actual concrete needs vary based on subgrade compaction, form quality, and pour conditions. Always confirm with your supplier or contractor before ordering.',
  },

  // ─────────────────────────────────────────────
  // 2. POOL CHLORINE DOSAGE CALCULATOR
  // ─────────────────────────────────────────────
  pool: {
    id: 'pool',
    domain: 'poolchlorinecalc.com',
    title: 'Pool Chlorine Calculator — Free Chlorine Dosage Tool',
    description: 'Calculate exactly how much chlorine to add to your pool. Supports liquid chlorine, granular shock, and tablets. Free, accurate, no signup.',
    keyword: 'pool chlorine calculator',
    h1: 'Pool Chlorine Dosage Calculator',
    subheading: 'Get the exact amount of chlorine to add for your pool size and current free chlorine level.',
    accentColor: '#2a7c6f',
    bgColor: '#f7f3ee',

    inputs: [
      { id: 'shape', label: 'Pool Shape', type: 'select', options: [
        { value: 'rectangle', label: 'Rectangle / Square' },
        { value: 'round', label: 'Round / Oval' },
      ], default: 'rectangle' },
      { id: 'length', label: 'Length (feet)', type: 'number', default: 30, step: 1, min: 1, condShape: ['rectangle'] },
      { id: 'width', label: 'Width (feet)', type: 'number', default: 15, step: 1, min: 1, condShape: ['rectangle'] },
      { id: 'diameter', label: 'Diameter (feet)', type: 'number', default: 24, step: 1, min: 1, condShape: ['round'] },
      { id: 'depth', label: 'Average Depth (feet)', type: 'number', default: 5, step: 0.5, min: 1 },
      { id: 'currentFC', label: 'Current Free Chlorine (ppm)', type: 'number', default: 1, step: 0.5, min: 0 },
      { id: 'targetFC', label: 'Target Free Chlorine (ppm)', type: 'number', default: 3, step: 0.5, min: 1 },
      { id: 'chlorineType', label: 'Chlorine Type', type: 'select', options: [
        { value: 'liquid', label: 'Liquid Chlorine (10–12.5%)' },
        { value: 'cal-hypo', label: 'Cal-Hypo Granular (65%)' },
        { value: 'dichlor', label: 'Dichlor Granular (56%)' },
        { value: 'trichlor', label: 'Trichlor Tablets (90%)' },
      ], default: 'liquid' },
    ],

    calculate: (v) => {
      let gallons
      if (v.shape === 'rectangle') {
        gallons = v.length * v.width * v.depth * 7.48
      } else {
        const radius = v.diameter / 2
        gallons = Math.PI * radius * radius * v.depth * 7.48
      }

      const ppmDeficit = Math.max(0, v.targetFC - v.currentFC)
      // Standard formula: ozs of liquid chlorine per 10,000 gal per 1 ppm = 11 oz at 10%, 9 oz at 12.5%
      const chlorineMap = {
        'liquid': { ozPer10k: 11, label: 'Liquid Chlorine (10%)', isFluid: true },
        'cal-hypo': { ozPer10k: 2, label: 'Cal-Hypo Granular', isFluid: false },
        'dichlor': { ozPer10k: 2.3, label: 'Dichlor Granular', isFluid: false },
        'trichlor': { ozPer10k: 1.5, label: 'Trichlor Tablets', isFluid: false },
      }
      const chl = chlorineMap[v.chlorineType]
      const totalOz = (gallons / 10000) * chl.ozPer10k * ppmDeficit
      const totalCups = totalOz / 8
      const totalLbs = totalOz / 16

      const results = [
        { label: 'Pool Volume', value: Math.round(gallons).toLocaleString(), unit: 'gallons', primary: true },
        { label: 'Free Chlorine Deficit', value: ppmDeficit.toFixed(1), unit: 'ppm to add' },
      ]

      if (chl.isFluid) {
        results.push({ label: `${chl.label} Needed`, value: totalOz.toFixed(1), unit: 'fl oz', highlight: true })
        if (totalCups >= 1) results.push({ label: 'Equivalent', value: totalCups.toFixed(2), unit: 'cups' })
        if (totalOz >= 32) results.push({ label: 'Equivalent', value: (totalOz/128).toFixed(2), unit: 'gallons' })
      } else {
        results.push({ label: `${chl.label} Needed`, value: totalOz.toFixed(1), unit: 'oz (weight)', highlight: true })
        if (totalLbs >= 0.5) results.push({ label: 'Equivalent', value: totalLbs.toFixed(2), unit: 'pounds' })
      }

      return results
    },

    intro: `This calculator tells you exactly how much chlorine to add to your pool to raise free chlorine to your target level. Enter your pool dimensions, current free chlorine reading from a test kit, and what type of chlorine you have on hand. The tool calculates pool volume in gallons and the precise chlorine dose for any of the four most common chlorine types.

Free chlorine should be maintained between 1 and 3 ppm in residential pools. After heavy use, rain, or hot weather, levels can drop quickly and need a top-up dose to keep water sanitized. Going significantly over 3 ppm is mostly cosmetic — the water can become irritating to skin and eyes.`,

    howToUse: [
      'Measure your pool dimensions accurately. For rectangular pools, length and width to the inside walls.',
      'Test your current free chlorine with strips or a liquid kit. The reading is in ppm (parts per million).',
      'Set your target — 3 ppm is standard for daily maintenance, 5 ppm is a moderate shock, 10+ ppm is breakpoint chlorination.',
      'Pick the type of chlorine you actually have at home. Most calculators assume liquid — using granular without adjusting the math will under or over dose.',
      'Add the chlorine in the deep end with the pump running. Do not add the full dose all at once — split it across two additions for very large pools.',
    ],

    faq: [
      { q: 'How often should I add chlorine to my pool?', a: 'Test free chlorine 2 to 3 times per week and dose to maintain 1 to 3 ppm. In peak summer with heavy use, you may need to add chlorine every 1 to 2 days. Pools with automatic chlorinators or saltwater systems need less frequent manual dosing.' },
      { q: 'Liquid chlorine vs tablets — which is better?', a: 'Liquid chlorine raises free chlorine fast with no added stabilizer, making it ideal for shock treatments and emergency boosts. Tablets release slowly and contain stabilizer (cyanuric acid), making them better for daily maintenance. Most pool owners use both — tablets for routine, liquid for shock.' },
      { q: 'Why is my chlorine disappearing so fast?', a: 'Sun (UV) destroys unprotected chlorine in hours. If your stabilizer (cyanuric acid) is below 30 ppm, free chlorine will burn off rapidly. High swimmer load, debris, hot water, and algae all consume chlorine fast. Fix the underlying cause rather than dumping more chlorine.' },
      { q: 'Should I shock my pool?', a: 'Shock when free chlorine drops below 1 ppm, after heavy rain, after a pool party, or weekly during peak season. A standard shock raises free chlorine to 10 ppm or higher to break down chloramines. Wait until levels return to normal (under 3 ppm) before swimming.' },
      { q: 'What is the difference between cal-hypo, dichlor, and trichlor?', a: 'Cal-hypo is fast-acting, raises calcium hardness, and is best for shock. Dichlor is slower and contains stabilizer, suitable for spas and small pools. Trichlor tablets release slowly and contain heavy stabilizer — ideal for floaters and feeders but they slowly lower pH and raise CYA over time.' },
      { q: 'Can I add too much chlorine?', a: 'Yes. Above 5 ppm becomes harsh on skin, hair, and eyes. Above 10 ppm should not be swum in until levels drop. Extremely high chlorine (50+ ppm) can damage liners and pool surfaces. If you over-dose, simply leave the cover off and let UV burn it down — usually within 24 hours.' },
    ],

    notes: 'Calculations are based on standard chlorine concentrations and 1 ppm rise per 10,000 gallons formulas. Actual dosing varies with water temperature, pH, stabilizer level, and combined chlorine. Always test water before and after dosing.',
  },

  // ─────────────────────────────────────────────
  // 3. ETSY FEE CALCULATOR
  // ─────────────────────────────────────────────
  etsy: {
    id: 'etsy',
    domain: 'etsyfeecalc.com',
    title: 'Etsy Fee Calculator — Profit, Listing, Transaction & Payment Fees (2025)',
    description: 'Calculate exact Etsy fees and your real profit per sale. Includes listing fees, transaction fees, payment processing, offsite ads, and sales tax.',
    keyword: 'etsy fee calculator',
    h1: 'Etsy Fee Calculator',
    subheading: 'See your real take-home profit after every Etsy fee — listing, transaction, payment processing, and offsite ads.',
    accentColor: '#c4622d',
    bgColor: '#fdf6ee',

    inputs: [
      { id: 'price', label: 'Listing Price ($)', type: 'number', default: 25, step: 0.01, min: 0 },
      { id: 'shipping', label: 'Shipping Charged to Buyer ($)', type: 'number', default: 5, step: 0.01, min: 0 },
      { id: 'shippingCost', label: 'Your Actual Shipping Cost ($)', type: 'number', default: 4, step: 0.01, min: 0 },
      { id: 'productCost', label: 'Your Product Cost ($)', type: 'number', default: 8, step: 0.01, min: 0 },
      { id: 'offsiteAds', label: 'Sale via Offsite Ads?', type: 'select', options: [
        { value: 'no', label: 'No' },
        { value: 'yes-15', label: 'Yes — 15% offsite ads fee' },
        { value: 'yes-12', label: 'Yes — 12% (Etsy Plus / required participation)' },
      ], default: 'no' },
      { id: 'salesTax', label: 'Sales Tax Collected ($)', type: 'number', default: 0, step: 0.01, min: 0 },
    ],

    calculate: (v) => {
      const itemPrice = v.price
      const shipping = v.shipping
      const subtotal = itemPrice + shipping

      // Etsy fees as of 2025
      const listingFee = 0.20
      const transactionFee = subtotal * 0.065
      // Payment processing: 3% + $0.25 (US)
      const paymentProcessing = (subtotal + v.salesTax) * 0.03 + 0.25
      // Regulatory operating fee (varies by country, US is 0)
      const regulatoryFee = 0
      // Offsite ads
      let offsiteFee = 0
      if (v.offsiteAds === 'yes-15') offsiteFee = subtotal * 0.15
      if (v.offsiteAds === 'yes-12') offsiteFee = subtotal * 0.12

      const totalFees = listingFee + transactionFee + paymentProcessing + regulatoryFee + offsiteFee
      const grossProfit = subtotal - v.shippingCost - v.productCost - totalFees
      const netMargin = subtotal > 0 ? (grossProfit / subtotal) * 100 : 0

      return [
        { label: 'Total Sale (Item + Shipping)', value: `$${subtotal.toFixed(2)}`, unit: '' },
        { label: 'Listing Fee', value: `$${listingFee.toFixed(2)}`, unit: '' },
        { label: 'Transaction Fee (6.5%)', value: `$${transactionFee.toFixed(2)}`, unit: '' },
        { label: 'Payment Processing (3% + $0.25)', value: `$${paymentProcessing.toFixed(2)}`, unit: '' },
        ...(offsiteFee > 0 ? [{ label: `Offsite Ads Fee`, value: `$${offsiteFee.toFixed(2)}`, unit: '' }] : []),
        { label: 'Total Etsy Fees', value: `$${totalFees.toFixed(2)}`, unit: '', highlight: true },
        { label: 'Your Take-Home Profit', value: `$${grossProfit.toFixed(2)}`, unit: '', primary: true },
        { label: 'Profit Margin', value: `${netMargin.toFixed(1)}%`, unit: '' },
      ]
    },

    intro: `This Etsy fee calculator shows your actual profit on each sale after every fee Etsy charges. Etsy's fee structure is complicated — listing fees, transaction fees, payment processing, optional offsite ads, regulatory operating fees, and sales tax processing all stack up and quietly eat into what you take home.

For 2025, Etsy charges a $0.20 listing fee per item, a 6.5% transaction fee on the full sale (item plus shipping), and 3% + $0.25 payment processing on the order total including sales tax. If your sale comes through Etsy's offsite ads, you also pay either 12% or 15% of the order. Most sellers significantly underestimate the cumulative impact.`,

    howToUse: [
      'Enter your listing price exactly as it appears on Etsy.',
      'Enter shipping price you charge the buyer (set to 0 if you offer free shipping with the cost baked into the listing price).',
      'Enter your actual shipping cost — what you pay USPS, UPS, or your carrier of choice.',
      'Enter your product cost including materials, packaging, and labor at whatever you value your time at.',
      'Select offsite ads — most newer shops are required to participate at 15%. Established shops above $10k/year that opt in pay 12%.',
      'The result shows your true take-home profit after all Etsy fees.',
    ],

    faq: [
      { q: 'What are all of Etsy\'s seller fees in 2025?', a: 'Etsy charges five primary fees: $0.20 listing fee per item every 4 months, 6.5% transaction fee on the total sale including shipping, 3% + $0.25 payment processing on the order total, optional offsite ads at 12 or 15%, and a small regulatory operating fee in some countries (currently zero in the US).' },
      { q: 'What is the offsite ads fee and can I opt out?', a: 'Etsy automatically advertises listings on Google, Facebook, Pinterest, and other platforms. If a buyer clicks an offsite ad and purchases within 30 days, Etsy charges 15% (or 12% for shops over $10k/year that opt into the lower rate). Shops under $10k/year can opt out entirely. Shops over $10k/year are required to participate.' },
      { q: 'Does Etsy take fees on shipping?', a: 'Yes. The 6.5% transaction fee applies to the item price plus the shipping you charge the buyer. The 3% + $0.25 payment processing applies to the same total plus any sales tax collected. This is why bundling shipping into your item price (with "free shipping") and charging zero shipping does not save you any fees.' },
      { q: 'How do I price my products to actually be profitable?', a: 'Multiply your true cost (materials + packaging + your hourly rate × hours) by 4 for retail pricing. From your sale price, expect Etsy to take 13 to 30% in fees depending on offsite ads. For a sustainable shop you want at least 30% net profit margin after all fees and costs.' },
      { q: 'What is the difference between transaction fee and payment processing?', a: 'Transaction fee (6.5%) is what Etsy charges for using their marketplace. Payment processing (3% + $0.25) is what Etsy Payments charges for handling the credit card transaction. These are separate fees that both apply to every sale.' },
      { q: 'Are there fees if my listing does not sell?', a: 'Yes — the $0.20 listing fee is charged when you list an item and again every 4 months it stays active, regardless of whether it sells. A shop with 200 active listings pays approximately $40 every 4 months in listing fees alone.' },
    ],

    notes: 'Calculations reflect Etsy fee structure for US-based sellers as of 2025. International sellers, currency conversion fees, and Etsy Plus/Pattern subscriptions add to these costs. Always confirm current fees in Etsy seller documentation.',
  },

  // ─────────────────────────────────────────────
  // 4. TRUCKER PER DIEM CALCULATOR
  // ─────────────────────────────────────────────
  perdiem: {
    id: 'perdiem',
    domain: 'truckerperdiemcalc.com',
    title: 'Trucker Per Diem Calculator — 2025 Tax Deduction Tool',
    description: 'Calculate your trucker per diem tax deduction for 2025. Standard $69/day inside US, $74/day outside. Includes partial day rates and DOT 80% deduction rule.',
    keyword: 'trucker per diem calculator',
    h1: 'Trucker Per Diem Calculator',
    subheading: 'Calculate your 2025 per diem tax deduction. Includes the DOT 80% rule and partial-day rates.',
    accentColor: '#324a6e',
    bgColor: '#f7f3ee',

    inputs: [
      { id: 'fullDays', label: 'Full Days Away From Home', type: 'number', default: 200, step: 1, min: 0 },
      { id: 'partialDays', label: 'Partial Days (departure / return)', type: 'number', default: 0, step: 1, min: 0 },
      { id: 'rateType', label: 'Travel Region', type: 'select', options: [
        { value: 'conus', label: 'Inside Continental US ($69/day)' },
        { value: 'oconus', label: 'Outside Continental US ($74/day)' },
        { value: 'mixed', label: 'Mixed — split the days' },
      ], default: 'conus' },
      { id: 'oconusDays', label: 'Days Outside Continental US', type: 'number', default: 0, step: 1, min: 0, condRate: ['mixed'] },
      { id: 'dotApply', label: 'DOT-Subject Driver?', type: 'select', options: [
        { value: 'yes', label: 'Yes — DOT regulations apply (most OTR truckers)' },
        { value: 'no', label: 'No — local or non-DOT' },
      ], default: 'yes' },
    ],

    calculate: (v) => {
      const conusRate = 69
      const oconusRate = 74

      let fullDayTotal = 0
      if (v.rateType === 'conus') fullDayTotal = v.fullDays * conusRate
      else if (v.rateType === 'oconus') fullDayTotal = v.fullDays * oconusRate
      else {
        const conusDays = Math.max(0, v.fullDays - v.oconusDays)
        fullDayTotal = (conusDays * conusRate) + (v.oconusDays * oconusRate)
      }

      // Partial days = 75% of full rate
      const partialRate = v.rateType === 'oconus' ? oconusRate : conusRate
      const partialDayTotal = v.partialDays * partialRate * 0.75

      const grossPerDiem = fullDayTotal + partialDayTotal

      // DOT subject drivers can deduct 80% of meals & incidentals per IRS Publication 463
      const deductionRate = v.dotApply === 'yes' ? 0.80 : 0.50
      const taxDeductible = grossPerDiem * deductionRate

      // Estimated tax savings at typical 22% marginal rate (federal only)
      const taxSavings = taxDeductible * 0.22

      return [
        { label: 'Total Days Away', value: v.fullDays + v.partialDays, unit: 'days' },
        { label: 'Gross Per Diem', value: `$${grossPerDiem.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '' },
        { label: `Deductible Amount (${v.dotApply === 'yes' ? '80%' : '50%'})`, value: `$${taxDeductible.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '', primary: true },
        { label: 'Estimated Federal Tax Savings', value: `$${taxSavings.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '(at 22% rate)', highlight: true },
      ]
    },

    intro: `This calculator shows your 2025 per diem tax deduction for meals and incidental expenses while you are away from home overnight. The IRS standard per diem for transportation industry workers is $69 per day inside the continental US and $74 per day outside the continental US. Drivers subject to DOT hours-of-service regulations can deduct 80% of meals and incidentals — a special exception that does not apply to most other professions.

Per diem is one of the largest legal tax deductions available to over-the-road truck drivers. A driver away from home 250 days per year deducts roughly $13,800 in per diem ($69 × 250 × 0.80), saving approximately $3,000 in federal income tax at a 22% marginal rate. State tax savings are additional.`,

    howToUse: [
      'Count full days away from home over the tax year. A "full day" is any 24-hour period where you slept in your truck or at a hotel away from your tax home.',
      'Count partial days separately — these are the days you departed and returned. The IRS allows 75% of the daily rate for partial days.',
      'Pick your travel region — most US-based drivers use the inside-continental-US rate. Cross-border haulers may have mixed days.',
      'Confirm DOT status — if you are subject to hours-of-service regulations (most over-the-road truck drivers), you qualify for the 80% meals deduction. Local non-DOT drivers are limited to 50%.',
      'The "Deductible Amount" is what goes on Schedule C if you are an owner-operator, or Schedule A as an unreimbursed employee expense (subject to current rules).',
    ],

    faq: [
      { q: 'What is the 2025 per diem rate for truck drivers?', a: 'The IRS standard per diem for transportation industry workers in 2025 is $69 per day for travel inside the continental United States, and $74 per day for travel outside the continental US. These rates cover meals and incidental expenses (M&IE) only — lodging is reimbursed separately.' },
      { q: 'Why can DOT-subject drivers deduct 80% instead of 50%?', a: 'IRS Publication 463 grants a special exception for taxpayers subject to Department of Transportation hours-of-service rules. Most over-the-road truck drivers, airline pilots, train crew members, and merchant marine personnel qualify. This 80% deduction is significantly more generous than the standard 50% allowed for most business meal deductions.' },
      { q: 'Do I need receipts for per diem?', a: 'No — that is the main advantage of per diem. The IRS standard per diem rate is a substitute for actual receipts. You only need to document the days you were away from home (driver logs work well for this) and that you were performing work duties. Many drivers track this in their ELD or a simple notebook.' },
      { q: 'Can W-2 truck drivers (company drivers) still claim per diem?', a: 'After tax reform, W-2 employees lost the ability to deduct unreimbursed employee expenses — including per diem — on their personal returns through 2025. However, your employer can pay per diem to you tax-free as part of your compensation, which is far better. If your employer does not offer per diem, ask them to. Owner-operators on 1099 income deduct per diem fully on Schedule C.' },
      { q: 'What counts as a "partial day"?', a: 'A partial day is the day you depart from your tax home or the day you return. IRS allows 75% of the daily rate for partial days. So a 200-day full-time OTR year with departures and returns might count as 198 full days plus 4 partial days.' },
      { q: 'Is per diem taxable income?', a: 'Per diem received from your employer (when properly accounted for) is not taxable to the employee. Per diem you claim as a self-employed owner-operator is not income — it is a deduction that reduces your taxable business income. If your employer pays more than the IRS rate, the excess is taxable.' },
    ],

    notes: 'This is a tax estimation tool, not professional tax advice. Per diem rules are complex and change annually. The 80% deduction rule applies only to drivers subject to DOT hours-of-service regulations. Always consult a qualified tax professional before filing.',
  },

  // ─────────────────────────────────────────────
  // 5. SOLAR PAYBACK PERIOD CALCULATOR
  // ─────────────────────────────────────────────
  solar: {
    id: 'solar',
    domain: 'solarpaybackcalc.com',
    title: 'Solar Payback Calculator — Years to Break Even on Solar Panels',
    description: 'Calculate how many years until your solar panels pay for themselves. Includes federal tax credit, electric rate inflation, and 25-year savings.',
    keyword: 'solar payback calculator',
    h1: 'Solar Payback Period Calculator',
    subheading: 'See exactly how many years until your solar system pays for itself, plus 25-year lifetime savings.',
    accentColor: '#b8732a',
    bgColor: '#fdf6ee',

    inputs: [
      { id: 'systemCost', label: 'System Total Cost ($)', type: 'number', default: 25000, step: 100, min: 1000 },
      { id: 'systemSize', label: 'System Size (kW)', type: 'number', default: 7, step: 0.5, min: 1 },
      { id: 'sunHours', label: 'Daily Sun Hours (Region Avg)', type: 'number', default: 4.5, step: 0.1, min: 2, max: 7 },
      { id: 'electricRate', label: 'Current Electric Rate ($/kWh)', type: 'number', default: 0.16, step: 0.01, min: 0.01 },
      { id: 'rateInflation', label: 'Annual Electric Rate Increase (%)', type: 'number', default: 3, step: 0.5, min: 0, max: 15 },
      { id: 'taxCredit', label: 'Federal Tax Credit Eligible?', type: 'select', options: [
        { value: 'yes', label: 'Yes — 30% federal credit' },
        { value: 'no', label: 'No — paid full price' },
      ], default: 'yes' },
      { id: 'stateRebate', label: 'State / Local Rebate ($)', type: 'number', default: 0, step: 100, min: 0 },
    ],

    calculate: (v) => {
      // Net cost after credits
      const fedCredit = v.taxCredit === 'yes' ? v.systemCost * 0.30 : 0
      const netCost = v.systemCost - fedCredit - v.stateRebate

      // Annual production accounting for ~14% system losses + 0.5% annual degradation
      const annualKwh = v.systemSize * v.sunHours * 365 * 0.86

      // Year-by-year payback simulation
      let cumulativeSavings = 0
      let paybackYear = null
      let yearlyData = []

      for (let year = 1; year <= 30; year++) {
        const degradation = Math.pow(0.995, year - 1)
        const yearKwh = annualKwh * degradation
        const yearRate = v.electricRate * Math.pow(1 + v.rateInflation / 100, year - 1)
        const yearSavings = yearKwh * yearRate
        cumulativeSavings += yearSavings

        if (!paybackYear && cumulativeSavings >= netCost) {
          // Linear interpolate within the year for fractional payback
          const prevCumulative = cumulativeSavings - yearSavings
          const fraction = (netCost - prevCumulative) / yearSavings
          paybackYear = (year - 1 + fraction).toFixed(1)
        }

        yearlyData.push({ year, savings: yearSavings, cumulative: cumulativeSavings })
      }

      const lifetimeSavings = yearlyData[24].cumulative // 25 years
      const netLifetime = lifetimeSavings - netCost

      return [
        { label: 'Net Cost After Incentives', value: `$${netCost.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '' },
        { label: 'Estimated Annual Production', value: `${Math.round(annualKwh).toLocaleString()}`, unit: 'kWh/year' },
        { label: 'First-Year Savings', value: `$${(annualKwh * v.electricRate).toFixed(0)}`, unit: '' },
        { label: 'Payback Period', value: paybackYear ? `${paybackYear} years` : '> 30 years', unit: '', primary: true },
        { label: '25-Year Lifetime Savings', value: `$${lifetimeSavings.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '' },
        { label: 'Net Profit Over 25 Years', value: `$${netLifetime.toLocaleString(undefined, {maximumFractionDigits: 0})}`, unit: '', highlight: true },
      ]
    },

    intro: `This calculator shows how many years until your solar panel system pays back its installation cost in electricity savings. It accounts for the federal tax credit (currently 30% under the Residential Clean Energy Credit), state rebates, expected electric rate inflation, and the gradual annual degradation of solar panels.

For most US homeowners with average sun exposure, solar panels pay back in 7 to 11 years and continue producing electricity for another 15 to 20 years after that. The system math depends heavily on your local electric rate — the higher your current rate and the faster it is rising, the faster solar pays back.`,

    howToUse: [
      'Enter the total system cost as quoted by installers, before any tax credits or rebates.',
      'Enter system size in kilowatts — a typical residential system is 5 to 10 kW.',
      'Daily sun hours: this varies by region. National average is 4.5. Arizona, Nevada, and southern California average 5.5 to 6. Pacific Northwest and Northeast average 3.5 to 4.',
      'Your current electric rate appears on your utility bill — use the actual rate per kWh, not the total bill amount.',
      'Rate inflation: nationally, electric rates rose 4.3% in 2024. A conservative estimate is 3% annually. Check your utility\'s historical rate increases for accuracy.',
      'The federal solar tax credit is 30% through 2032. State and local rebates vary widely.',
    ],

    faq: [
      { q: 'How long does solar take to pay back in 2025?', a: 'For an average US homeowner, solar pays back in 7 to 11 years. Faster paybacks occur in states with high electric rates (California, Massachusetts, New York, Hawaii) and lots of sun. Slower paybacks are typical in states with cheap power and less sun (Pacific Northwest, parts of the Midwest).' },
      { q: 'Is the federal solar tax credit still available?', a: 'Yes — the Residential Clean Energy Credit allows you to deduct 30% of your solar installation cost from your federal taxes for systems installed through 2032. The credit then steps down to 26% in 2033, 22% in 2034, and expires in 2035 unless extended. The credit is non-refundable but can be carried forward.' },
      { q: 'How much do solar panels degrade over time?', a: 'Modern monocrystalline panels degrade approximately 0.5% per year. After 25 years, a panel that originally produced 100% of rated output produces about 87%. Manufacturer warranties typically guarantee at least 80% production at year 25 and 90% at year 10.' },
      { q: 'Should I include batteries in the calculation?', a: 'This calculator does not include batteries. Batteries add $10,000 to $15,000 per Powerwall-equivalent and only pay back if you have time-of-use rates with a wide spread, frequent grid outages, or net metering rules that significantly undervalue exports. For most homes, panels alone provide better ROI.' },
      { q: 'What happens if I move before payback?', a: 'Solar panels add documented value to your home — typically $15,000 to $25,000 according to multiple appraisal studies. If you sell before payback, you generally recoup most of the system cost in higher home value, plus the bill savings you already received. Owned solar is much better for resale than leased solar.' },
      { q: 'Does net metering affect payback?', a: 'Significantly. Full net metering (1:1 export credit) gives you the full retail rate for excess production. Newer net billing schemes export at lower rates (often 50 to 75% of retail). Check your state\'s net metering policy — it can swing payback by 2 to 4 years.' },
    ],

    notes: 'Estimates based on typical residential solar systems and average regional production. Actual savings vary with shading, panel orientation, weather, electric rate structure, and net metering policies. Always get multiple quotes and review your utility\'s solar interconnection terms.',
  },
}

export function getCalculator() {
  const id = process.env.NEXT_PUBLIC_CALC_ID || 'concrete'
  return CALCULATORS[id] || CALCULATORS.concrete
}
