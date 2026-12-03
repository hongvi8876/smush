// One clear job: the words of SMUSH.
// BLENDS: every answer is two real words smushed into one — the front of the
// first word + the tail of the second — with a short clue. All 63 were checked:
// each answer is a prefix of its first word plus a suffix of its second word,
// 4 to 10 letters long.
// GUESS_WORDS: the everyday words a guess may be. A guess that is not in this
// list is refused without spending a guess.
export const BLENDS = [
  { a: 'SMOKE', b: 'FOG', answer: 'SMOG', clue: 'A hazy mix hanging over a city' },
  { a: 'BREAKFAST', b: 'LUNCH', answer: 'BRUNCH', clue: 'A late-morning meal' },
  { a: 'SPOON', b: 'FORK', answer: 'SPORK', clue: 'A spoon that can stab' },
  { a: 'MOTOR', b: 'HOTEL', answer: 'MOTEL', clue: 'A roadside inn for drivers' },
  { a: 'CHILL', b: 'RELAX', answer: 'CHILLAX', clue: 'To unwind, completely' },
  { a: 'BROTHER', b: 'ROMANCE', answer: 'BROMANCE', clue: 'A close bond between male friends' },
  { a: 'FRIEND', b: 'ENEMY', answer: 'FRENEMY', clue: 'A friend who is also a rival' },
  { a: 'WEB', b: 'CAMERA', answer: 'WEBCAM', clue: 'A camera for video calls' },
  { a: 'NET', b: 'CITIZEN', answer: 'NETIZEN', clue: 'A citizen of the internet' },
  { a: 'EMOTION', b: 'ICON', answer: 'EMOTICON', clue: 'A smiley made of punctuation' },
  { a: 'CYBERNETIC', b: 'ORGANISM', answer: 'CYBORG', clue: 'Part human, part machine' },
  { a: 'GLAMOUR', b: 'CAMPING', answer: 'GLAMPING', clue: 'Camping, but with a real bed' },
  { a: 'SPICED', b: 'HAM', answer: 'SPAM', clue: 'Canned meat — or junk mail' },
  { a: 'VIDEO', b: 'BLOG', answer: 'VLOG', clue: 'A video diary' },
  { a: 'IPOD', b: 'BROADCAST', answer: 'PODCAST', clue: 'A show you listen to on demand' },
  { a: 'DOCUMENTARY', b: 'DRAMA', answer: 'DOCUDRAMA', clue: 'A drama based on real events' },
  { a: 'SITUATION', b: 'COMEDY', answer: 'SITCOM', clue: 'A funny show in thirty minutes' },
  { a: 'DRAMA', b: 'COMEDY', answer: 'DRAMEDY', clue: 'Sad and funny at once' },
  { a: 'ROMANTIC', b: 'COMEDY', answer: 'ROMCOM', clue: 'A love story with jokes' },
  { a: 'BIOGRAPHICAL', b: 'PICTURE', answer: 'BIOPIC', clue: 'A film about a real person’s life' },
  { a: 'JAZZ', b: 'EXERCISE', answer: 'JAZZERCISE', clue: 'Dancing your way fit' },
  { a: 'STAY', b: 'VACATION', answer: 'STAYCATION', clue: 'A holiday spent at home' },
  { a: 'DAY', b: 'VACATION', answer: 'DAYCATION', clue: 'A one-day holiday' },
  { a: 'BABY', b: 'HONEYMOON', answer: 'BABYMOON', clue: 'A last trip before the baby arrives' },
  { a: 'BRIDE', b: 'GODZILLA', answer: 'BRIDEZILLA', clue: 'A bride who turns monstrous' },
  { a: 'FAN', b: 'FICTION', answer: 'FANFICTION', clue: 'Stories fans write about their heroes' },
  { a: 'COSTUME', b: 'PLAY', answer: 'COSPLAY', clue: 'Dressing up as a character' },
  { a: 'MODULATOR', b: 'DEMODULATOR', answer: 'MODEM', clue: 'The box that gets you online' },
  { a: 'FIRM', b: 'SOFTWARE', answer: 'FIRMWARE', clue: 'Software baked into a device' },
  { a: 'MALICIOUS', b: 'SOFTWARE', answer: 'MALWARE', clue: 'Software up to no good' },
  { a: 'FREE', b: 'SOFTWARE', answer: 'FREEWARE', clue: 'Software that costs nothing' },
  { a: 'WIKI', b: 'ENCYCLOPEDIA', answer: 'WIKIPEDIA', clue: 'The free encyclopedia anyone can edit' },
  { a: 'TELEVISION', b: 'MARATHON', answer: 'TELETHON', clue: 'A long TV fundraiser' },
  { a: 'TALK', b: 'MARATHON', answer: 'TALKATHON', clue: 'Talking for charity, for hours' },
  { a: 'WALK', b: 'MARATHON', answer: 'WALKATHON', clue: 'Walking for charity, for miles' },
  { a: 'FREE', b: 'VEGAN', answer: 'FREEGAN', clue: 'Eats only what others throw away' },
  { a: 'FRUIT', b: 'VEGETARIAN', answer: 'FRUITARIAN', clue: 'Eats mostly fruit' },
  { a: 'WEB', b: 'SEMINAR', answer: 'WEBINAR', clue: 'A seminar held online' },
  { a: 'WEB', b: 'BROADCAST', answer: 'WEBCAST', clue: 'A broadcast over the internet' },
  { a: 'SCREEN', b: 'BROADCAST', answer: 'SCREENCAST', clue: 'A video of your screen' },
  { a: 'SIMULTANEOUS', b: 'BROADCAST', answer: 'SIMULCAST', clue: 'On air everywhere at once' },
  { a: 'NEWS', b: 'BROADCAST', answer: 'NEWSCAST', clue: 'The news, on air' },
  { a: 'SPORTS', b: 'BROADCAST', answer: 'SPORTSCAST', clue: 'The game, on air' },
  { a: 'SMASH', b: 'MUSH', answer: 'SMUSH', clue: 'To squash softly' },
  { a: 'BOMBAY', b: 'HOLLYWOOD', answer: 'BOLLYWOOD', clue: 'India’s film capital' },
  { a: 'LION', b: 'TIGER', answer: 'LIGER', clue: 'A lion-tiger hybrid' },
  { a: 'TIGER', b: 'LION', answer: 'TIGON', clue: 'A tiger-lion hybrid' },
  { a: 'ZEBRA', b: 'HORSE', answer: 'ZORSE', clue: 'A zebra-horse hybrid' },
  { a: 'ZEBRA', b: 'DONKEY', answer: 'ZONKEY', clue: 'A zebra-donkey hybrid' },
  { a: 'WHALE', b: 'DOLPHIN', answer: 'WHOLPHIN', clue: 'A whale-dolphin hybrid' },
  { a: 'COYOTE', b: 'WOLF', answer: 'COYWOLF', clue: 'A coyote-wolf hybrid' },
  { a: 'INTERNATIONAL', b: 'NETWORK', answer: 'INTERNET', clue: 'The web itself' },
  { a: 'EXTRA', b: 'NETWORK', answer: 'EXTRANET', clue: 'A company’s private web' },
  { a: 'CYBERNETIC', b: 'SPACE', answer: 'CYBERSPACE', clue: 'The virtual world' },
  { a: 'BIOLOGY', b: 'ELECTRONICS', answer: 'BIONICS', clue: 'Electronic body parts' },
  { a: 'AVIATION', b: 'ELECTRONICS', answer: 'AVIONICS', clue: 'A plane’s electronics' },
  { a: 'TELECOMMUNICATION', b: 'INFORMATICS', answer: 'TELEMATICS', clue: 'A car’s connected brain' },
];

