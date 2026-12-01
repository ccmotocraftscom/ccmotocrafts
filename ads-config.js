// CC Motocrafts AI Engine Labs — Google Ads + GTM + GA4 Funnel Tracking (v65)
// Tracks form_submit, verified_enquiry, confirmed_booking, and completed_service separately.
// confirmed_booking fires ONLY after real server/manager verification (never on clicks or unverified requests).
(function () {
  try {
    var p = new URLSearchParams(location.search);
    ['gclid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function (k) {
      var v = p.get(k);
      if (v) localStorage.setItem('cc_' + k, v);
    });
  } catch (e) {}
})();
window.CC_ADS_CONFIG = {
  ADS_ID: 'AW-18345537681',
  GTM_ID: 'GTM-57JRWFN3',
  GA4_ID: '', // Set G-XXXXXXXXXX once created
  CONVERSION_LABEL: '5Aa6CO-tyr8dEJHh6qtE',
  BOOKING_API_URL: '', // Set your deployed Cloudflare Worker URL (e.g. https://cc-booking-api.<subdomain>.workers.dev/api/bookings)
  getAttr: function () {
    try {
      return {
        gclid: localStorage.getItem('cc_gclid') || '',
        utm_source: localStorage.getItem('cc_utm_source') || 'direct',
        utm_medium: localStorage.getItem('cc_utm_medium') || '',
        utm_campaign: localStorage.getItem('cc_utm_campaign') || '',
        utm_term: localStorage.getItem('cc_utm_term') || '',
        utm_content: localStorage.getItem('cc_utm_content') || ''
      };
    } catch (e) { return { gclid: '', utm_source: 'direct', utm_medium: '', utm_campaign: '', utm_term: '', utm_content: '' }; }
  },
  trackStage: function (stageName, extra) {
    try {
      var allowed = ['form_submit', 'verified_enquiry', 'confirmed_booking', 'completed_service'];
      if (allowed.indexOf(stageName) === -1) return false;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({ event: stageName }, this.getAttr(), extra || {}));
      if (typeof window.gtag === 'function' && this.GA4_ID) {
        window.gtag('event', stageName, Object.assign({}, this.getAttr(), extra || {}));
      }
      return true;
    } catch (e) { return false; }
  },
  fireConfirmedBookingConversion: function (bookingId, mode, valueInr, serverConfirmedFlag) {
    try {
      if (!bookingId || serverConfirmedFlag !== true) return false;
      var dedupeKey = 'cc_confirmed_conv_' + bookingId;
      if (localStorage.getItem(dedupeKey) === '1') return false;
      var modeUpper = String(mode || '').toLowerCase() === '4w' ? '4W' : '2W';
      var val = Number(valueInr || (modeUpper === '4W' ? 1499 : 499));
      var attr = this.getAttr();
      this.trackStage('confirmed_booking', {
        transaction_id: bookingId, service_mode: modeUpper, value: val, currency: 'INR'
      });
      if (typeof window.gtag === 'function' && this.CONVERSION_LABEL) {
        var payload = {
          send_to: this.ADS_ID + '/' + this.CONVERSION_LABEL,
          value: val, currency: 'INR', transaction_id: bookingId, service_mode: modeUpper
        };
        if (attr.gclid) payload.gclid = attr.gclid;
        window.gtag('event', 'conversion', payload);
      }
      localStorage.setItem(dedupeKey, '1');
      return true;
    } catch (e) { return false; }
  }
};
