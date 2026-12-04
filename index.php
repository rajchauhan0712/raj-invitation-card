<?php
/**
 * રાજ સાથે મેશ્વા · લગ્ન નિમંત્રણ
 * All editable content lives in the $inv array below.
 */
declare(strict_types=1);

$asset = 'assets';

function e(string $s): string { return htmlspecialchars($s, ENT_QUOTES, 'UTF-8'); }
/** escape, then turn "\n" into <br> */
function eb(string $s): string { return nl2br(e($s), false); }

function gcal(string $title, string $start, string $end, string $location, string $details = ''): string {
    $q = ['action' => 'TEMPLATE', 'text' => $title, 'dates' => "$start/$end", 'ctz' => 'Asia/Kolkata', 'location' => $location];
    if ($details !== '') $q['details'] = $details;
    return 'https://calendar.google.com/calendar/render?' . http_build_query($q, '', '&', PHP_QUERY_RFC1738);
}
function gmaps_search(string $q): string { return 'https://www.google.com/maps/search/?' . http_build_query(['api' => 1, 'query' => $q], '', '&', PHP_QUERY_RFC1738); }
function gmaps_dir(string $q): string { return 'https://www.google.com/maps/dir/?' . http_build_query(['api' => 1, 'destination' => $q], '', '&', PHP_QUERY_RFC1738); }

