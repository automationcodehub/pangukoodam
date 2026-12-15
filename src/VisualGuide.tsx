import { useState } from "react";
import { money } from "./data";
const cards = [
  [
    "Stock market",
    "exchange",
    "Buyers and sellers exchange shares through a market.",
    "பங்குச் சந்தையில் வாங்குபவரும் விற்பவரும் பங்குகளைப் பரிமாறுகின்றனர்.",
    "Buyer",
    "Exchange",
    "Seller",
  ],
  [
    "NSE and BSE",
    "global",
    "Two Indian exchanges can quote the same company at different prices.",
    "ஒரே நிறுவனப் பங்கின் விலை இரண்டு சந்தைகளிலும் வேறுபடலாம்.",
    "NSE ₹100",
    "Same share",
    "BSE ₹101",
  ],
  [
    "Bull and bear markets",
    "bull",
    "Bull and bear describe sustained rises and declines across a market.",
    "நீடித்த சந்தை ஏற்றம் காளைச் சந்தை. நீடித்த இறக்கம் கரடிச் சந்தை.",
    "Bull ↗",
    "Market",
    "Bear ↘",
  ],
  [
    "Trading and investing",
    "time",
    "Trading often focuses on short moves. Investing usually spans longer periods.",
    "குறுகிய கால விலை மாற்றம் வர்த்தகத்தின் நோக்கம். முதலீடு நீண்ட காலம் நீடிக்கலாம்.",
    "Days",
    "Holding period",
    "Years",
  ],
  [
    "Candlesticks",
    "candles",
    "The body connects open and close. Wicks show the high and low.",
    "உடல் தொடக்க மற்றும் இறுதி விலைகளைக் காட்டும். கோடுகள் உச்சம் மற்றும் குறைந்த விலையைக் காட்டும்.",
    "High 110",
    "Open 98 → Close 105",
    "Low 90",
  ],
  [
    "Support and resistance",
    "volatility",
    "Repeated reversals can suggest zones. Price may cross either boundary.",
    "விலை மீண்டும் திரும்பும் பகுதிகள் ஆதரவு அல்லது எதிர்ப்பாக அமையலாம். இவை உடையலாம்.",
    "Support 90",
    "Price 100",
    "Resistance 110",
  ],
  [
    "Market trends",
    "growth",
    "Successively higher peaks and troughs can indicate an uptrend.",
    "உயரும் உச்சங்களும் தாழ்வுகளும் ஏற்றப் போக்கைக் காட்டலாம்.",
    "100 → 95",
    "108 → 99",
    "115 → 104",
  ],
  [
    "Equity shares",
    "portfolio",
    "Divide shares held by all outstanding shares to find the stake.",
    "கைவசம் உள்ள பங்குகளை மொத்தப் பங்குகளால் வகுத்தால் உரிமை விகிதம் கிடைக்கும்.",
    "5 shares",
    "100 issued",
    "5% stake",
  ],
  [
    "Futures and options",
    "options",
    "Futures bind both parties. An option gives its buyer a choice. Leverage can magnify losses.",
    "ஃபியூச்சர்ஸ் இரு தரப்பையும் கட்டுப்படுத்தும். ஆப்ஷன் வாங்குபவருக்குத் தேர்வு உண்டு.",
    "Futures",
    "Obligation",
    "Both sides",
  ],
  [
    "Call and put",
    "options",
    "A call gives its buyer the right to buy. A put gives the right to sell.",
    "கால் வாங்கும் உரிமை தரும். புட் விற்கும் உரிமை தரும்.",
    "Call → Buy",
    "Strike ₹100",
    "Put → Sell",
  ],
  [
    "Option Greeks",
    "analytics",
    "Delta estimates the premium change for a small spot move, holding other inputs fixed. Delta itself can change.",
    "மற்ற காரணிகள் மாறாதபோது விலை மாற்றத்தின் தாக்கத்தை டெல்டா மதிப்பிடும்.",
    "Spot +₹1",
    "Delta 0.5",
    "≈ +₹0.50",
  ],
  [
    "Option premium",
    "rupees",
    "A buyer pays a premium for each unit of the contract.",
    "ஒவ்வொரு அலகிற்கும் வாங்குபவர் பிரீமியம் செலுத்துகிறார்.",
    "₹5 per unit",
    "20 units",
    "₹100 paid",
  ],
  [
    "Intrinsic and time value",
    "time",
    "A call’s intrinsic value is the positive part of spot minus strike. The remainder of its premium is time value.",
    "கால் ஆப்ஷனில் சந்தை விலை ஒப்பந்த விலையை விட அதிகமாக உள்ள தொகையே உள்ளார்ந்த மதிப்பு.",
    "Spot 105 · Strike 100",
    "Premium 8",
    "Intrinsic 5 + Time 3",
  ],
  [
    "Break-even",
    "profit",
    "At expiry a long call breaks even at strike plus premium before charges.",
    "காலாவதியன்று கட்டணத்திற்கு முன் சமநிலை விலை ஒப்பந்த விலை மற்றும் பிரீமியத்தின் கூட்டுத்தொகை.",
    "Strike ₹100",
    "Premium ₹5",
    "₹105",
  ],
  [
    "Diversification",
    "analytics",
    "Spreading exposure can reduce concentration risk. Both assets can still fall.",
    "முதலீட்டைப் பிரிப்பதால் ஒரே சொத்தின் மீதான சார்பு குறையும். இரண்டும் சரியலாம்.",
    "Equity 60%",
    "Example mix",
    "Debt 40%",
  ],
  [
    "Risk and reward",
    "comparison",
    "A planned reward twice the risk says nothing about the odds of success.",
    "லாப இலக்கு இழப்பை விட இருமடங்காக இருந்தாலும் வெற்றி உறுதியில்லை.",
    "Risk ₹10",
    "Reward ₹20",
    "1 : 2",
  ],
  [
    "Stop loss",
    "shield",
    "A stop can trigger an order. A gap may lead to a worse execution price.",
    "விலை திடீரெனச் சரிந்தால் திட்டமிட்ட விலைக்குக் கீழே விற்பனை நடக்கலாம்.",
    "Entry 100",
    "Trigger 95",
    "Fill 92",
  ],
  [
    "Compounding",
    "sip",
    "Each year’s growth applies to the previous balance. This example assumes a fixed 5%.",
    "முந்தைய ஆண்டு இருப்புக்கும் சேர்த்து வளர்ச்சி கணக்கிடப்படுகிறது. உதாரண விகிதம் 5%.",
    "Start ₹100",
    "Year 1 ₹105",
    "Year 2 ₹110.25",
  ],
  [
    "SIP",
    "dividends",
    "A fixed periodic investment buys more units at a lower price. Value can fall.",
    "ஒரே தொகைக்கு விலை குறையும்போது அதிக அலகுகள் கிடைக்கும்.",
    "₹100 monthly",
    "₹20 → 5 units",
    "₹10 → 10 units",
  ],
  [
    "Dividend",
    "dividends",
    "A distribution per share depends on the company’s decision.",
    "நிறுவனத்தின் முடிவைப் பொறுத்தே பங்காதாயம் கிடைக்கும்.",
    "₹2 declared",
    "10 shares",
    "₹20 gross",
  ],
  [
    "Market capitalization",
    "rupees",
    "Multiply outstanding shares by market price per share.",
    "மொத்தப் பங்குகளின் எண்ணிக்கையை சந்தை விலையால் பெருக்கவும்.",
    "1,000 shares",
    "₹50 each",
    "₹50,000",
  ],
  [
    "Fundamental analysis",
    "news",
    "Compare revenue, expenses and cash flows to understand a business.",
    "வருவாய், செலவு மற்றும் பணப்புழக்கத்தை ஒப்பிட்டு நிறுவனத்தைப் புரிந்துகொள்ளலாம்.",
    "Revenue 100",
    "Total costs 80",
    "Profit 20",
  ],
  [
    "Technical analysis",
    "terminal",
    "Charts compare price history and trading activity. Patterns can fail.",
    "விலை மற்றும் வர்த்தக அளவின் வரலாற்றை வரைபடம் காட்டும். கணிப்பு தவறலாம்.",
    "Price",
    "Volume",
    "Review trend",
  ],
  [
    "Trading psychology",
    "shield",
    "Pause after a loss and review the plan before making another decision.",
    "இழப்புக்குப் பின் இடைவெளி எடுத்து திட்டத்தை மறுபரிசீலனை செய்யவும்.",
    "Pause",
    "Review risk",
    "Journal",
  ],
];
export function VisualGuide() {
  const [index, pick] = useState(0),
    [spot, set] = useState(105);
  const [, icon, en, ta, ...parts] = cards[index];
  const payoff = Math.max(0, spot - 100) - 5;
  return (
    <details className="concepts">
      <summary>Visual guide · 24 concepts</summary>
      <label>
        Concept
        <select value={index} onChange={(e) => pick(Number(e.target.value))}>
          {cards.map(([title], i) => (
            <option key={title} value={i}>
              {title}
            </option>
          ))}
        </select>
      </label>
      <figure>
        <img
          alt=""
          width="92"
          height="92"
          loading="lazy"
          src={"assets/illustrations/" + icon + ".webp"}
        />
        <figcaption>
          {en}
          <p lang="ta">{ta}</p>
        </figcaption>
      </figure>
      <div className="steps">
        {parts.map((p) => (
          <strong key={p}>{p}</strong>
        ))}
      </div>
      {[9, 12, 13].includes(index) && (
        <>
          <label>
            Long call · Expiry spot ₹{spot}
            <input
              type="range"
              min="80"
              max="130"
              value={spot}
              onChange={(e) => set(+e.target.value)}
            />
          </label>
          <svg
            viewBox="0 0 320 135"
            role="img"
            aria-label={
              "Long call payoff before costs, strike 100, premium 5. Profit " +
              money(payoff)
            }
          >
            <path
              d="M20 95 H300 M160 10 V120"
              stroke="var(--muted)"
              strokeDasharray="3 4"
            />
            <path
              d="M20 110 H132 L160 95"
              stroke="var(--red)"
              fill="none"
              strokeWidth="3"
            />
            <path d="M160 95 L300 20" stroke="var(--green)" strokeWidth="3" />
            <circle
              cx={20 + 5.6 * (spot - 80)}
              cy={95 - payoff * 3}
              r="5"
              fill="var(--gold)"
            />
            <text x="18" y="32" fill="currentColor" fontSize="12">
              Break-even ₹105
            </text>
          </svg>
          <output>₹{money(payoff)} per unit</output>
        </>
      )}
      <p>Illustrative values only. Charges excluded.</p>
    </details>
  );
}
