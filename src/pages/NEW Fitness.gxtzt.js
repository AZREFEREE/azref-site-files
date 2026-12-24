// Page code: draws the kb-fitness element (#kbPage) with its CMS rows. Page text/design lives in GitHub
// (AZREFEREE/azref-site-files, js/kb-fitness.js); the changing content lives in the Wix CMS.
import { renderPage, wireNotify } from 'public/kb-velo.js';

$w.onReady(function () {
  const el = $w('#kbPage');
  wireNotify(el); // "tell me when it's posted" sign-ups -> CMS NotifyList
  return renderPage(el, 'kb-fitness');
});