$inv = [
    'title'  => 'રાજ સાથે મેશ્વા · લગ્ન નિમંત્રણ',
    // Handmade paper background: 'beige' (like the printed card), 'cream' or 'rose'. Preview with index.php?paper=rose
    'paper'  => 'rose',
    'groom'  => 'ચિ. રાજ',
    'bride'  => 'સૌ. કાં. મેશ્વા',
    'groom_parents' => "સુપૌત્ર: ગં. સ્વ. મંજુલાબેન તથા સ્વ. શ્રી શિવરામભાઈ ચૌહાણ\nસુપુત્ર: અં. સૌ. નંદિનીબેન તથા શ્રી કમલેશભાઈ ચૌહાણ",
    'groom_place'   => 'ગામ કુકમા, હાલે તુમસર (મહારાષ્ટ્ર)',
    'bride_parents' => "સુપૌત્રી: અં. સૌ. લીલાબેન તથા શ્રી મહેન્દ્રભાઈ રાઠોડ\nસુપુત્રી: અં. સૌ. પીનાબેન તથા શ્રી સતીષભાઈ રાઠોડ",
    'bride_place'   => 'ગામ મેઘેપર, હાલ મુકામ સાણંદ (ગુજરાત)',

    // Wedding date (IST) – used for countdown and calendar link
    'wedding_ts'    => (new DateTimeImmutable('2027-03-02 16:00:00', new DateTimeZone('Asia/Kolkata')))->getTimestamp(),
    'cover_date'    => '૦૨ · ૦૩ · ૨૦૨૭',
    'reveal_text'   => 'મળીએ ૨ માર્ચ ૨૦૨૭ ના રોજ 🎉',

    'venue' => [
        'name'    => 'જલધારા પાર્ટી પ્લોટ',
        'address' => "કોલટ રોડ, કૃષ્ણનગર સોસાયટી,\nસાણંદ, જિ. અમદાવાદ, ગુજરાત – ૩૮૨૧૧૦",
        'copy'    => 'જલધારા પાર્ટી પ્લોટ, કોલાટ રોડ, કૃષ્ણનગર સોસાયટી, સાણંદ, જિ. અમદાવાદ, ગુજરાત – ૩૮૨૧૧૦',
        'query'   => 'Jaldhara Party Plot Kolat Road Krishnanagar Society Sanand Gujarat 382110',
    ],

    // Event cards: icon = symbol id from the SVG sprite below
    'events' => [
        [
            'icon' => 'ganesh', 'weekday' => 'રવિવાર', 'day' => '૨૮', 'month' => 'ફેબ્રુઆરી ૨૦૨૭',
            'title' => 'માંગલિક કાર્યક્રમ', 'title_small' => false, 'sub' => 'મહા વદ ૮ · સંવત ૨૦૮૩',
            'rows' => [['samorta', 'સમોરતા', 'સાંજે ૭'], ['ganesh', 'ગણેશ સ્થાપના', 'સાંજે ૮'], ['pithi', 'પીઠી', 'સાંજે ૮:૩૦']],
        ],
        [
            'icon' => 'garba', 'weekday' => 'સોમવાર', 'day' => '૦૧', 'month' => 'માર્ચ ૨૦૨૭',
            'title' => 'મંડપ · ગ્રહશાંતિ · રાસ ગરબા', 'title_small' => true, 'sub' => 'મહા વદ ૯ · સંવત ૨૦૮૩',
            'rows' => [['mandap', 'મંડપ રોપણ', 'સવારે ૮:૩૦'], ['grah', 'ગ્રહશાંતિ', 'સવારે ૧૦:૧૫'], ['garba', 'રાસ ગરબા', 'રાત્રે ૮']],
        ],
        [
            'icon' => 'varghodo', 'weekday' => 'મંગળવાર', 'day' => '૦૨', 'month' => 'માર્ચ ૨૦૨૭',
            'title' => 'વરઘોડો · હસ્તમેળાપ', 'title_small' => false, 'sub' => 'મહા વદ ૧૦ · શુભ લગ્નતિથિ',
            'rows' => [['varghodo', 'વરઘોડો', 'બપોરે ૩'], ['hasta', 'હસ્તમેળાપ', 'સાંજે ૪']],
        ],
    ],

    'family' => [
        ['label' => '॥ રૂડું મામેરું શોભાવશે ॥', 'heading' => 'નાની મા અને મામા',
         'text' => "ગં. સ્વ. કાન્તાબેન પુરુષોત્તમભાઈ ટાંક\nઅને મામા શ્રી અશોકભાઈ પુરુષોત્તમભાઈ ટાંક"],
        ['label' => '॥ મીઠો ટહુકો ॥', 'heading' => 'અમારા ભાઈનાં લગ્નમાં જરૂરથી પધારશો',
         'text' => "અં. સૌ. ખુશી કુંજકુમાર શાહ\nશ્રી કુંજકુમાર હિતેશભાઈ શાહ", 'bold' => 'તેમજ કશિશ, આરાધ્યા, રોમાંશી, રુદ્ર'],
    ],
    'vinit' => [
        'text'  => "શ્રી કમલેશભાઈ શિવરામભાઈ ચૌહાણ\nઅં. સૌ. નંદિનીબેન કમલેશભાઈ ચૌહાણ",
        'text2' => "શ્રી વિનેશભાઈ · અં. સૌ. હર્ષાબેન ચૌહાણ\nશ્રી દિનેશભાઈ · અં. સૌ. ભાવનાબેન ચૌહાણ",
    ],

    'reception' => [
        'kicker' => 'આશીર્વાદ સમારોહ તેમજ સ્વરુચિ ભોજ',
        'title'  => 'ચિ. રાજ સંગ સૌ. કાં. મેશ્વા',
        'intro'  => 'નાં શુભ લગ્ન પ્રસંગે આયોજિત સ્વરુચિ ભોજમાં સહપરિવારની ઉપસ્થિતિ પ્રાર્થનીય છે.',
        'date'   => 'રવિવાર, તા. ૦૭-૦૩-૨૦૨૭',
        'time'   => 'રાત્રે ૮:૦૦ થી આપના આગમન સુધી.',
        'place'  => "બાલાજી લોન, સ્ટેશન રોડ,\nતુમસર (મહારાષ્ટ્ર).",
        'query'  => 'Balaji Lawn Station Road Tumsar Maharashtra',
    ],
];

$papers = ['beige', 'cream', 'rose'];
$paper  = in_array($_GET['paper'] ?? '', $papers, true) ? $_GET['paper'] : $inv['paper'];

$v = $inv['venue'];
$wedCal = gcal('Raj weds Meshwa - Wedding', '20270302T160000', '20270302T200000',
    'Jaldhara Party Plot, Kolat Road, Krishnanagar Society, Sanand, Gujarat 382110',
    'Raj & Meshwa wedding - Hastmelap at 4 PM');
