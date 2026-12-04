// CC Motocrafts AI Engine Labs — Centralised Hyderabad Serviceable PIN Config (v65)
window.CC_PIN_CONFIG = {
  VIP_FREE: {
    '500089': 'Manikonda / Alkapur Township / Puppalguda',
    '500086': 'Kali Mandir / Bandlaguda Jagir / Kismatpur / Hydershakote',
    '500091': 'Langar Houz / Golconda',
    '500048': 'Attapur / Upperpally / Rajendranagar',
    '500075': 'Kokapet / Narsingi / Gandipet',
    '500032': 'Gachibowli / Nanakramguda',
    '500081': 'HITEC City / Madhapur',
    '500084': 'Kondapur',
    '500019': 'Tellapur / Nallagandla',
    '500033': 'Jubilee Hills',
    '500034': 'Banjara Hills',
    '500008': 'Shaikpet / Tolichowki',
    '500096': 'Film Nagar',
    '500028': 'Mehdipatnam / Asif Nagar',
    '500072': 'Kukatpally / KPHB',
    '500049': 'Miyapur',
    '500050': 'Chandanagar'
  },
  ZONE_5_10KM: {
    '500048': 'Attapur',
    '500019': 'Lingampally',
    '500004': 'Khairatabad',
    '500016': 'Begumpet / Ameerpet',
    '500018': 'Sanath Nagar / Erragadda',
    '500029': 'Himayatnagar',
    '500038': 'SR Nagar / Yousufguda',
    '500045': 'Yousufguda / Borabanda'
  },
  ZONE_10_15KM: {
    '500049': 'Miyapur',
    '500072': 'Kukatpally',
    '500052': 'Aramghar',
    '500090': 'Nizampet / Bachupally',
    '500085': 'KPHB Colony',
    '500003': 'Secunderabad',
    '500013': 'Amberpet'
  },
  evaluate: function (pinRaw, mode, serviceCat) {
    var pin = String(pinRaw || '').replace(/[^0-9]/g, '').slice(0, 6);
    var is4w = String(mode || '').toLowerCase() === '4w';
    var isTow = String(serviceCat || '').toLowerCase().indexOf('breakdown') !== -1 || String(serviceCat || '').toLowerCase().indexOf('tow') !== -1;
    var area = this.VIP_FREE[pin] || this.ZONE_5_10KM[pin] || this.ZONE_10_15KM[pin] || '';
    if (!area) {
      return { serviceable: false, isFree: false, area: '', text: 'PIN ' + (pin || '------') + ' is currently outside our Hyderabad serviceable zone.' };
    }
    if (isTow) {
      return {
        serviceable: true, isFree: false, area: area,
        text: is4w ? '4W Flatbed/Tow: ₹999 (up to 5 km, +₹45/km)' : '2W Flatbed: ₹499 (up to 5 km, +₹25/km)'
      };
    }
    if (this.VIP_FREE[pin]) {
      return { serviceable: true, isFree: true, area: area, text: 'VIP Zone Verified (' + area + ') — ₹0 FREE Doorstep Pickup & Drop Included' };
    }
    if (this.ZONE_5_10KM[pin]) {
      return { serviceable: true, isFree: false, area: area, text: (is4w ? '4W Running Pickup: ₹149' : '2W Bike Pickup: ₹99') + ' (' + area + ' — 5–10 km)' };
    }
    return { serviceable: true, isFree: false, area: area, text: (is4w ? '4W Running Pickup: ₹249' : '2W Bike Pickup: ₹149') + ' (' + area + ' — 10–15 km)' };
  }
};
