// CC Motocrafts AI Engine Labs — Google Ads Enhanced Conversions, Staff Bypass & Master Switch (v68)
// Google Ads Tag: AW-18345537681 | Label: 5Aa6CO-tyr8dEJHh6qtE | GTM: GTM-57JRWFN3
(function () {
  try {
    var p = new URLSearchParams(location.search);
    ['gclid','utm_source','utm_medium','utm_campaign','utm_term','utm_content'].forEach(function (k) {
      var v = p.get(k);
      if (v) localStorage.setItem('cc_' + k, v);
    });
    var st = p.get('staff');
    if (st === '1' || st === 'true') {
      localStorage.setItem('cc_staff_bypass', '1');
      document.cookie = 'cc_staff_bypass=1; path=/; max-age=31536000; SameSite=Lax';
    } else if (st === '0' || st === 'false') {
      localStorage.removeItem('cc_staff_bypass');
      document.cookie = 'cc_staff_bypass=; path=/; max-age=0; SameSite=Lax';
    }
  } catch (e) {}
})();

window.CC_ADS_CONFIG = {
  ADS_TRACKING_ENABLED: true, // Master Switch: set false when Google Ads campaigns are paused
  ADS_ID: 'AW-18345537681',
  GTM_ID: 'GTM-57JRWFN3',
  GA4_ID: '', // Optional: paste G-XXXXXXXXXX once created
  CONVERSION_LABEL: '5Aa6CO-tyr8dEJHh6qtE',
  BOOKING_API_URL: '', // v78: Direct Supabase RPC + Direct Google Sheet sync (zero Cloudflare 401/502 middleman)
  GBP_REVIEW_URL: 'https://www.google.com/search?q=CC+Motocrafts+AI+Engine+Labs+Alkapur+Township+Hyderabad+reviews',
  INTERNAL_TEST_PHONES: ['8333084261', '8096539982'], // Owner & internal test numbers never fire paid conversions

  isStaffBypass: function (phone) {
    try {
      if (localStorage.getItem('cc_staff_bypass') === '1') return true;
      if (document.cookie.indexOf('cc_staff_bypass=1') !== -1) return true;
      var clean = String(phone || '').replace(/[^0-9]/g, '').slice(-10);
      if (clean && this.INTERNAL_TEST_PHONES.indexOf(clean) !== -1) return true;
    } catch (e) {}
    return false;
  },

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

  sha256Hex: async function (str) {
    try {
      if (!str || !window.crypto || !window.crypto.subtle) return '';
      var enc = new TextEncoder().encode(String(str).trim().toLowerCase());
      var buf = await window.crypto.subtle.digest('SHA-256', enc);
      return Array.from(new Uint8Array(buf)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    } catch (e) { return ''; }
  },

  trackWhatsAppClick: function (sourceLabel, mode) {
    try {
      if (!this.ADS_TRACKING_ENABLED || this.isStaffBypass()) return false;
      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({
        event: 'whatsapp_quick_book_click',
        click_source: sourceLabel || 'whatsapp_button',
        service_mode: String(mode || '2w').toUpperCase()
      }, this.getAttr()));
      return true;
    } catch (e) { return false; }
  },

  // Fires PRIMARY Google Ads conversion ONLY after Cloudflare Worker confirms Supabase insert ({ ok: true, booking_id })
  fireSupabaseConfirmedConversion: async function (bookingId, mode, phone, email) {
    try {
      if (!this.ADS_TRACKING_ENABLED) return false;
      if (!bookingId || this.isStaffBypass(phone)) return false;
      var dedupeKey = 'cc_gads_conv_' + bookingId;
      if (localStorage.getItem(dedupeKey) === '1') return false;

      var modeUpper = String(mode || '').toLowerCase() === '4w' ? '4W' : '2W';
      var valueInr = modeUpper === '4W' ? 1499 : 499;
      var attr = this.getAttr();
      var cleanPhone = String(phone || '').replace(/[^0-9]/g, '').slice(-10);
      var hashedPhone = cleanPhone.length === 10 ? await this.sha256Hex('+91' + cleanPhone) : '';
      var hashedEmail = email ? await this.sha256Hex(email) : '';

      var userData = {};
      if (hashedPhone) userData.sha256_phone_number = hashedPhone;
      if (hashedEmail) userData.sha256_email_address = hashedEmail;

      if (typeof window.gtag === 'function') {
        if (hashedPhone || hashedEmail) {
          window.gtag('set', 'user_data', userData);
        }
        var convPayload = {
          send_to: this.ADS_ID + '/' + this.CONVERSION_LABEL,
          value: valueInr,
          currency: 'INR',
          transaction_id: bookingId,
          service_mode: modeUpper
        };
        if (attr.gclid) convPayload.gclid = attr.gclid;
        window.gtag('event', 'conversion', convPayload);
      }

      window.dataLayer = window.dataLayer || [];
      window.dataLayer.push(Object.assign({
        event: 'supabase_confirmed_booking',
        transaction_id: bookingId,
        service_mode: modeUpper,
        value: valueInr,
        currency: 'INR'
      }, attr));

      localStorage.setItem(dedupeKey, '1');
      return true;
    } catch (e) { return false; }
  }
};

// Show subtle staff badge when ?staff=1 bypass is active + wire secondary WhatsApp click tracking
document.addEventListener('DOMContentLoaded', function () {
  try {
    if (window.CC_ADS_CONFIG && window.CC_ADS_CONFIG.isStaffBypass()) {
      var b = document.createElement('div');
      b.style.cssText = 'position:fixed;bottom:62px;left:10px;z-index:9998;background:#0F172A;border:1px solid #FFB300;color:#FFD54F;font-size:11px;font-weight:800;padding:5px 9px;border-radius:8px;box-shadow:0 4px 12px rgba(0,0,0,0.5);';
      b.textContent = '🛡️ Staff Bypass Active (Google Ads Conversion Blocked)';
      document.body.appendChild(b);
    }
    document.querySelectorAll('a[href*="api.whatsapp.com"]').forEach(function (a) {
      a.addEventListener('click', function () {
        if (window.CC_ADS_CONFIG) {
          window.CC_ADS_CONFIG.trackWhatsAppClick(a.id || a.textContent.trim().slice(0, 32), document.documentElement.dataset.mode || '2w');
        }
      });
    });
  } catch (e) {}
});