$recCal = gcal('Raj & Meshwa - Aashirwad Samaroh & Swaruchi Bhoj', '20270307T200000', '20270307T230000',
    'Balaji Lawn, Station Road, Tumsar, Maharashtra');

$js = [
    'groom'       => $inv['groom'],
    'bride'       => $inv['bride'],
    'countdownTs' => $inv['wedding_ts'],
    'copyAddress' => $v['copy'],
    'revealText'  => $inv['reveal_text'],
];
?>
<!DOCTYPE html>
<html lang="gu">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1, viewport-fit=cover">
<title><?= e($inv['title']) ?></title>
<link href="https://fonts.googleapis.com/css2?family=Noto+Serif+Gujarati:wght@400;600;700&family=Noto+Sans+Gujarati:wght@400;500&family=Playfair+Display:wght@500;700&display=swap" rel="stylesheet">
<link rel="stylesheet" href="<?= $asset ?>/style.css">
<style>:root{--paper:url("paper-<?= e($paper) ?>.jpg")}</style>
</head>
<body class="lock paper-<?= e($paper) ?>"><svg width="0" height="0" style="position:absolute" aria-hidden="true"><defs><symbol id="i-samorta" viewBox="0 0 48 48"><path d="M7 12Q24 42 41 12"/><circle cx="12" cy="20" r="2.6"/><circle cx="17" cy="27" r="2.6"/><circle cx="24" cy="30" r="2.6"/><circle cx="31" cy="27" r="2.6"/><circle cx="36" cy="20" r="2.6"/><circle cx="24" cy="38" r="3.5"/><path d="M24 41v5"/></symbol><symbol id="i-ganesh" viewBox="0 0 48 48"><path d="M18 12L21 6L24 10L27 6L30 12Z"/><path d="M17 15Q24 11 31 15L30 28Q24 32 18 28Z"/><path d="M17 16Q5 14 6 26Q8 35 17 30"/><path d="M31 16Q43 14 42 26Q40 35 31 30"/><path d="M24 20V35Q24 41 29 40"/><path d="M19 30Q16 34 20 37"/><circle cx="20.5" cy="21" r="1"/><circle cx="27.5" cy="21" r="1"/></symbol><symbol id="i-pithi" viewBox="0 0 48 48"><path d="M9 26H39Q39 41 24 41Q9 41 9 26Z"/><path d="M13 26Q24 12 35 26"/><path d="M24 12Q28 8 32 9Q30 14 24 12Z"/><path d="M8 17L11 20M40 17L37 20M24 3V7"/></symbol><symbol id="i-mandap" viewBox="0 0 48 48"><path d="M9 19Q24 1 39 19"/><path d="M7 19H41"/><path d="M12 19V43M36 19V43"/><path d="M7 43H41"/><path d="M18 43V32Q24 25 30 32V43"/><path d="M24 7V3"/></symbol><symbol id="i-grah" viewBox="0 0 48 48"><path d="M11 33H37L33 43H15Z"/><path d="M24 6Q33 16 27 23Q32 23 29 30Q24 34 19 30Q15 25 21 21Q16 16 24 6Z"/></symbol><symbol id="i-garba" viewBox="0 0 48 48"><path d="M17 23Q9 32 17 41H31Q39 32 31 23Z"/><path d="M19 23V19H29V23"/><circle cx="20" cy="31" r="1.6"/><circle cx="28" cy="31" r="1.6"/><circle cx="24" cy="36" r="1.6"/><path d="M24 17Q29 11 24 5Q19 11 24 17Z"/></symbol><symbol id="i-varghodo" viewBox="0 0 48 48"><path d="M13 42Q13 29 20 23L18 11L24 15Q29 12 34 17Q39 23 37 29L42 33L35 35Q31 33 31 37V42"/><circle cx="30" cy="20" r="1.3"/><path d="M20 23Q15 25 14 31M21 18L16 20"/></symbol><symbol id="i-hasta" viewBox="0 0 48 48"><circle cx="18" cy="29" r="10"/><circle cx="30" cy="29" r="10"/><path d="M24 14Q20 7 15 10Q13 14 24 21Q35 14 33 10Q28 7 24 14Z"/></symbol></defs></svg>

