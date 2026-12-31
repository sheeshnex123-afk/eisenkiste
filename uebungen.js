// Übungssammlung. Zeile: Name;Gerät;weitere Suchwörter. Am Namensende "!s" = Sekunden, "!m" = Minuten statt Wiederholungen.
const ROH = {
"Brust": `Bankdrücken;Langhantel;bench press flachbank
Schrägbankdrücken;Langhantel;incline bench press
Negativ-Bankdrücken;Langhantel;decline bench press
Bankdrücken breiter Griff;Langhantel;wide grip
Bankdrücken mit Pause;Langhantel;paused bench
Floor Press;Langhantel;bodendrücken
Bankdrücken Kurzhantel;Kurzhantel;dumbbell bench press
Schrägbankdrücken Kurzhantel;Kurzhantel;incline dumbbell press
Negativ-Bankdrücken Kurzhantel;Kurzhantel;decline
Fliegende Kurzhantel;Kurzhantel;flys butterfly
Schräge Fliegende Kurzhantel;Kurzhantel;incline flys
Squeeze Press;Kurzhantel
Floor Press Kurzhantel;Kurzhantel;bodendrücken
Einarmiges Bankdrücken Kurzhantel;Kurzhantel
Überzüge Kurzhantel;Kurzhantel;pullover
Butterfly Maschine;Maschine;pec deck
Brustpresse;Maschine;chest press
Schrägbrustpresse;Maschine;incline chest press
Negativ-Brustpresse;Maschine;decline chest press
Einarmige Brustpresse;Maschine
Bankdrücken Multipresse;Multipresse;smith
Schrägbankdrücken Multipresse;Multipresse;smith incline
Kabelzug Fliegende;Kabelzug;cable crossover
Kabelzug Fliegende von unten;Kabelzug;low to high
Kabelzug Fliegende von oben;Kabelzug;high to low
Kabelzug Brustdrücken;Kabelzug
Fliegende am Kabel auf der Schrägbank;Kabelzug
Liegestütze;Eigengewicht;push ups
Liegestütze erhöht;Eigengewicht;incline push ups
Liegestütze Füße erhöht;Eigengewicht;decline push ups
Breite Liegestütze;Eigengewicht;wide push ups
Liegestütze auf Knien;Eigengewicht
Explosive Liegestütze;Eigengewicht;plyo push ups
Liegestütze mit Band;Band
Archer-Liegestütze;Eigengewicht
Liegestütze an Ringen;Ringe
Dips für die Brust;Eigengewicht
Dips Maschine;Maschine;assisted
Brustdrücken mit Band;Band
Landmine Press für die Brust;Langhantel`,
"Rücken": `Klimmzüge;Eigengewicht;pull ups
Klimmzüge Untergriff;Eigengewicht;chin ups
Klimmzüge neutral;Eigengewicht;hammer grip pull ups
Klimmzüge weit;Eigengewicht;wide pull ups
Klimmzüge mit Unterstützung;Maschine;assisted pull ups
Klimmzüge mit Band;Band
Negative Klimmzüge;Eigengewicht
Latzug breit;Maschine;lat pulldown
Latzug eng;Maschine;close grip pulldown
Latzug Untergriff;Maschine;reverse pulldown
Latzug neutral;Maschine
Einarmiger Latzug;Kabelzug
Latzug mit gestreckten Armen;Kabelzug;straight arm pulldown
Überzüge am Kabel;Kabelzug;pullover
Überzüge Maschine;Maschine;pullover
Langhantelrudern;Langhantel;barbell row
Langhantelrudern Untergriff;Langhantel;yates row
Pendlay Row;Langhantel
T-Bar-Rudern;Langhantel;t bar row
T-Bar-Rudern Maschine;Maschine
Seal Row;Langhantel
Kurzhantelrudern einarmig;Kurzhantel;dumbbell row
Kurzhantelrudern beidarmig;Kurzhantel
Rudern auf der Schrägbank;Kurzhantel;chest supported row
Renegade Row;Kurzhantel
Meadows Row;Langhantel
Kabelrudern eng;Kabelzug;seated cable row
Kabelrudern breit;Kabelzug
Kabelrudern einarmig;Kabelzug
Kabelrudern mit Seil;Kabelzug
Rudermaschine mit Bruststütze;Maschine;row machine
Hohes Rudern Maschine;Maschine;high row
Tiefes Rudern Maschine;Maschine;low row
Rudern Multipresse;Multipresse
Umgekehrtes Rudern;Eigengewicht;inverted row australian
Rudern an Ringen;Ringe
Rudern mit Band;Band
Latzug mit Band;Band
Kreuzheben;Langhantel;deadlift
Kreuzheben Trap-Bar;Langhantel;hex bar deadlift
Rack Pulls;Langhantel
Rückenstrecker;Eigengewicht;hyperextensions back extension
Rückenstrecker mit Gewicht;Hantelscheibe
Rückenstrecker Maschine;Maschine
Good Mornings;Langhantel
Superman;Eigengewicht
Shrugs Langhantel;Langhantel;nacken schulterheben
Shrugs Kurzhantel;Kurzhantel;nacken schulterheben
Shrugs Maschine;Maschine;nacken
Shrugs am Kabel;Kabelzug;nacken
Muscle-ups;Eigengewicht
Aushängen an der Stange!s;Eigengewicht;dead hang
Scapula Pull-ups;Eigengewicht`,
"Schultern": `Schulterdrücken Langhantel;Langhantel;overhead press military press
Schulterdrücken sitzend Langhantel;Langhantel
Push Press;Langhantel
Schulterdrücken Kurzhantel;Kurzhantel;shoulder press
Schulterdrücken Kurzhantel stehend;Kurzhantel
Einarmiges Schulterdrücken;Kurzhantel
Arnold Press;Kurzhantel
Schulterdrücken Maschine;Maschine;shoulder press
Schulterdrücken Multipresse;Multipresse;smith
Schulterdrücken Kettlebell;Kettlebell
Schulterdrücken mit Band;Band
Landmine Press;Langhantel
Z-Press;Langhantel
Seitheben Kurzhantel;Kurzhantel;lateral raise
Seitheben sitzend;Kurzhantel
Seitheben am Kabel;Kabelzug;cable lateral raise
Seitheben Maschine;Maschine
Seitheben auf der Schrägbank;Kurzhantel
Seitheben mit Band;Band
Seitheben angelehnt;Kurzhantel;leaning lateral raise
Frontheben Kurzhantel;Kurzhantel;front raise
Frontheben Langhantel;Langhantel
Frontheben am Kabel;Kabelzug
Frontheben mit Scheibe;Hantelscheibe
Vorgebeugtes Seitheben;Kurzhantel;rear delt fly hintere schulter
Vorgebeugtes Seitheben am Kabel;Kabelzug;rear delt hintere schulter
Butterfly Reverse;Maschine;rear delt hintere schulter
Reverse Flys auf der Schrägbank;Kurzhantel;hintere schulter
Face Pulls;Kabelzug;hintere schulter
Face Pulls mit Band;Band;hintere schulter
Band Pull-aparts;Band;hintere schulter
Aufrechtes Rudern Langhantel;Langhantel;upright row
Aufrechtes Rudern Kurzhantel;Kurzhantel;upright row
Aufrechtes Rudern am Kabel;Kabelzug;upright row
Außenrotation am Kabel;Kabelzug;rotatorenmanschette
Innenrotation am Kabel;Kabelzug;rotatorenmanschette
Außenrotation mit Band;Band;rotatorenmanschette
Y-Raises;Kurzhantel
Cuban Press;Kurzhantel
Pike-Liegestütze;Eigengewicht;pike push ups
Handstand-Liegestütze;Eigengewicht;handstand push ups
Handstand an der Wand!s;Eigengewicht`,
"Bizeps": `Bizepscurls Kurzhantel;Kurzhantel;dumbbell curl
Bizepscurls Langhantel;Langhantel;barbell curl
Bizepscurls SZ-Stange;SZ-Stange;ez curl
Bizepscurls abwechselnd;Kurzhantel;alternating curl
Hammercurls;Kurzhantel;hammer curl
Hammercurls am Seil;Kabelzug;rope hammer curl
Cross-Body Hammercurls;Kurzhantel
Schrägbankcurls;Kurzhantel;incline curl
Konzentrationscurls;Kurzhantel;concentration curl
Preacher Curls SZ-Stange;SZ-Stange;scottcurls
Preacher Curls Kurzhantel;Kurzhantel;scottcurls
Preacher Curls Maschine;Maschine;scottcurls
Bizepscurls Maschine;Maschine
Bizepscurls am Kabel;Kabelzug;cable curl
Einarmige Kabelcurls;Kabelzug
Bayesian Curls;Kabelzug
Hohe Kabelcurls;Kabelzug
Spider Curls;Kurzhantel
Zottman Curls;Kurzhantel
Drag Curls;Langhantel
21er Curls;SZ-Stange
Bizepscurls mit Band;Band
Bizepscurls an Ringen;Ringe`,
"Trizeps": `Trizepsdrücken am Seil;Kabelzug;rope pushdown
Trizepsdrücken Stange;Kabelzug;pushdown
Trizepsdrücken einarmig;Kabelzug
Trizepsdrücken Untergriff;Kabelzug
Trizepsdrücken über Kopf am Kabel;Kabelzug;overhead extension
Trizepsdrücken über Kopf Kurzhantel;Kurzhantel;overhead extension
Trizepsdrücken über Kopf einarmig;Kurzhantel
French Press SZ-Stange;SZ-Stange;skull crusher
French Press Kurzhantel;Kurzhantel;skull crusher
JM Press;Langhantel
Enges Bankdrücken;Langhantel;close grip bench press
Enges Bankdrücken Multipresse;Multipresse
Dips für den Trizeps;Eigengewicht
Bankdips;Eigengewicht;bench dips
Trizeps-Dips Maschine;Maschine
Trizepsmaschine;Maschine
Trizeps-Kickbacks Kurzhantel;Kurzhantel
Trizeps-Kickbacks am Kabel;Kabelzug
Enge Liegestütze;Eigengewicht;diamond push ups
Tate Press;Kurzhantel
Trizepsdrücken mit Band;Band
Trizepsstrecken an Ringen;Ringe`,
"Unterarme": `Handgelenkcurls Langhantel;Langhantel;wrist curl
Handgelenkcurls Kurzhantel;Kurzhantel;wrist curl
Umgekehrte Handgelenkcurls;Langhantel;reverse wrist curl
Reverse Curls;SZ-Stange;obergriff curls
Reverse Curls am Kabel;Kabelzug
Farmers Walk!s;Kurzhantel;farmer carry
Farmers Walk Kettlebell!s;Kettlebell
Plate Pinch!s;Hantelscheibe
Handgelenkroller;Sonstiges;wrist roller
Griffkrafttrainer;Sonstiges;gripper`,
"Bauch": `Crunches;Eigengewicht
Crunches am Kabel;Kabelzug;cable crunch
Crunches Maschine;Maschine
Negativ-Crunches;Eigengewicht;decline
Reverse Crunches;Eigengewicht
Fahrrad-Crunches;Eigengewicht;bicycle
Sit-ups;Eigengewicht
Sit-ups mit Gewicht;Hantelscheibe
Beinheben hängend;Eigengewicht;hanging leg raise
Knieheben hängend;Eigengewicht;hanging knee raise
Beinheben liegend;Eigengewicht;leg raise
Beinheben im Stütz;Eigengewicht;captains chair
Toes to Bar;Eigengewicht
Klappmesser;Eigengewicht;v ups
Plank!s;Eigengewicht;unterarmstütz
Seitlicher Plank!s;Eigengewicht;side plank
Plank mit Gewicht!s;Hantelscheibe
Plank mit Schultertippen;Eigengewicht
Hollow Hold!s;Eigengewicht
L-Sit!s;Eigengewicht
Ab-Wheel;Sonstiges;bauchroller rollout
Russian Twist;Hantelscheibe
Holzhacker am Kabel;Kabelzug;woodchopper
Pallof Press;Kabelzug
Seitbeugen;Kurzhantel;side bend
Rumpfrotation Maschine;Maschine
Dead Bug;Eigengewicht
Bird Dog;Eigengewicht
Mountain Climbers;Eigengewicht
Flutter Kicks!s;Eigengewicht
Dragon Flag;Eigengewicht
Fersentippen;Eigengewicht;heel touches`,
"Beine vorne": `Kniebeugen;Langhantel;squat back squat
Frontkniebeugen;Langhantel;front squat
Kniebeugen mit Pause;Langhantel;paused squat
Box Squats;Langhantel
Kniebeugen Multipresse;Multipresse;smith squat
Goblet Squats;Kurzhantel
Goblet Squats Kettlebell;Kettlebell
Kniebeugen Kurzhantel;Kurzhantel
Kniebeugen ohne Gewicht;Eigengewicht;air squats
Zercher Squats;Langhantel
Hackenschmidt;Maschine;hack squat
Pendulum Squat;Maschine
Belt Squat;Maschine
V-Squat;Maschine
Beinpresse;Maschine;leg press
Beinpresse einbeinig;Maschine
Beinpresse eng;Maschine
Beinstrecker;Maschine;leg extension
Beinstrecker einbeinig;Maschine
Bulgarische Kniebeugen;Kurzhantel;bulgarian split squat
Bulgarische Kniebeugen Langhantel;Langhantel
Split Squats;Kurzhantel
Ausfallschritte Kurzhantel;Kurzhantel;lunges
Ausfallschritte Langhantel;Langhantel;lunges
Ausfallschritte im Gehen;Kurzhantel;walking lunges
Ausfallschritte rückwärts;Kurzhantel;reverse lunges
Seitliche Ausfallschritte;Kurzhantel;side lunges
Step-ups;Kurzhantel;aufsteiger
Pistol Squats;Eigengewicht;einbeinige kniebeuge
Sissy Squats;Eigengewicht
Wandsitzen!s;Eigengewicht;wall sit
Sprungkniebeugen;Eigengewicht;jump squats
Box Jumps;Eigengewicht;kastensprünge
Adduktorenmaschine;Maschine;innenschenkel
Adduktoren am Kabel;Kabelzug;innenschenkel
Copenhagen Plank!s;Eigengewicht;adduktoren
Cossack Squats;Eigengewicht`,
"Beine hinten": `Rumänisches Kreuzheben;Langhantel;romanian deadlift rdl
Rumänisches Kreuzheben Kurzhantel;Kurzhantel;rdl
Rumänisches Kreuzheben einbeinig;Kurzhantel;single leg rdl
Rumänisches Kreuzheben Multipresse;Multipresse
Kreuzheben mit gestreckten Beinen;Langhantel;stiff leg deadlift
Sumo-Kreuzheben;Langhantel;sumo deadlift
Beinbeuger liegend;Maschine;lying leg curl
Beinbeuger sitzend;Maschine;seated leg curl
Beinbeuger stehend;Maschine;standing leg curl
Beinbeuger am Kabel;Kabelzug
Beinbeuger mit Band;Band
Nordic Curls;Eigengewicht
Beinbeuger auf dem Gymnastikball;Sonstiges
Beinbeuger mit Gleitern;Sonstiges;slider
Glute Ham Raise;Maschine;ghd
Pull-Through am Kabel;Kabelzug`,
"Po": `Hip Thrust;Langhantel;beckenheben
Hip Thrust Maschine;Maschine
Hip Thrust Multipresse;Multipresse
Hip Thrust einbeinig;Eigengewicht
Hip Thrust Kurzhantel;Kurzhantel
Beckenheben;Eigengewicht;glute bridge
Beckenheben mit Band;Band;glute bridge
Frog Pumps;Eigengewicht
Kickbacks am Kabel;Kabelzug;glute kickback
Kickbacks Maschine;Maschine;glute kickback
Kickbacks im Vierfüßlerstand;Eigengewicht;donkey kicks
Abduktorenmaschine;Maschine;außenschenkel
Abduktoren am Kabel;Kabelzug;außenschenkel
Seitliches Gehen mit Band;Band;monster walk
Clamshells;Band
Fire Hydrants;Eigengewicht
Sumo Squats;Kurzhantel
Reverse Hyperextensions;Maschine`,
"Waden": `Wadenheben stehend Maschine;Maschine;calf raise
Wadenheben sitzend;Maschine;seated calf raise
Wadenheben an der Beinpresse;Maschine
Wadenheben Multipresse;Multipresse
Wadenheben Kurzhantel;Kurzhantel
Wadenheben einbeinig;Eigengewicht
Wadenheben ohne Gewicht;Eigengewicht
Donkey Calf Raises;Maschine
Schienbeinheben;Eigengewicht;tibialis raise
Seilspringen auf Zehen!s;Sonstiges`,
"Ganzkörper": `Kettlebell Swings;Kettlebell
Kettlebell Clean;Kettlebell
Kettlebell Snatch;Kettlebell
Turkish Get-up;Kettlebell
Thruster Langhantel;Langhantel
Thruster Kurzhantel;Kurzhantel
Umsetzen;Langhantel;power clean
Umsetzen und Stoßen;Langhantel;clean and jerk
Reißen;Langhantel;snatch
Clean Pulls;Langhantel
Kurzhantel Snatch;Kurzhantel
Man Makers;Kurzhantel
Burpees;Eigengewicht
Hampelmänner!s;Eigengewicht;jumping jacks
Bear Crawl!s;Eigengewicht
Wall Balls;Sonstiges;medizinball
Medizinball-Slams;Sonstiges;ball slams
Schlitten schieben!s;Sonstiges;sled push
Schlitten ziehen!s;Sonstiges;sled pull
Battle Ropes!s;Sonstiges
Sandsack tragen!s;Sonstiges;carry`,
"Ausdauer": `Laufband!m;Ausdauergerät;treadmill joggen
Laufband Steigung!m;Ausdauergerät;incline walk
Laufen draußen!m;Eigengewicht;joggen running
Gehen!m;Eigengewicht;spazieren walking
Crosstrainer!m;Ausdauergerät;elliptical
Fahrradergometer!m;Ausdauergerät;bike
Spinning!m;Ausdauergerät;indoor cycling
Radfahren draußen!m;Sonstiges
Rudergerät!m;Ausdauergerät;rowing ergometer
Stairmaster!m;Ausdauergerät;treppe stepper
Air Bike!m;Ausdauergerät;assault bike
SkiErg!m;Ausdauergerät
Seilspringen!m;Sonstiges;jump rope
Schwimmen!m;Sonstiges
HIIT!m;Eigengewicht;intervall
Dehnen!m;Eigengewicht;stretching mobility
Boxen am Sandsack!m;Sonstiges`,
};
const UEBUNGEN = Object.entries(ROH).flatMap(([gruppe, zeilen]) => zeilen.split("\n").map(z => {
  const [n, geraet, such = ""] = z.split(";"), einheit = n.endsWith("!s") ? "sek" : n.endsWith("!m") ? "min" : "wdh";
  return { name: n.replace(/![sm]$/, ""), gruppe, geraet, such, einheit };
}));
if (typeof module !== "undefined") module.exports = UEBUNGEN;
