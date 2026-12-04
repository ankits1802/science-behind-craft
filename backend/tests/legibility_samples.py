from __future__ import annotations

from pathlib import Path

SAMPLES = Path(__file__).parent / "fetcher" / "fixtures"
GARBLED_CALCITE = (SAMPLES / "calcite-read-by-pypdf-7.1.1.txt").read_text(encoding="utf-8")
BROZ_SYMBOL_FONT_CODES = (SAMPLES / "broz-2006-symbol-font-codes.txt").read_text(encoding="utf-8")
BROZ_OPENING = "The Mohs scale has been a part of geoscience research and teaching for nearly two centuries."

ENGLISH = (
    "Ajrakh is printed in stages over several weeks. The cloth is first scoured to remove its starch, "
    "then soaked in a bath of myrobalan, whose tannins bind the mordants laid on later. A resist paste "
    "of lime and gum is printed where the cloth must stay white. Alum printed on the cloth fixes the red "
    "of the madder bath only where it was laid, and iron printed with jaggery water turns black where it "
    "meets the tannin. Between the printings the cloth is washed in the river and dried in the sun, which "
    "brightens the white ground. The printers of Ajrakhpur and Dhamadka still follow this order today."
)

HINDI = (
    "अजरख की छपाई कई चरणों में होती है। पहले कपड़े को धोकर उसका माड़ निकाला जाता है, फिर उसे हरड़ के "
    "घोल में भिगोया जाता है ताकि बाद में लगने वाले रंगबंधक कपड़े पर टिक सकें। जहाँ कपड़ा सफ़ेद रहना है "
    "वहाँ चूने और गोंद का लेप छापा जाता है। फिटकरी वाली जगहों पर मजीठ का लाल रंग पक्का होता है और "
    "लोहे के घोल से काला रंग बनता है। हर छपाई के बाद कपड़े को नदी में धोकर धूप में सुखाया जाता है। "
    "धमड़का और अजरखपुर के छीपा आज भी इसी क्रम से काम करते हैं।"
)

TABLE = "\n".join(
    [
        "Table 2. Oxides of three glaze samples (wt%)",
        "Oxide Sample A Sample B Sample C",
        "SiO2 68.4 70.1 66.9",
        "Al2O3 4.2 3.8 5.1",
        "Na2O 9.7 10.2 8.8",
        "K2O 1.1 0.9 1.4",
        "CaO 2.3 2.0 2.6",
        "MgO 0.4 0.5 0.3",
        "Fe2O3 0.21 0.18 0.25",
        "CuO 1.6 1.9 1.2",
        "CoO 0.08 0.11 0.05",
        "PbO <0.01 <0.01 0.02",
        "Total 99.1 99.6 99.0",
        "Firing 850 °C 850 °C 900 °C",
        "Thickness (mm) 0.4±0.1 0.5±0.1 0.3±0.1",
    ]
)

FORMULAE = (
    "Potash alum, KAl(SO4)2·12H2O, dissolves in hot water at about 10 g/L. In the bath the Al3+ ion "
    "binds the hydroxyl groups of alizarin, C14H8O4, and the lake formed is red; with Fe2+ from "
    "ferrous sulphate, FeSO4·7H2O, the same dye gives a dark violet. The pH of the bath is kept near "
    "4.5 at 60–70 °C for 45 min, and the cloth is rinsed twice. Lime, Ca(OH)2, raises the pH of the "
    "resist paste to about 12, and the gum (2–3% w/v) holds it on the fibre until the dyeing is over. "
    "Each step is repeated on the second side of the cloth."
)
