/* Central Brand & Pricing Configuration — Charis Digital Solutions
 * Edit currency, starting prices, contact details, demo URLs, and cross-links here in one place.
 * Do not add unverified business addresses or payment links until confirmed.
 */
(function () {
  var currencySymbol = "£";
  var starterAmount = 149;
  var proAmount = 249;
  var automationAmount = 399;

  window.CHARIS_CONFIG = {
    brandName: "Charis Digital Solutions",
    tagline: "Smarter Systems. Simpler Business. Better Customer Experiences.",
    founderName: "Oluwatosin Iyiola",
    founderSiteUrl: "https://oluwatosin-iyiola.pages.dev",
    whatsappNumber: "447586275299",
    whatsappDisplay: "+44 7586 275299",
    whatsappBaseUrl: "https://wa.me/447586275299",
    email: "hello@charisdigitalsolutions.com",
    formEndpoint: "", // Optional: add Formspree / n8n webhook URL here; otherwise formats enquiry for WhatsApp or email app
    market: {
      currencySymbol: currencySymbol,
      currencyCode: "GBP",
      starterAmount: starterAmount,
      proAmount: proAmount,
      automationAmount: automationAmount,
      paymentNote: "Payment terms and preferred payment method are confirmed in writing during quotation."
    },
    prices: {
      starter: currencySymbol + starterAmount,
      pro: currencySymbol + proAmount,
      automation: "From " + currencySymbol + automationAmount
    },
    demos: {
      glamByTolu: "https://glambytolu.setmore.com/",
      samtosHairSalon: "", // Optional: add external live URL when ready; interactive prototype runs on-site
      photographyBooking: "" // Optional: add external live URL when ready; interactive prototype runs on-site
    }
  };
})();
