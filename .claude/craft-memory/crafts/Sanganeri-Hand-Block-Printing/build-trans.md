# Lane "trans": a second reading of the Hindi and Urdu

Sanganeri Hand Block Printing. Branch `craft-lane/sng-trans`, from `deploy/craft-lane/sng-base` at `e78d5b0c`. One agent, no subagents, 2026-12-03. The rules are decision 0117.

## File

- `chapters/13-reading.html`, and only it.

## What was checked

All 56 translated units, each in Hindi and in Urdu, against their English:

- the label under the switch;
- the student version's line under its title, and its two sub-headings;
- the four sentences of the opening;
- the twelve chapter sentences, with their link labels;
- the glossary's note and the glosses of all 36 terms.

A script compared each unit with its English and found no difference in any of these:

- every `data-src`, in the same order;
- every number (1703, 1727, 2025, 96.9%, 2021, 100 g, 70 to 85 g, 3-5, 1947, 14 to 17);
- every link target;
- `lang`, `data-script` and `dir` on each language's span;
- no Arabic script in Hindi and no Devanagari in Urdu;
- no Latin outside a `lang="en"` mark;
- every Urdu number isolated with `dir="ltr"`.

No citation, number, name or script error was found. The errors were in meaning, grammar, the craft's terms in Hindi and the label.

## Stitch

The stitch passes with the six kin crafts and `--fetch`: 749 cited sentences, 117 sources, 80 numbered figures. The counts are unchanged, since no sentence was added or removed. The stitched `index.html` differed from the craft branch only in this chapter's 23 lines, and it is left for the lead to stitch.

## Fixes, passage by passage

### Label (three places)

- **Under the switch, English.**
  - Before: "…not yet reviewed by a reader of either language. The craft's name and terms, the names of people and places, every number and every citation stay as they are in English."
  - After: "…checked against the English by a second AI reading, and not yet reviewed by a person who reads either language. The craft's name, the names of people and places, every number and every citation stay as they are in English; the craft's own words are written in Devanagari in Hindi and stay in Latin letters in Urdu."
- **Student version line and glossary note, Hindi.**
  - Before: "KalaVigyan का मशीनी अनुवाद, जिसे अभी हिन्दी के किसी पाठक ने नहीं जाँचा है।"
  - After: "KalaVigyan का मशीनी अनुवाद, जिसे एक AI ने दूसरी बार पढ़कर अंग्रेज़ी से मिलाया और जाँचा है; हिन्दी पढ़ने वाले किसी व्यक्ति ने इसे अभी नहीं जाँचा है।"
  - The glossary's "शब्द, नाम और स्रोत अंग्रेज़ी की तरह रखे गए हैं" is no longer true of the terms. It now reads "सूची के शब्द, नाम और स्रोत अंग्रेज़ी की तरह रखे गए हैं; अर्थों के भीतर शिल्प के अपने शब्द देवनागरी में लिखे गए हैं।"
- **Student version line and glossary note, Urdu.**
  - Before: "…کا مشینی ترجمہ، جسے ابھی اردو کے کسی قاری نے نہیں جانچا۔"
  - After: "…کا مشینی ترجمہ، جسے ایک AI نے دوسری بار پڑھ کر انگریزی سے ملایا اور جانچا ہے؛ اردو پڑھنے والے کسی شخص نے اسے ابھی نہیں جانچا۔"

### Meaning

1. **Student version line, both languages.** The translations dropped "and leading to the chapter that tells it in full".
   - Hindi before: "…हर वाक्य पन्ने की तरह स्रोत सहित।"
   - Hindi after: "…हर वाक्य पन्ने के वाक्यों की तरह स्रोत सहित है और उस अध्याय तक ले जाता है जो उसे पूरा बताता है।"
   - Urdu before: "…ہر جملہ صفحے کی طرح ماخذ کے ساتھ۔"
   - Urdu after: "…ہر جملہ صفحے کے جملوں کی طرح ماخذ کے ساتھ ہے اور اس باب تک لے جاتا ہے جو اسے پوری طرح بیان کرتا ہے۔"
2. **Sub-heading "The opening, as the page begins".** The translations dropped "as the page begins".
   - Hindi: "पन्ने की शुरुआत" became "शुरुआत, जैसे पन्ना शुरू होता है".
   - Urdu: "صفحے کا آغاز" became "آغاز، جیسے صفحہ شروع ہوتا ہے".
3. **Chapter sentence 9, dabu (`756e697b`), Hindi.** "Acts as" had become "acts like", which softens it.
   - Before: "यांत्रिक प्रतिरोध की तरह काम करता है"
   - After: "यांत्रिक प्रतिरोध का काम करता है"
4. **Chapter sentence 11 and the dhawai gloss (`a207a83e`), Hindi.** "Reddish hue" had become "red tint", which strengthens it. The Urdu already said سرخی مائل.
   - Before: "ज़रूरी लाल आभा"
   - After: "ज़रूरी लालिमा लिए रंगत"
5. **Chapter sentence 15, the 2025 study (`afe409cc`).** "Marketing tool" had become "sales tool", which narrows it.
   - Hindi: "बिक्री के साधन" became "मार्केटिंग के साधन".
   - Urdu: "فروخت کے ذریعے" became "مارکیٹنگ کے ذریعے".