<div id="cover"><div id="decor"></div>
  <div class="ct"><span style="font-size:12px;opacity:.85">॥ શ્રી રાજ શ્યામાજી સહાય ॥</span><br>॥ શ્રી પ્રાણનાથાય નમઃ ॥<br>॥ શ્રી અક્ષરાતીતાય નમઃ ॥</div>
  <div class="gate" id="book"><div class="gin"><div class="glow"><span>રાજ<br><em>સાથે</em><br>મેશ્વા</span></div>
    <div class="dl dd1"></div><div class="dr2 dd1"></div></div><svg class="arcf2" viewBox="0 0 300 400" preserveAspectRatio="none"><path d="M0,400 V170 C0,140 20,125 40,120 C35,95 60,80 85,85 C85,55 115,35 150,0 C185,35 215,55 215,85 C240,80 265,95 260,120 C280,125 300,140 300,170 V400 Z" fill="none" stroke="#8c6a22" stroke-width="9" vector-effect="non-scaling-stroke"/><path d="M0,400 V170 C0,140 20,125 40,120 C35,95 60,80 85,85 C85,55 115,35 150,0 C185,35 215,55 215,85 C240,80 265,95 260,120 C280,125 300,140 300,170 V400 Z" fill="none" stroke="#fff0b8" stroke-width="3" vector-effect="non-scaling-stroke"/></svg><i class="fin"></i><i class="pil pl"></i><i class="pil pr"></i><div class="dori" id="dori"><div class="ln"></div><div class="bd3"></div><div class="fr3"></div><span class="dh">↓ દોરી ખેંચો</span></div>
    <div class="seal"><img alt="R &amp; M" src="<?= $asset ?>/seal.png"></div></div>
  <div class="cb"><span class="lbl">શુભ લગ્ન પત્રિકા</span><span class="dt2"><?= e($inv['cover_date']) ?></span></div>
  <div id="tap">દ્વારની દોરી ખેંચીને દ્વાર ખોલો</div>
</div>
<div id="petals"></div>
<div class="corner c1"></div><div class="corner c2"></div><div class="corner c3"></div><div class="corner c4"></div>

<section id="s1">
  <div class="arch">
    <img class="deity" alt="" src="<?= $asset ?>/deity.png">
    <img class="logo" alt="R &amp; M" src="<?= $asset ?>/logo.png">
    <p class="sm rv" style="color:var(--wine);font-weight:500">॥ શ્રી રાજ શ્યામાજી સહાય ॥</p>
    <p class="kicker" style="margin-top:10px">પ્રણામ</p>
    <p class="sm rv">પ્રભુતામાં પગલાં માંડે, શ્યામાજી તારા બાળ,<br>સઘળું સોંપ્યું તુજને, ધણી લેજો તમે સંભાળ.</p>
    <div class="orn"></div>
    <h1 class="names" id="n1" aria-label="<?= e($inv['groom']) ?>"></h1>
    <p class="sm" id="p1" style="opacity:0;transition:opacity 1s"><?= eb($inv['groom_parents']) ?><br><span class="gold"><?= e($inv['groom_place']) ?></span></p>
    <p class="gold" style="font-size:24px;margin:6px 0;font-family:var(--g);font-weight:600">સાથે</p>
    <h1 class="names" id="n2" aria-label="<?= e($inv['bride']) ?>"></h1>
    <p class="sm" id="p2" style="opacity:0;transition:opacity 1s"><?= eb($inv['bride_parents']) ?><br><span class="gold"><?= e($inv['bride_place']) ?></span></p>
    <p class="sm rv" style="margin-top:16px">શુભ લગ્નપ્રસંગે આપને સહકુટુંબ ભાવભર્યું નિમંત્રણ છે.</p>
  </div>
  <div class="arrow">⌄</div>
</section>

