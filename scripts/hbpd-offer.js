// Homeowner Build Pathway: the two links that connect this site to the checkout and the app.
// Both are empty until they are ready, and the pages then say the guide is not on sale yet,
// so publishing this site can never show a buy button that does not work.
const HBPD_OFFER = {
  // Stripe Payment Link, e.g. https://buy.stripe.com/... (a test link contains /test_).
  checkoutUrl: '',
  // Where buyers sign in and use the guide.
  appUrl: '',
};

(() => {
  const live = ['bytesandbricks.co.uk', 'www.bytesandbricks.co.uk'].includes(location.hostname);
  const okCheckout = /^https:\/\/buy\.stripe\.com\/[\w/]+$/.test(HBPD_OFFER.checkoutUrl);
  const isTest = HBPD_OFFER.checkoutUrl.includes('/test_');
  const okApp = /^https:\/\/[^\s]+$/.test(HBPD_OFFER.appUrl);
  // Selling needs somewhere to send the buyer afterwards, and the public site never uses a test checkout.
  const onSale = okCheckout && okApp && !(live && isTest);

  document.querySelectorAll('[data-hbpd-when]').forEach((el) => {
    el.hidden = (el.dataset.hbpdWhen === 'on-sale') !== onSale;
  });
  document.querySelectorAll('[data-hbpd-test]').forEach((el) => {
    el.hidden = !(onSale && isTest);
  });
  if (onSale) document.querySelectorAll('a[data-hbpd-checkout]').forEach((a) => { a.href = HBPD_OFFER.checkoutUrl; });
  if (okApp) document.querySelectorAll('a[data-hbpd-app]').forEach((a) => { a.href = HBPD_OFFER.appUrl; });
})();