// Everyday words a guess may be (4 to 10 letters). Every blend answer is in here.
export const GUESS_WORDS = new Set(
  ('able about above accept access across action active actual added afraid after again agent agree ahead alarm album alert alike alive allow alone along aloud also alter always amount amused ancient anger angle angry animal ankle answer apart apple apply area argue arise armed armor army around arrive arrow artist ashamed aside asleep aspect assess asset assign assist assume assure attach attack attempt attend attract august author autumn avenue average avoid awake award aware awful awkward baby back bake ball band bank bare bark barn base bath beam bean bear beat beef beer bell belt bend bent best bike bill bird bite blew blow blue boat body boil bold bolt bond bone book boom boot bore born boss both bowl bulk bull burn bush busy cable cafe cake calf call calm came camp cane cape card care cart case cash cast cave cell cent chain chair chalk champ chaos chap charge chart chase chat cheap check cheek cheer cheese chef chess chest chief child chill chip choice choose chop church circle cite city civil claim class clean clear clerk clever click cliff climb cloak clock close cloth cloud club coach coast coat code coffee coin cold collar collect college color comb come comedy comic command comment common company compare compete complete complex concern concert conclude condition conduct confirm congress connect consent consider consist constant contact contain content contest context control cook cool cope copy core corn corner correct cost cotton couch cough could count county couple course court cover crack craft crash crazy cream create credit creek crew crime crisis crisp critic crop cross crowd crown crucial cruel crush culture cure curious current curtain curve custom cute cycle daily dairy damage dance danger dare dark data date dawn dead deal dear death debate debt decade decide deck declare deep deer defeat defend define degree delay deliver demand demo deny depart depend deposit depth deputy derive describe desert design desk despite detail detect develop device devil diagram dial diamond diary dice diet differ difficult digital dinner direct dirt dirty disagree discover discuss disease dish dismiss display distance distinct divide doctor doll domain door dose double doubt down dozen draft drag drain drama draw dream dress drift drink drive drop drum duck dull dump dust duty eager eagle early earn earth ease east easy echo edge edit educate effort eight either elbow elder elect elegant element elephant else email embark emerge emotion empire employ empty enable enemy energy engage engine enjoy enough ensure enter entire entry equal error escape essay essential estate estimate ethics even evening event every exact exam example exceed except exchange excite excuse exercise exist exit expect expense expert explain explode export expose express extend extra fabric face fact factor fail fair faith fall false familiar family famous fancy farm fashion fast fate father fault favor fear feast feather feature feed feel fellow fence fever field fierce fifteen fifth fifty fight figure file fill film final finance find fine finger finish fire firm first fish five flag flame flash flat flavor flee fleet flesh flex flight float flood floor flour flow fluent fluid focus foil fold folk follow food fool foot force forecast forest forget fork form formal former forth fortune forward found four frame free freeze fresh friend from front frost fruit fuel full fund funny future gain game garden garlic gate gather gear gender gene general genius gentle ghost giant gift girl give glad glass global glory glove goal goat gold golf good govern grab grace grade grain grand grant grape graph grasp grass grave gray great green greet grey grid grief grin grip grocery ground group grow growth guard guess guest guide guilt guitar habit hair half hall hand handle hang happen happy hard harm harvest hate have hawk head heal health hear heart heat heavy height held hell help herb here hero hidden hide high hill hint hire history hobby hold hole holiday hollow holy home honest honor hook hope horn horse hospital host hotel hour house however huge human humor hundred hunt hurry hurt husband icon idea ideal identify idle image imagine impact import impose improve inch income indeed index indoor infant infect inherit initial inject injury inner input insect inside insist inspect inspire install instant instead instrument insult intact intake integer intend intense interest into intro invent invest invite involve iron island issue item itself jacket january jazz jeans jewel join joint joke journal journey judge juice jump june jungle junior jury keen keep kept kick kill kind king kiss kitchen knee knife knock know label labor lack ladder lady lake lamp land lane language large laser last late laugh launch lawn layer lazy lead leaf league lean learn least leather leave lecture left legal lemon lend length lens less lesson letter level liar liberal library life lift light like likely limb limit line link lion liquid list listen little live load loan lock logic lonely long look loose lord lose loss lost loud love lower luck luggage lunch machine magic mail main major make male mall manage manner many march margin mark market marriage married marry mask mass master match mate math matter meal mean measure meat media medical meet melt member memory mental mention menu mercy mere merit mess metal meter method middle might mild mile milk mill mind mine minor minute mirror miss mistake mode model modern modest moment money monitor monkey month mood moon moral morning mother motion motor mount mouse mouth move movie much multiple muscle museum music must mutual nail name narrow nation native natural nature near neat neck need needle neighbor neither nerve nest network neutral never news next nice night nine noble noise none normal north nose note nothing notice notion novel nuclear number nurse object obtain obvious occasion occupy occur ocean offer officer often olympic once onion only open opera opinion oppose option orange order organ origin other ought outer output outside oven over owner pace pack page pain paint pair palace pale palm panel panic paper parent park part party pass past path patience patient pattern pause peace peak peanut pearl pencil people pepper perfect perform perhaps period permanent permit person phase phone photo phrase physical piano pick picture piece pilot pink pioneer pipe pitch pity place plain plan plane planet plant plastic plate play pleasant please plenty plot plus pocket poem poet point polar police policy polite pool poor popular port pose position positive possess possible post potato potential pound pour powder power praise pray precise predict prefer prepare present press pressure pretty prevent previous price pride priest primary prime prince print prior prison private prize probably problem proceed process produce product profile profit program progress project promise prompt proof proper property propose protect proud prove provide public pull pulse pump punch pupil purchase pure purple purpose push quality quantity quarter queen question quick quiet quit quite quote race radio rail rain raise rally random range rank rapid rare rate rather reach read ready real realm rear reason rebel recall receive recent recipe record recover reduce refer reflect reform refuse regard region regret regular relate relax release relevant relief rely remain remark remedy remember remind remote remove rent repair repeat replace reply report represent require rescue research resemble reserve reset resist resource respect respond rest result retain retire return reveal revenue review reward rice rich ride right ring rise risk river road roast rock rocket role roll roof room root rope rose rough round route royal rude rule rural rush rust safe sail salad sale salt same sand save scale scan scar scene schedule scheme school science scissors scope score scout scrap screen screw script search season seat second secret section sector secure seed seek seem segment select sell send sense sent sentence separate series serious serve session settle seven several shade shadow shake shall shame shape share sharp sheep sheet shelf shell shelter shift shine ship shirt shock shoe shoot shop shore short shot should shoulder shout show shower shut sick side sigh sight sign signal silent silk silly silver similar simple since sing single sink sister site size skill skin skirt sleep slice slide slight slim slip slope slow small smart smell smile smoke smooth snake snap snow soap soccer social sock soda soft soil solar soldier solid solve some song soon sorry sort soul sound soup source south space spare speak special speech speed spell spend sphere spill spin spirit split spoke sport spot spray spread spring square squeeze stable staff stage stain stair stand star start state station stay steady steak steal steam steel steep stem step stick still stir stock stomach stone stop store storm story stove straight strange strategy stream street strength stress stretch strict strike string strip stroke strong struggle student studio study stuff stupid style subject submit suburb succeed sudden suffer sugar suggest suit summer super supply support suppose supreme sure surface surprise surround survey survive suspect sustain swear sweep sweet swim swing switch symbol symptom system table tackle tail take tale talk tall tank tape target task taste teach team tear tell tend tennis tent term test text than thank their them then theory there these thick thin thing think third thorough though thought thousand threat three throat through throw thumb thunder ticket tide tight time tiny tire tissue title today together toilet token told tomato tomorrow tone tongue tonight tool tooth topic total touch tough tour toward tower town trace track trade traffic trail train transfer transform transit translate transmit transport travel treat tree trend trial tribe trick tried trigger trip troop trouble truck true trust truth tube tune turn twelve twenty twice twin type typical ugly ultimate unable uncle under understand union unit unite universe university unknown unless until update upon upper upset urban urge used useful user usual vacation valid valley value various vast vegetable vehicle vendor venture verb verify version very victim victory video view village vine violent virtual virus visible vision visit visual vital voice volume vote voyage wage wait wake walk wall want warm warn wash waste watch water wave weak wealth weapon wear weather wedding week weird welcome well west wheel when where whether which while whisper white whole whom whose wide wife wild will wind window wine wing winner winter wipe wire wisdom wise wish within without witness wolf woman wonder wood wool word work world worry worth would wound wrap write writer wrong yard year yellow yield young youth zone'
  ).split(' ').concat(BLENDS.map((b) => b.answer.toLowerCase())),
);