<section id="s2">
  <p class="kicker rv">SAVE THE DATE</p>
  <h2 class="rv" style="font-size:28px">તારીખ જાણવા ટેસલ ખેંચો</h2>
  <div class="rodwrap" id="rw">
    <div class="rod" style="top:0"></div>
    <div class="scroll" id="sc">
      <div class="gold" style="font-size:13px;letter-spacing:.2em">મંગળવાર</div>
      <div class="dd">૦૨</div><div class="ss">માર્ચ ૨૦૨૭</div>
      <div class="tt">મહા વદ ૧૦ · સંવત ૨૦૮૩<br>હસ્તમેળાપ સાંજે ૪ વાગ્યે</div>
    </div>
    <div class="rod b" id="rod2" style="top:0"></div>
    <div class="tassel" id="ts"><div class="str"></div><div class="bd"></div><div class="fr"></div></div>
    <div class="hand" id="hd">👆</div>
  </div>
  <span class="hint" id="hint">ટેસલને નીચે ખેંચો</span>
  <div id="cd"><div><b id="d">0</b><span>દિવસ</span></div><div><b id="h">0</b><span>કલાક</span></div><div><b id="m">0</b><span>મિનિટ</span></div><div><b id="sec">0</b><span>સેકંડ</span></div></div>
  <a class="btn" target="_blank" rel="noopener" href="<?= e($wedCal) ?>">📅 કેલેન્ડરમાં ઉમેરો</a>
</section>

<section id="fest">
  <p class="kicker rv">શુભ અવસરનાં સુગંધી પુષ્પો</p>
  <h2 class="rv" style="font-size:28px">લગ્નના કાર્યક્રમો</h2>
  <div class="car" id="car">
<?php foreach ($inv['events'] as $ev): ?>
    <div class="card"><div class="ch"><span class="ic"><svg class="gi"><use href="#i-<?= e($ev['icon']) ?>"/></svg></span><div class="wd"><?= e($ev['weekday']) ?></div><div class="dn"><?= e($ev['day']) ?></div><div class="mn"><?= e($ev['month']) ?></div></div>
      <div class="cbd"><h3<?= $ev['title_small'] ? ' class="s"' : '' ?>><?= e($ev['title']) ?></h3><p class="sub"><?= e($ev['sub']) ?></p><div class="orn" style="--ivory:#5a1727;margin:10px auto"></div><div class="rows">
<?php foreach ($ev['rows'] as [$ico, $label, $time]): ?>
        <div><svg class="gi r"><use href="#i-<?= e($ico) ?>"/></svg><span><?= e($label) ?></span><i></i><b><?= e($time) ?></b></div>
<?php endforeach; ?>
      </div></div></div>
<?php endforeach; ?>
  </div>
  <div class="dots" id="dots"><?php foreach ($inv['events'] as $i => $_): ?><i<?= $i === 0 ? ' class="on"' : '' ?>></i><?php endforeach; ?></div>
</section>

<section id="fam">
  <p class="kicker rv">આશીર્વાદ અને સ્નેહ</p>
<?php foreach ($inv['family'] as $f): ?>
  <div class="box rv"><p class="gold" style="font-size:13px"><?= e($f['label']) ?></p><h3><?= e($f['heading']) ?></h3>
    <p class="sm"><?= eb($f['text']) ?><?php if (!empty($f['bold'])): ?><br><b style="color:var(--wine)"><?= e($f['bold']) ?></b><?php endif; ?></p></div>
<?php endforeach; ?>
  <div class="box rv"><p class="gold" style="font-size:13px">॥ વિનીત ॥</p>
    <p class="sm"><?= eb($inv['vinit']['text']) ?></p>
    <p class="gold" style="font-size:13px;margin-top:10px">॥ લિ. સ્નેહાધીન ॥</p>
    <p class="sm"><?= eb($inv['vinit']['text2']) ?></p></div>
</section>

