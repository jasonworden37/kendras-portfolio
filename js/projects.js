// ============================================
// WORK / CASE STUDIES
// Edit this file to add, remove, or change projects on the Work page.
//
// brand:    shown on the card's colored cover
// title:    card heading (the campaign name)
// summary:  one line under the card
// cover:    color class from style.css (c1–c6), used when there's no image
// image:    optional cover image path, e.g. "images/arrae.jpg"
// sections: shown in order in the case study panel.
//           { label, text, note } — note is optional supporting detail
// results:  optional list of results, shown as bullets
// media:    optional campaign work shown in the panel:
//           { type: "image", src, alt, caption, vertical: true for 9:16 } or
//           { type: "video", src, poster, caption, vertical: true for 9:16 } or
//           { type: "grid", caption, images: [{ src, alt }, ...] } for a set of 9:16 stills
// ============================================

window.PROJECTS = [
  {
    brand: "Arrae",
    title: "Say the Quiet Parts Out Loud",
    summary: "Launching the Triobiotic for a rising women’s health brand.",
    cover: "c1",
    image: "media/arrae-cancel-promo.jpg",
    media: [
      { type: "video", src: "media/arrae-cancel-promo.mp4", poster: "media/arrae-cancel-promo.jpg", caption: "Arrae :30" }
    ],
    sections: [
      { label: "The Charge", text: "Propel a rising women’s health brand into their next phase of growth by launching their newest product, the Triobiotic." },
      { label: "The Insight", text: "Women deal with naturally messy problems in need of naturally beautiful solutions, because when the inside is feeling its best, it’s a lot easier to feel beautiful on the outside." },
      { label: "The Strategic Unlock", text: "Say the Quiet Parts Out Loud – show women that beautiful and vulnerable aren’t opposing forces." }
    ],
    resultsLabel: "The Press",
    results: [
      "“Arrae Minces No Words in Irreverent Ads About Women’s Health”",
      "“Arrae Speaks Out Strong on Women’s Health”",
      "“Wellness Brand Arrae Unveils the Unspoken Truths of Womanhood”"
    ]
  },
  {
    brand: "Gerber Get’ems!",
    title: "Moms and Kids Agree. Woah!",
    summary: "Launching Gerber into the pre-K snacking category.",
    cover: "c2",
    image: "images/getems-hero-packs.jpg",
    media: [
      { type: "video", src: "media/getems-hold-up.mp4", poster: "media/getems-hold-up.jpg", caption: "“Hold Up” :15" },
      { type: "video", src: "media/getems-squeezies.mp4", poster: "media/getems-squeezies.jpg", caption: "Squeezies :15 (Shorts)", vertical: true },
      { type: "image", src: "images/getems-hero-packs.jpg", alt: "Get’ems! packs with paper-craft characters" },
      { type: "image", src: "images/getems-ingredients.jpg", alt: "Get’ems! Space Crackers with real fruit and veggies" }
    ],
    sections: [
      { label: "The Charge", text: "Launch Gerber into the pre-K snacking category by getting 3–5 year olds munching on Get’ems!" },
      { label: "The Problem", text: "The Trick or Treat Problem: It’s either the mom tricking her kid into eating healthy or the kid tricking mom into allowing the treats they love." },
      { label: "The Insight", text: "Moms have the most heart for the things they and their child can choose together, but a surplus of empty nutrition and empty entertainment has grown the chasm between choices that are both fun and healthy." },
      { label: "The Strategic Unlock", text: "From REAL fruits and veggies, Get’ems! grows a world of healthy curiosity. Craveable snacks kids choose and moms trust." },
      { label: "The Campaign", text: "Moms and Kids Agree. Woah!" }
    ]
  },
  {
    brand: "Sparkling Ice",
    title: "Anything But Subtle",
    summary: "Bringing Sparkling Ice back into cultural relevance with a new generation.",
    cover: "c3",
    image: "media/sparkling-ice-the-tour.jpg",
    media: [
      { type: "video", src: "media/sparkling-ice-the-tour.mp4", poster: "media/sparkling-ice-the-tour.jpg", caption: "“The Tour” :30" },
      { type: "image", src: "images/sparkling-ice-campaign.jpg", alt: "Anything But Subtle campaign creative: TV, social and print ads including “Anti-Boring Anti-Oxidants” and “Break Up With Basic”", caption: "Campaign creative" },
      { type: "image", src: "images/sparkling-ice-moments.jpg", alt: "Cultural moments, partnerships and retail: Oscars, Starburst, Coachella Sparkling Sessions, “Flavor? Totes.” tote bag and in-store displays", caption: "Cultural moments, partnerships & retail" }
    ],
    sections: [
      { label: "The Charge", text: "Bring Sparkling Ice back into cultural relevance and raise up a new generation of brand loyalists." },
      { label: "The Problem", text: "Softening sales, an aging core buyer and a growing competitive set left Sparkling Ice the #1 flavored sparkling water that no one knew by name." },
      { label: "The Solution", text: "A lookalike profile of heavy Sparkling Ice buyers mapped against a younger cohort of next-generation loyalists. Data revealed a Zillennial-aged audience of refreshment seekers that are “always a little bit extra” – out to live a life full of the most flavor possible, in everything from their creative pursuits, passions, experiences, to their refreshment choices." },
      { label: "The Insight", text: "In a post-pandemic world, the “Little Bit Extras” aren’t wasting a second more in pursuit of a flavorful life." },
      { label: "The Strategic Unlock", text: "Sparkling Ice is on a mission to unlock the world’s flavor." },
      { label: "The Campaign", text: "Anything But Subtle" }
    ],
    results: [
      "Overall sales grew 16%",
      "US household penetration jumped from 16.5% to 18.6%",
      "Beat Starburst SKU sales goal by 276%",
      "Outpaced category growth by 75%",
      "Newsweek’s most trusted sparkling water in the US in 2025",
      "#4 in Ad Age’s top Gen Z brands by brand equity growth (Q2 2024)"
    ]
  },
  {
    brand: "Nesquik",
    title: "Quik Win",
    summary: "Repositioning Nesquik as the lunchbox snack mom chooses for her kids.",
    cover: "c4",
    image: "media/nesquik-rain-delay.jpg",
    media: [
      { type: "video", src: "media/nesquik-rain-delay.mp4", poster: "media/nesquik-rain-delay.jpg", caption: "“Rain Delay” :15" }
    ],
    sections: [
      { label: "The Charge", text: "Reposition Nesquik from a protein drink for young males to a lunchbox snack mom chooses for her kids." },
      { label: "The Problem", text: "Chocolate milk isn’t top of mind as a daily go‑to." },
      { label: "The Insight", text: "Parents aren’t looking for perfection. They want balance.", note: "65% say they prioritize health & high quality when grocery shopping for their kid(s) AND YET only 5% of parents say their kid(s) don’t regularly ask for junk food. When considering food/drinks for their kid(s), a parent’s #1 influencer is their kid’s preferences." },
      { label: "The Solution", text: "Position Nesquik as the original functional beverage – the perfect balance of taste they won’t waste, real benefits, daily versatility & nostalgia-driven trust." },
      { label: "The Strategic Unlock", text: "Nesquik is mom’s forever friend and ally in fueling the bunny inside." },
      { label: "The Campaign", text: "Quik Win" }
    ]
  },
  {
    brand: "Black Box",
    title: "The Boxed Wine For Bottle People",
    summary: "Expanding Black Box’s audience beyond box buyers to bottle buyers.",
    cover: "c5",
    image: "media/black-box-once-upon-a-wine.jpg",
    media: [
      { type: "video", src: "media/black-box-once-upon-a-wine.mp4", poster: "media/black-box-once-upon-a-wine.jpg", caption: "“Once Upon a Wine” :30" },
      { type: "image", src: "images/black-box-nhl.jpg", alt: "Black Box, the official wine partner of the NHL: The boxed wine for bottle people." },
      { type: "grid", caption: "Social stills", images: [
        { src: "images/black-box-cabernet.jpg", alt: "Freshly uncorked. With a twist. Black Box Cabernet Sauvignon" },
        { src: "images/black-box-pinot-noir.jpg", alt: "Threeish glasses. Without the glass. Black Box Pinot Noir" },
        { src: "images/black-box-rose.jpg", alt: "Cabana quality. Cannonball ready. Black Box Rosé" },
        { src: "images/black-box-chardonnay.jpg", alt: "We’re proud of our medals. But prouder of our taste. Black Box Chardonnay" },
        { src: "images/black-box-pinot-grigio.jpg", alt: "Awards aren’t everything. Or are they? Black Box Pinot Grigio" }
      ] }
    ],
    sections: [
      { label: "The Charge", text: "Increase household penetration by expanding Black Box’s audience beyond premium box buyers to bottle buyers." },
      { label: "The Insight", text: "There are strings attached to a bottle of wine.", note: "The pressure to finish it. The occasion that has to justify it. The assumption that quality comes in glass." },
      { label: "The Strategic Unlock", text: "Black Box is everything a bottle is & everything it can’t be.", note: "Convenience (resealable, shatterproof and lasts up to 6 weeks) + Quality (premium wine with over 100 awards) = the ultimate win-win wine experience." },
      { label: "The Campaign", text: "The Boxed Wine For Bottle People" }
    ]
  },
  {
    brand: "Dr Teal’s",
    title: "Yup, You Needed That.",
    summary: "Turning a “bathtime brand” into a simple, daily wellness ritual.",
    cover: "c6",
    image: "images/dr-teals-rainforest.jpg",
    media: [
      { type: "image", src: "images/dr-teals-rainforest.jpg", alt: "Spray for rejuvenation. Concentrated magnesium blend. Yup, you needed that. Dr Teal’s Magnesium Spray", caption: "Meta social ad", vertical: true }
    ],
    sections: [
      { label: "The Charge", text: "Transform Dr Teal’s from an aging “bathtime brand” into a simple, daily wellness ritual." },
      { label: "The Problem", text: "Stuck in the Tub. Most known for their epsom salts, Dr Teal’s was associated with bathtime and for most of us, the tub isn’t an essential part of daily wellness rituals." },
      { label: "The Insight", text: "A culture of “Fast Beauty” that’s turned anti-aging, beauty & wellness into a competitive sport has made it impossible for self-care to truly feel accessible." },
      { label: "The Solution", text: "Get consumers to swap Dr Teal’s into their already existing personal care rituals (shower, lotion, deodorant) and experience daily rejuvenation with magnesium and essential oils. No extra time required.", note: "92% of buyers agree Dr Teal’s helps them get more self care benefits out of their personal care routines." },
      { label: "The Strategic Unlock", text: "Dr Teal’s transforms personal care into self-care." },
      { label: "The Campaign", text: "Yup, You Needed That." }
    ]
  }
];