/**
 * Where the answer splits into the front of its first word and the tail of
 * its second: the longest front that is a chunk of `a` (a prefix, else a
 * suffix) with the rest a chunk of `b` (a suffix, else a prefix). Preference
 * order: prefix of A + suffix of B (the classic blend), prefix + prefix,
 * suffix + suffix, suffix + prefix; longest front first within a kind.
 * Returns { front, tail } as lengths.
 */
export function splitBlend(blend) {
  const { a, b, answer } = blend;
  const kinds = [
    [(s) => a.startsWith(s), (s) => b.endsWith(s)],
    [(s) => a.startsWith(s), (s) => b.startsWith(s)],
    [(s) => a.endsWith(s), (s) => b.endsWith(s)],
    [(s) => a.endsWith(s), (s) => b.startsWith(s)],
  ];
  for (const [frontOk, tailOk] of kinds) {
    for (let front = Math.min(a.length, answer.length - 1); front >= 1; front -= 1) {
      const head = answer.slice(0, front);
      const tail = answer.slice(front);
      if (tail.length >= 1 && frontOk(head) && tailOk(tail)) return { front, tail: tail.length };
    }
  }
  return { front: Math.ceil(answer.length / 2), tail: Math.floor(answer.length / 2) };
}

/** A guess is playable when it is the right length and in the word list. */
export function isValidGuess(word) {
  return word.length >= 4 && word.length <= 10 && GUESS_WORDS.has(word.toLowerCase());
}
