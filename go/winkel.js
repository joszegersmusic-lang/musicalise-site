/* Doorsturen vanaf de vaste adressen onder go/ (poster, flyer, instagram, ...).
   Dit is de enige plek waar staat waar die adressen heen leiden.

   LIVE = false  alles gaat naar de startpagina (stand tot de lancering).
   Sinds 31 december 2026 staat LIVE aan: de app staat in beide winkels.
   LIVE = true   iPhone en iPad naar de App Store, Android naar Google Play,
                 een computer naar de startpagina met de twee winkelknoppen.

   De bron (bijvoorbeeld 'poster') reist mee als campagnecode, zodat de winkels
   per kanaal tonen hoeveel installaties het opleverde. Er worden geen personen
   gevolgd en er komen geen cookies bij.

   Zodra App Store Connect een campagnelink geeft: IOS_PT invullen (het getal achter pt=). */
(function () {
  'use strict';
  var LIVE = true;
  var IOS_ID = '6838128205';        /* Apple-ID van de app, alleen cijfers */
  var IOS_PT = '';                  /* providertoken van de campagnelinks */
  var AND_ID = 'nl.musicalise.app'; /* pakketnaam in Google Play */
  var THUIS = '/';

  function toestel(nav) {
    var ua = (nav && nav.userAgent) || '';
    if (/android/i.test(ua)) return 'android';
    if (/iphone|ipad|ipod/i.test(ua)) return 'ios';
    /* iPad meldt zich als Mac; een echte Mac heeft geen aanraakscherm. */
    if (nav && nav.platform === 'MacIntel' && nav.maxTouchPoints > 1) return 'ios';
    return 'anders';
  }

  function doel(bron, nav) {
    if (!LIVE) return THUIS;
    var b = String(bron || '').replace(/[^a-z0-9-]/gi, '').slice(0, 30);
    var t = toestel(nav);
    if (t === 'ios' && IOS_ID) {
      if (IOS_PT && b) {
        return 'https://apps.apple.com/app/apple-store/id' + IOS_ID +
          '?pt=' + IOS_PT + '&ct=' + encodeURIComponent(b) + '&mt=8';
      }
      return 'https://apps.apple.com/nl/app/id' + IOS_ID;
    }
    if (t === 'android' && AND_ID) {
      var ref = 'utm_source=' + b + '&utm_medium=go&utm_campaign=' + b;
      return 'https://play.google.com/store/apps/details?id=' + AND_ID +
        (b ? '&referrer=' + encodeURIComponent(ref) : '');
    }
    return THUIS;
  }

  /* Anonieme telling van dit adres (GoatCounter, zonder cookies). */
  function tel(bron) {
    try {
      var h = location.hostname;
      if (/(localhost$|^127\.|^10\.|^192\.168\.)/.test(h) || location.protocol === 'file:') return;
      var u = 'https://musicalise.goatcounter.com/count?p=' + encodeURIComponent('/go/' + bron + '/') +
        '&t=' + encodeURIComponent('Doorstuuradres: ' + bron) +
        '&r=' + encodeURIComponent(document.referrer || '') +
        '&s=' + (window.screen ? screen.width : '') +
        '&q=' + encodeURIComponent(location.search) +
        '&rnd=' + Math.random().toString(36).substr(2, 5);
      if (!(navigator.sendBeacon && navigator.sendBeacon(u))) { new Image().src = u; }
    } catch (e) {}
  }

  window.goWinkel = function (bron) {
    tel(bron);
    var naar = THUIS;
    try { naar = doel(bron, navigator); } catch (e) {}
    location.replace(naar);
  };
  window.goWinkel.doel = doel;      /* voor de test */
  window.goWinkel.toestel = toestel;
})();