<section id="loc">
  <p class="kicker rv">શુભ લગ્ન સ્થળ</p>
  <h2 class="rv" style="font-size:28px">કેવી રીતે પહોંચશો</h2>
  <a class="mapcard" target="_blank" rel="noopener" href="<?= e(gmaps_search($v['query'])) ?>">
    <svg viewBox="0 0 320 190"><rect width="320" height="190" fill="#f4ead6"/><path d="M0 130 Q80 100 160 120 T320 90" stroke="#fff" stroke-width="14" fill="none"/><path d="M60 0 L90 190" stroke="#fff" stroke-width="9"/><path d="M230 0 L200 190" stroke="#fff" stroke-width="9"/><ellipse cx="260" cy="40" rx="42" ry="22" fill="#cfe3dd"/>
    <path class="route" d="M40 170 Q90 120 150 125 T250 70" stroke="#6e1f2f" stroke-width="3" fill="none"/>
    <g class="pin"><path d="M250 68 c-14-18-14-34 0-34 s14 16 0 34z" fill="#6e1f2f"/><circle cx="250" cy="48" r="5" fill="#fff8e9"/></g></svg>
    <div style="padding:10px;font-size:12px;background:#fffdf6">નકશો ખોલવા ટેપ કરો</div></a>
  <h3 class="rv"><?= e($v['name']) ?></h3>
  <p class="sm rv" id="addr"><?= eb($v['address']) ?></p>
  <div style="margin-top:12px">
    <a class="btn" target="_blank" rel="noopener" href="<?= e(gmaps_dir($v['query'])) ?>">➤ દિશા મેળવો</a>
    <a class="btn o" href="#loc" id="cp">એડ્રેસ કૉપી કરો</a></div>
</section>

<?php $r = $inv['reception']; ?>
<section id="rec">
  <div class="rec rv">
    <p class="kicker" style="color:var(--gold2)"><?= e($r['kicker']) ?></p>
    <h2 style="color:var(--gold2);font-size:24px"><?= e($r['title']) ?></h2>
    <div class="orn" style="--ivory:#5a1727"></div>
    <p class="sm" style="color:#f3dcc6"><?= e($r['intro']) ?></p>
    <p class="dd2"><?= e($r['date']) ?></p>
    <p class="sm" style="color:var(--gold2)"><?= e($r['time']) ?></p>
    <p class="sm" style="color:#f3dcc6;margin-top:12px"><b style="color:var(--gold2)">સ્થળ :</b><br><?= eb($r['place']) ?></p>
    <div style="margin-top:14px">
      <a class="btn g" target="_blank" rel="noopener" href="<?= e(gmaps_dir($r['query'])) ?>">➤ દિશા મેળવો</a>
      <a class="btn g o" target="_blank" rel="noopener" href="<?= e($recCal) ?>">📅 કેલેન્ડરમાં ઉમેરો</a>
    </div>
  </div>
</section>

<section class="final" id="end">
  <img class="mand sm1" alt="" src="<?= $asset ?>/mandap.png">
  <h2 class="rv" style="font-size:26px">આપની હાજરી અમને પ્રેમથી ભીંજવશે</h2>
  <div class="orn" style="--ivory:#5a1727"></div>
  <p class="sm rv">અમારી હાર્દિક ભાવના હોવા છતાં આપને રૂબરૂ મળી ન શકાયું હોય તો આ કંકોત્રીને રૂબરૂ મળ્યા તુલ્ય સમજી શુભ અવસર પર પધારવા કૃપા કરશો.</p>
  <p class="rv" style="margin-top:18px;font-family:var(--g);color:var(--gold2)">શ્રીમતી મંજુલાબેન શિવરામભાઈ ચૌહાણ તથા<br>સમસ્ત ચૌહાણ પરિવારનાં પ્રેમ પ્રણામ</p>
  <p class="rv" style="margin-top:22px;font-size:13px;opacity:.8">॥ શ્રી પ્રાણનાથાય નમઃ ॥</p>
</section>

<script>window.INVITE = <?= json_encode($js, JSON_UNESCAPED_UNICODE | JSON_UNESCAPED_SLASHES | JSON_HEX_TAG | JSON_HEX_AMP) ?>;</script>
<script src="<?= $asset ?>/app.min.js"></script>
</body>
</html>