6. **tapai gloss (`4f95852b`), Urdu.** سفیدی (کرنا) reads as whitewashing a wall.
   - Before: "دھوپ میں سفیدی، … کی جاتی ہے۔"
   - After: "دھوپ میں سفید کرنا، … کیا جاتا ہے۔"
7. **Dhoondh gloss (`4e582670`).** "Bleachers", the people, had become a bleaching agent (Hindi विरंजक) or whitewashers (Urdu سفیدی کرنے والے). "An asset" had become "a boon" (वरदान, نعمت), which strengthens it.
   - Hindi before: "रँगरेज़ों और विरंजकों के लिए वरदान साबित हुए"
   - Hindi after: "रँगरेज़ों और कपड़ा सफ़ेद करने वालों के लिए लाभदायक साबित हुए"
   - Urdu before: "رنگریزوں اور سفیدی کرنے والوں کے لیے نعمت ثابت ہوئے"
   - Urdu after: "رنگریزوں اور کپڑا سفید کرنے والوں کے لیے فائدہ مند ثابت ہوئے"
8. **ghat gloss (`f61cea41`), Hindi.** The Latin *dhobis* only repeated the Hindi word for washerwomen beside it, so it was dropped.
   - Before: "धोबिनें, *dhobis*, कपड़ा धोती हैं"
   - After: "धोबिनें कपड़ा धोती हैं"

### Grammar

9. **Chapter sentence 6, rekh, chirai and datai (`76c52386`).** Three blocks are the subject, so the verb is plural.
   - Hindi: "लगता है" became "लगते हैं".
   - Urdu: "لگتا ہے" became "لگتے ہیں".
10. **Opening sentence 3, tapai (`8554c29f 1683035f`), Urdu.** کھار (alkali) is masculine, as the Hindi क्षार is.
    - Before: "گوبر کی کھار"
    - After: "گوبر کا کھار"
11. **Chapter sentence 8, harda and syahi (`7f178718`), Urdu.** Without a vowel mark, ٹینک is also the spelling of "tank".
    - Before: "ٹینک ایسڈ"
    - After: "ٹینِک ایسڈ"

### The craft's terms in Hindi (27 places)

Every Hindi passage kept the craft's terms in Latin italics. As this lane's brief asks, each is now written as the word is written in Hindi, in plain Devanagari, with no italic, as Kutch Ajrakh writes हरड़ and मजीठ. The places are:

- the opening's sentence 3;
- chapter sentences 5 to 9 and 11;
- the glosses of kali mitti, jaggery, peela karna, bhant, safa and Kharadi.

The terms became:

| Before | After |
|---|---|
| *tapai* | तपाई |
| *buti*, *buta*, *jhar* | बूटी, बूटा, झाड़ |
| *bel*, *jaali* | बेल, जाली |
| *rekh*, *chirai*, *datai* | रेख, चिराई, दताई |
| *harda* (4 places) | हरड़ा |
| *peela karna* | पीला करना |
| *harda rangai* | हरड़ा रँगाई |
| *syahi* (2), *syahi begar* | स्याही, स्याही बेगर |
| *dabu* (2) | दाबू |
| *neel rangai* | नील रँगाई |
| *dhawai* | धवई |
| *kasim* | कसीम |
| *shisham*, *gurjan*, *ardu* | शीशम, गुर्जन, अरडू |

The brief gave five spellings. Two of them changed, and the reasons are:

- **स्याही, not सियाही.** स्याही is the standard Hindi spelling of the word for ink, from which syahi comes, and it matches the sources' *syahi* and *syahee*, which have no vowel between s and y. सियाही is a spoken variant.
- **हरड़ा, not हरड़.** The sources spell the word *harda* and *harde*. The printed Hindi dye card that the field team photographed for this page writes it हरडा (chapter 14, row 5). ड़ with the dot is the standard Hindi letter for that sound. हरड़, which Kutch Ajrakh uses, is the dictionary headword; हरड़ा is the craft's word.
- **रँगाई.** Compounds take the spelling the passages already use for the everyday word.

Three groups of words stay as they were:

- **Names.** The craft's name, people's and places' names (Sanganer, Bagru, Chhipa, Chippa, Amanishah Nallah, Dravyavati and the rest), GI, V&A and the sources' names stay in Latin letters, as the page's convention is.
- ***chappa*.** It stays in Latin in both languages. It is the source's own spelling of the root from which Incredible India derives *Chippa*, a name the page keeps in Latin.
- **Urdu.** Its terms stay in Latin letters. The brief gives Hindi spellings only, and no source gives these words in Urdu script; writing them in Urdu script is left to a reader of Urdu.

## For the reader of the language

Six spellings have no Devanagari source that I could find, so they are the romanisation read in the most likely way. A reader of Hindi should confirm them:

- चिराई and दताई: an unmarked *d* or *t* could also be ड or ट;
- धवई: धावई and धावड़ी are also used for this flower;
- कसीम;
- गुर्जन and अरडू: गर्जन and अरलू are also used.

The same reader should also confirm the two changes to the brief's spellings above.

## Not done

- No browser or local render was used. The glyphs added (झ, ू, ड़, ँ) are all in the frame's Devanagari subset.
- The headwords (`dt`) are shared by the three languages and stay in Latin.

## Cost

About 12 minutes (machine clock 1796307481 to 1796308200) and about 150,000 tokens of context, most of it the chapter's translated lines, read twice.
