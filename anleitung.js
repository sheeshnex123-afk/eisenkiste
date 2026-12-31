"use strict";
// Erklärungen. Je Block: "*" Schritte, "!" Tipps (mit / getrennt), darunter die Übungen mit ihrem Hinweis zur Variante.
const ANLEITUNG_ROH = `
* Leg dich auf die Bank, Füße fest auf den Boden, Schulterblätter nach hinten unten ziehen / Greif etwas weiter als schulterbreit und halte das Gewicht über der Brust / Senk es langsam bis zur Brust ab / Drück es kraftvoll wieder nach oben
! Ellbogen nicht ganz zur Seite, eher schräg am Körper führen / Handgelenke gerade halten / Bei schwerem Gewicht: Helfer oder Sicherungsablagen nutzen
Bankdrücken: Der Klassiker für die ganze Brust.
Bankdrücken mit Pause: Halte die Stange unten ein bis zwei Sekunden still auf der Brust, bevor du drückst.
Bankdrücken breiter Griff: Greif etwas weiter als sonst. Das betont die Brust, belastet aber die Schultern mehr.
Bankdrücken Multipresse: Die Stange läuft in Schienen. Stell die Sicherungsstopper knapp über Brusthöhe ein.
Bankdrücken Kurzhantel: Jede Seite arbeitet für sich, und du kommst tiefer als mit der Stange.
Squeeze Press: Press die Hanteln die ganze Zeit fest gegeneinander.
Einarmiges Bankdrücken Kurzhantel: Spann den Bauch an, damit du nicht zur Seite kippst.
Schrägbankdrücken: Lehne auf etwa 30 Grad. Trifft vor allem die obere Brust.
Schrägbankdrücken Multipresse: Lehne auf etwa 30 Grad und die Stange zur oberen Brust führen.
Schrägbankdrücken Kurzhantel: Lehne auf etwa 30 Grad, Hanteln neben der oberen Brust absenken.
Negativ-Bankdrücken: Kopf liegt tiefer als die Hüfte. Klemm die Beine fest, die Stange geht zur unteren Brust.
Negativ-Bankdrücken Kurzhantel: Lass dir die Hanteln am besten anreichen und klemm die Beine fest.
Floor Press: Du liegst auf dem Boden. Senk ab, bis die Oberarme den Boden berühren, kurz halten, drücken.
Floor Press Kurzhantel: Oberarme unten kurz ablegen, dann ohne Schwung drücken.

* Leg dich auf die Bank und greif die Stange etwa schulterbreit / Senk sie zur unteren Brust, die Ellbogen bleiben nah am Körper / Drück sie aus dem Trizeps nach oben, bis die Arme fast gestreckt sind
! Nicht enger als schulterbreit greifen, das schont die Handgelenke / Schulterblätter bleiben hinten
Enges Bankdrücken: Wie Bankdrücken, nur mit mehr Arbeit für den Trizeps.
Enges Bankdrücken Multipresse: Geführte Stange, so kannst du dich ganz auf den Trizeps konzentrieren.
JM Press: Senk die Stange Richtung Hals und beug dabei vor allem die Ellbogen. Fang leicht an.

* Halt die Arme fast gestreckt vor oder über der Brust / Öffne sie in einem weiten Bogen, bis du eine Dehnung in der Brust spürst / Führ sie im selben Bogen wieder zusammen, als würdest du einen Baum umarmen
! Ellbogen bleiben die ganze Zeit leicht gebeugt / Lieber leicht und sauber als schwer / Nicht tiefer, als es sich für die Schultern gut anfühlt
Fliegende Kurzhantel: Auf der flachen Bank, Handflächen zeigen zueinander.
Schräge Fliegende Kurzhantel: Auf der schrägen Bank mit Betonung auf der oberen Brust.
Fliegende am Kabel auf der Schrägbank: Das Kabel hält die Spannung auch oben, wo Hanteln leicht werden.
Kabelzug Fliegende: Rollen auf Schulterhöhe, ein Fuß steht vorn.
Kabelzug Fliegende von unten: Rollen ganz unten, Hände nach vorn oben führen. Für die obere Brust.
Kabelzug Fliegende von oben: Rollen ganz oben, Hände nach vorn unten führen. Für die untere Brust.
Butterfly Maschine: Stell den Sitz so ein, dass die Griffe auf Brusthöhe sind.

* Leg dich auf die Bank und halt eine Hantel mit beiden Händen über der Brust / Führ sie mit fast gestreckten Armen langsam hinter den Kopf / Zieh sie über denselben Weg zurück über die Brust
! Ellbogen leicht gebeugt lassen / Bauch anspannen, damit der Rücken nicht ins Hohlkreuz geht
Überzüge Kurzhantel: Trainiert Brust und Rücken zugleich. Greif die Hantel gut unter der oberen Scheibe.

* Setz dich hin, Rücken und Po fest ans Polster / Stell den Sitz so ein, dass die Griffe auf Höhe der Brust sind / Drück nach vorn, bis die Arme fast gestreckt sind / Lass langsam zurück, ohne die Gewichte abzusetzen
! Schultern unten und hinten lassen / Ellbogen vorne nicht durchknallen
Brustpresse: Sicher und einfach zu lernen, gut für den Einstieg.
Schrägbrustpresse: Du drückst schräg nach oben. Das trifft die obere Brust.
Negativ-Brustpresse: Du drückst leicht nach unten. Das trifft die untere Brust.
Einarmige Brustpresse: Erst eine Seite, dann die andere. Gut gegen Unterschiede zwischen links und rechts.
Kabelzug Brustdrücken: Im Stand mit einem Fuß vorn. Der Bauch arbeitet mit, damit du stabil bleibst.
Brustdrücken mit Band: Band hinter dem Rücken entlang führen und nach vorn drücken.

* Stütz dich auf die Hände, etwas weiter als schulterbreit, der Körper ist gerade wie ein Brett / Senk die Brust bis knapp über den Boden / Drück dich wieder hoch, ohne dass die Hüfte durchhängt
! Bauch und Po anspannen / Ellbogen schräg nach hinten, nicht im rechten Winkel zur Seite / Blick leicht vor die Hände
Liegestütze: Geht überall und trainiert Brust, Trizeps und Bauch.
Breite Liegestütze: Hände weiter auseinander, mehr Arbeit für die Brust.
Enge Liegestütze: Hände unter der Brust eng zusammen, mehr Arbeit für den Trizeps.
Liegestütze auf Knien: Die leichtere Variante. Von Knie bis Schulter bleibt alles gerade.
Liegestütze erhöht: Hände auf einer Bank oder Kiste. Je höher, desto leichter.
Liegestütze Füße erhöht: Füße auf einer Bank. Schwerer und mehr für die obere Brust.
Liegestütze mit Band: Band über den Rücken legen und unter den Händen festhalten.
Explosive Liegestütze: Drück dich so schnell hoch, dass die Hände kurz abheben. Weich landen.
Archer-Liegestütze: Verlagere dich zu einer Seite, der andere Arm bleibt lang.
Liegestütze an Ringen: Ringe eng am Körper halten. Deutlich wackeliger, also langsam anfangen.

* Stütz dich mit gestreckten Armen auf die Holme / Beug die Arme und lass dich kontrolliert ab, bis die Oberarme etwa waagerecht sind / Drück dich wieder hoch
! Schultern weg von den Ohren / Nur so tief, wie es sich für die Schultern gut anfühlt / Nicht schwingen
Dips für die Brust: Beug den Oberkörper nach vorn, die Ellbogen dürfen leicht nach außen.
Dips für den Trizeps: Bleib aufrecht und halt die Ellbogen eng am Körper.
Dips Maschine: Das Kniepolster hilft dir hoch. Mehr Gewicht heißt hier mehr Hilfe.
Trizeps-Dips Maschine: Bleib aufrecht und drück aus dem Trizeps, die Ellbogen zeigen nach hinten.
Bankdips: Hände hinter dir auf die Bank, Füße nach vorn. Mit gebeugten Knien wird es leichter.

* Klemm ein Ende der Stange in eine Ecke oder Halterung / Halt das andere Ende vor der Schulter oder Brust / Drück es schräg nach vorn oben / Lass es langsam zurück
! Bauch fest, nicht ins Hohlkreuz gehen / Leicht nach vorn lehnen
Landmine Press für die Brust: Halt das Ende mit beiden Händen vor der Brust und press die Hände zusammen.
Landmine Press: Einarmig von der Schulter aus. Angenehm, wenn Überkopfdrücken zwickt.

* Häng dich mit gestreckten Armen an die Stange / Zieh zuerst die Schulterblätter nach unten / Zieh dich hoch, bis das Kinn über der Stange ist / Lass dich langsam wieder ab
! Ohne Schwung ziehen / Denk daran, die Ellbogen nach unten zu ziehen / Unten die Arme wieder ganz lang machen
Klimmzüge: Obergriff, etwas weiter als schulterbreit. Der beste Test für einen starken Rücken.
Klimmzüge Untergriff: Handflächen zu dir. Der Bizeps hilft mehr mit, deshalb etwas leichter.
Klimmzüge neutral: Handflächen zeigen zueinander, angenehm für die Schultern.
Klimmzüge weit: Weiter Griff, mehr Arbeit für den breiten Rückenmuskel.
Klimmzüge mit Unterstützung: Das Kniepolster schiebt mit. Mehr Gewicht heißt hier mehr Hilfe.
Klimmzüge mit Band: Fuß oder Knie in das Band stellen. Je dicker das Band, desto leichter.
Negative Klimmzüge: Steig oder spring nach oben und lass dich so langsam wie möglich ab.
Muscle-ups: Zieh explosiv bis zur Brust und dreh dich über die Stange. Erst angehen, wenn Klimmzüge und Dips sicher sitzen.

* Häng dich mit gestreckten Armen an die Stange, Griff schulterbreit / Mach dich lang und atme ruhig weiter / Komm kontrolliert wieder herunter
! Nicht herunterspringen / Hör auf, bevor der Griff aufgeht
Aushängen an der Stange: Stärkt den Griff und entlastet den Rücken. Zähl die Sekunden.
Scapula Pull-ups: Arme bleiben gestreckt. Zieh nur die Schulterblätter nach unten und lass wieder locker.

* Setz dich hin und klemm die Oberschenkel unter das Polster / Greif die Stange und lehn dich ganz leicht zurück / Zieh sie zur oberen Brust, die Ellbogen gehen nach unten / Lass sie langsam wieder hoch, bis die Arme lang sind
! Nicht mit dem Oberkörper schwingen / Brust raus und Schultern unten / Nicht hinter den Kopf ziehen
Latzug breit: Weiter Griff für einen breiten Rücken.
Latzug eng: Enger Griff, langer Weg und viel Dehnung oben.
Latzug Untergriff: Handflächen zu dir. Der Bizeps hilft stärker mit.
Latzug neutral: Handflächen zueinander, schonend für die Schultern.
Einarmiger Latzug: Eine Seite nach der anderen, so gleichst du Unterschiede aus.
Latzug mit Band: Band oben festmachen und im Knien nach unten ziehen.

* Stell dich vor den Kabelzug und lehn dich leicht nach vorn / Greif mit fast gestreckten Armen auf Augenhöhe / Zieh in einem Bogen bis zu den Oberschenkeln / Lass langsam wieder nach oben
! Die Arme bleiben gestreckt, die Kraft kommt aus dem Rücken / Rumpf ruhig halten
Latzug mit gestreckten Armen: Trifft den breiten Rückenmuskel, ohne dass der Bizeps ermüdet.
Überzüge am Kabel: Lehn dich etwas weiter vor, damit du oben mehr Dehnung bekommst.
Überzüge Maschine: Drück mit den Ellbogen oder Händen nach unten und halt den Rücken am Polster.

* Schieb die Hüfte nach hinten und beug dich mit geradem Rücken nach vorn / Lass das Gewicht mit gestreckten Armen hängen / Zieh es zum Bauch und die Schulterblätter zusammen / Lass es langsam wieder ab
! Rücken bleibt gerade, nie rund / Nicht mit Schwung hochreißen / Bauch anspannen
Langhantelrudern: Oberkörper etwa 45 Grad vorgebeugt, die Stange geht zum unteren Bauch.
Langhantelrudern Untergriff: Handflächen nach vorn. Mehr Bizeps und unterer Rückenmuskel.
Pendlay Row: Oberkörper fast waagerecht. Setz die Stange nach jeder Wiederholung am Boden ab.
Kurzhantelrudern beidarmig: Hanteln neben dem Körper nach hinten oben ziehen.
Rudern Multipresse: Die Stange wird geführt, das hilft beim Gleichgewicht.
T-Bar-Rudern: Stell dich über die Stange und zieh sie zwischen den Beinen zum Bauch.
Meadows Row: Stell dich seitlich zur eingeklemmten Stange und zieh einarmig zur Hüfte.

* Leg eine Hand und ein Knie auf die Bank, der Rücken ist gerade / Lass die Hantel mit gestrecktem Arm hängen / Zieh sie Richtung Hüfte, der Ellbogen bleibt nah am Körper / Lass sie langsam ab
! Oberkörper nicht mitdrehen / Schulter unten nicht hängen lassen
Kurzhantelrudern einarmig: Zieh zur Hüfte, nicht zur Brust. So arbeitet der breite Rückenmuskel am meisten.

* Leg oder lehn die Brust fest ans Polster / Lass die Arme lang werden / Zieh die Griffe zum Körper und die Schulterblätter zusammen / Lass langsam nach
! Die Brust bleibt am Polster / Schultern nicht zu den Ohren ziehen
Rudern auf der Schrägbank: Bäuchlings auf die schräge Bank. Der untere Rücken wird geschont.
T-Bar-Rudern Maschine: Das Brustpolster nimmt den Schwung heraus.
Seal Row: Du liegst flach auf einer hohen Bank. Sauberer geht Rudern kaum.
Rudermaschine mit Bruststütze: Sitz so einstellen, dass die Griffe auf Brusthöhe sind.
Hohes Rudern Maschine: Du ziehst von schräg oben. Trifft den breiten Rückenmuskel.
Tiefes Rudern Maschine: Du ziehst von schräg unten Richtung Bauch.

* Setz dich hin, Knie leicht gebeugt, Rücken gerade / Lass die Arme nach vorn lang werden / Zieh den Griff zum Bauch und die Schulterblätter zusammen / Halt kurz und lass langsam nach
! Nicht weit vor und zurück schaukeln / Schultern unten lassen / Brust raus
Kabelrudern eng: Enger Griff, Ellbogen dicht am Körper.
Kabelrudern breit: Weiter Griff, Ellbogen mehr nach außen. Trifft den oberen Rücken.
Kabelrudern mit Seil: Zieh die Seilenden am Bauch auseinander, so kommst du weiter nach hinten.
Kabelrudern einarmig: Eine Seite nach der anderen, Oberkörper ruhig halten.
Rudern mit Band: Band um die Füße legen und zum Bauch ziehen.

* Geh in die Liegestützposition, die Hände auf zwei Hanteln / Stell die Füße weiter auseinander / Zieh eine Hantel zur Hüfte, ohne die Hüfte zu drehen / Setz sie ab und wechsle die Seite
! Hanteln mit flachen Seiten nehmen, damit nichts wegrollt / Bauch und Po fest anspannen
Renegade Row: Rudern und Plank in einem. Nimm ein leichtes Gewicht.

* Häng dich unter die Stange oder Ringe, Fersen am Boden, der Körper ist gerade / Zieh die Brust nach oben / Lass dich langsam wieder ab, bis die Arme lang sind
! Hüfte nicht durchhängen lassen / Je aufrechter du stehst, desto leichter
Umgekehrtes Rudern: Super Vorbereitung auf Klimmzüge.
Rudern an Ringen: Die Hände dürfen sich beim Ziehen frei drehen.

* Stell dich dicht an die Stange, Füße hüftbreit / Schieb die Hüfte zurück, beug die Knie und greif die Stange / Rücken gerade, Bauch fest, Arme lang / Drück den Boden mit den Füßen weg und richte dich auf / Führ die Stange nah am Körper wieder ab
! Der Rücken darf nie rund werden / Oben nicht nach hinten lehnen / Nicht mit den Armen ziehen
Kreuzheben: Trainiert fast den ganzen Körper. Lern es zuerst mit wenig Gewicht.
Kreuzheben Trap-Bar: Du stehst in der Stange. Leichter zu lernen und angenehmer für den Rücken.
Rack Pulls: Die Stange startet erhöht auf Ablagen. Mehr für den oberen Rücken, kürzerer Weg.
Sumo-Kreuzheben: Breiter Stand, Zehen nach außen, Hände zwischen den Knien.
Clean Pulls: Wie Kreuzheben, aber ab den Knien explosiv strecken und die Schultern hochziehen.

* Stell dich aufrecht hin, Knie ganz leicht gebeugt / Schieb die Hüfte weit nach hinten und lass das Gewicht nah an den Beinen herunter / Geh so tief, bis du eine Dehnung hinten im Oberschenkel spürst / Schieb die Hüfte wieder nach vorn und richte dich auf
! Rücken bleibt gerade / Die Bewegung kommt aus der Hüfte, nicht aus den Knien
Rumänisches Kreuzheben: Die Stange gleitet an den Oberschenkeln entlang bis etwa unter die Knie.
Rumänisches Kreuzheben Kurzhantel: Hanteln vor den Beinen führen.
Rumänisches Kreuzheben Multipresse: Geführte Stange, gut zum Lernen der Hüftbewegung.
Rumänisches Kreuzheben einbeinig: Das freie Bein geht nach hinten hoch. Halt dich anfangs ruhig irgendwo fest.
Kreuzheben mit gestreckten Beinen: Knie fast gestreckt, viel Dehnung hinten. Nimm weniger Gewicht.
Good Mornings: Die Stange liegt auf dem oberen Rücken. Fang sehr leicht an.
Pull-Through am Kabel: Steh mit dem Rücken zum Kabel und zieh das Seil zwischen den Beinen nach vorn. Oben Po anspannen.

* Stell das Polster so ein, dass die Hüfte frei beugen kann / Beug dich langsam nach vorn / Richte dich auf, bis der Körper eine gerade Linie ist
! Oben nicht überstrecken / Langsam und ohne Schwung
Rückenstrecker: Kräftigt den unteren Rücken und den Po.
Rückenstrecker mit Gewicht: Halt eine Scheibe eng vor der Brust.
Rückenstrecker Maschine: Drück das Polster mit dem oberen Rücken nach hinten.
Reverse Hyperextensions: Du liegst mit dem Oberkörper auf dem Polster und hebst die Beine nach hinten.

* Leg dich auf den Bauch, Arme nach vorn gestreckt / Heb Arme, Brust und Beine gleichzeitig ein Stück an / Halt kurz und senk wieder ab
! Blick zum Boden, Nacken lang / Ruhig weiteratmen
Superman: Sanfte Kräftigung für den ganzen Rücken, ohne Geräte.

* Steh aufrecht und lass das Gewicht mit gestreckten Armen hängen / Zieh die Schultern gerade nach oben Richtung Ohren / Halt kurz oben / Lass langsam wieder ab
! Schultern nicht kreisen / Arme bleiben gestreckt
Shrugs Langhantel: Stange vor dem Körper, Griff schulterbreit.
Shrugs Kurzhantel: Hanteln neben dem Körper, das fühlt sich natürlicher an.
Shrugs Maschine: Du musst nichts ausbalancieren und kannst dich auf den Nacken konzentrieren.
Shrugs am Kabel: Das Kabel hält auch unten Spannung auf dem Nacken.

* Halt das Gewicht auf Schulterhöhe, die Ellbogen leicht vor dem Körper / Spann Bauch und Po an / Drück gerade nach oben, bis die Arme gestreckt sind / Lass langsam bis zu den Schultern ab
! Nicht ins Hohlkreuz ausweichen / Kopf leicht zurück, damit das Gewicht vorbei kann
Schulterdrücken Langhantel: Im Stehen. Der ganze Körper muss stabil bleiben.
Schulterdrücken sitzend Langhantel: Mit Lehne im Rücken kannst du dich ganz auf die Schultern konzentrieren.
Push Press: Geh kurz leicht in die Knie und nutz den Schwung der Beine zum Drücken.
Schulterdrücken Kurzhantel: Im Sitzen mit Lehne. Handflächen zeigen nach vorn.
Schulterdrücken Kurzhantel stehend: Mehr Arbeit für den Bauch, nimm etwas weniger Gewicht.
Einarmiges Schulterdrücken: Bleib gerade und lehn dich nicht zur Seite.
Arnold Press: Start mit den Handflächen zu dir und dreh sie beim Drücken nach vorn.
Schulterdrücken Maschine: Griffe auf Schulterhöhe einstellen, Rücken bleibt am Polster.
Schulterdrücken Multipresse: Geführte Stange, sie läuft knapp vor dem Gesicht.
Schulterdrücken Kettlebell: Die Kugel liegt außen am Unterarm, das Handgelenk bleibt gerade.
Schulterdrücken mit Band: Stell dich auf das Band und drück nach oben.
Z-Press: Du sitzt auf dem Boden mit gestreckten Beinen. Ohne Lehne arbeitet der Bauch voll mit.

* Lass die Arme neben dem Körper hängen, Ellbogen leicht gebeugt / Heb sie zur Seite, bis sie etwa waagerecht sind / Halt kurz oben / Lass langsam ab
! Kein Schwung aus dem Rücken / Schultern unten lassen / Leichtes Gewicht reicht hier völlig
Seitheben Kurzhantel: Macht die Schultern breiter. Denk daran, die Ellbogen zu heben, nicht die Hände.
Seitheben sitzend: Im Sitzen kannst du kaum schummeln.
Seitheben am Kabel: Das Kabel läuft vor dem Körper vorbei und hält die Spannung konstant.
Seitheben Maschine: Drück mit den Ellbogen oder Oberarmen gegen die Polster.
Seitheben auf der Schrägbank: Leg dich seitlich an die Lehne. Unten ist es viel schwerer als sonst.
Seitheben mit Band: Stell dich auf das Band. Oben wird es am schwersten.
Seitheben angelehnt: Halt dich fest und lehn dich zur Seite, dann arbeitest du länger unter Spannung.

* Halt das Gewicht vor den Oberschenkeln / Heb es mit fast gestreckten Armen nach vorn bis auf Schulterhöhe / Lass es langsam ab
! Nicht mit dem Rücken Schwung holen / Bauch anspannen
Frontheben Kurzhantel: Abwechselnd links und rechts.
Frontheben Langhantel: Schulterbreiter Griff, leichtes Gewicht.
Frontheben am Kabel: Steh mit dem Rücken zum Kabel, es läuft zwischen den Beinen durch.
Frontheben mit Scheibe: Halt die Scheibe seitlich wie ein Lenkrad.

* Beug dich mit geradem Rücken vor oder lehn die Brust an / Lass die Arme leicht gebeugt nach vorn oder unten / Öffne sie zur Seite, bis sie auf Höhe der Schultern sind / Lass langsam zurück
! Denk an die hintere Schulter, nicht an den Nacken / Kein Schwung, lieber leichter
Vorgebeugtes Seitheben: Oberkörper fast waagerecht, Blick zum Boden.
Vorgebeugtes Seitheben am Kabel: Kabel über Kreuz greifen, linke Hand rechts und umgekehrt.
Butterfly Reverse: Setz dich mit der Brust ans Polster und zieh die Griffe nach hinten.
Reverse Flys auf der Schrägbank: Die Bank stützt die Brust, so wird der Rücken geschont.
Band Pull-aparts: Halt das Band vor der Brust und zieh es auseinander. Gut zum Aufwärmen.
Y-Raises: Bäuchlings auf der Schrägbank die Arme schräg nach oben heben, wie ein Y. Sehr leicht anfangen.

* Stell Kabel oder Band auf Kopfhöhe ein / Zieh zum Gesicht, die Ellbogen gehen nach außen / Dreh dabei die Hände neben die Ohren nach hinten / Lass langsam nach
! Schultern unten lassen / Nicht nach hinten lehnen
Face Pulls: Mit dem Seil. Sehr gut für gesunde Schultern und eine gerade Haltung.
Face Pulls mit Band: Geht auch zu Hause an einer stabilen Halterung.

* Halt das Gewicht vor den Oberschenkeln / Zieh es nah am Körper hoch, die Ellbogen führen / Stopp, wenn die Ellbogen auf Schulterhöhe sind / Lass langsam ab
! Nicht höher als schulterhoch ziehen / Wenn es in der Schulter zwickt, lieber Seitheben machen
Aufrechtes Rudern Langhantel: Greif mindestens schulterbreit, das ist angenehmer für die Schultern.
Aufrechtes Rudern Kurzhantel: Die Hände können sich freier bewegen.
Aufrechtes Rudern am Kabel: Gleichmäßiger Zug über den ganzen Weg.

* Leg den Ellbogen an die Seite, im rechten Winkel gebeugt / Dreh den Unterarm langsam, der Ellbogen bleibt am Körper / Dreh kontrolliert zurück
! Sehr leichtes Gewicht / Ein kleines Handtuch unter dem Ellbogen hilft beim Stillhalten
Außenrotation am Kabel: Dreh die Hand vom Bauch weg nach außen.
Innenrotation am Kabel: Dreh die Hand von außen zum Bauch.
Außenrotation mit Band: Halt das Band in beiden Händen und zieh es auseinander.

* Zieh die Hanteln hoch, bis die Oberarme waagerecht sind / Dreh die Unterarme nach oben, die Ellbogen bleiben auf der Höhe / Drück über den Kopf / Geh denselben Weg zurück
! Sehr leicht anfangen / Jeden Schritt langsam und sauber
Cuban Press: Eine Übung für stabile, gesunde Schultern.

* Stütz dich auf die Hände und bring die Hüfte weit nach oben / Beug die Arme und senk den Kopf Richtung Boden / Drück dich wieder hoch
! Kopf nie auf den Boden fallen lassen / Bauch fest anspannen
Pike-Liegestütze: Der Körper bildet ein umgedrehtes V. Gute Vorbereitung auf den Handstand.
Handstand-Liegestütze: An der Wand. Erst, wenn du den Handstand sicher 30 Sekunden hältst.
Handstand an der Wand: Arme gestreckt, Körper lang machen und Sekunden zählen.

* Steh aufrecht, Arme lang, Ellbogen nah am Körper / Beug die Arme und heb das Gewicht Richtung Schulter / Spann den Bizeps oben kurz an / Lass langsam ganz ab
! Ellbogen bleiben an ihrem Platz / Nicht mit dem Rücken schwingen
Bizepscurls Kurzhantel: Handflächen zeigen nach vorn beziehungsweise oben.
Bizepscurls Langhantel: Hier schaffst du meist das höchste Gewicht.
Bizepscurls SZ-Stange: Die gebogene Stange ist angenehmer für die Handgelenke.
Bizepscurls abwechselnd: Links und rechts im Wechsel, der andere Arm macht kurz Pause.
Bizepscurls am Kabel: Gleichmäßige Spannung von unten bis oben.
Bizepscurls Maschine: Die Ellbogen liegen auf Höhe des Drehpunkts.
Bizepscurls mit Band: Stell dich auf das Band. Oben wird es am schwersten.
Einarmige Kabelcurls: Ein Arm nach dem anderen, volle Konzentration.
21er Curls: 7 halbe Wiederholungen unten, 7 halbe oben, 7 ganze. Brennt ordentlich.
Drag Curls: Zieh die Stange direkt am Körper hoch, die Ellbogen gehen nach hinten.
Zottman Curls: Hoch mit den Handflächen oben, oben drehen und mit den Handflächen unten ablassen.

* Halt die Hanteln so, dass die Handflächen zueinander zeigen, wie bei einem Hammer / Beug die Arme, ohne die Hand zu drehen / Lass langsam ab
! Ellbogen bleiben am Körper / Handgelenke gerade
Hammercurls: Trainiert Bizeps und Unterarm zugleich.
Hammercurls am Seil: Mit dem Seil am unteren Kabelzug.
Cross-Body Hammercurls: Führ die Hantel schräg vor dem Körper zur anderen Schulter.

* Leg die Oberarme fest auf oder lass sie frei hängen, sodass sie sich nicht bewegen / Beug nur den Unterarm / Halt oben kurz / Lass langsam ab, bis der Arm fast gestreckt ist
! Unten nicht ruckartig strecken / Weniger Gewicht als im Stehen nehmen
Schrägbankcurls: Die Arme hängen hinter dem Körper, der Bizeps wird stark gedehnt.
Konzentrationscurls: Im Sitzen, Oberarm innen am Oberschenkel anlehnen.
Preacher Curls SZ-Stange: Oberarme liegen auf dem Pult, Schummeln geht nicht.
Preacher Curls Kurzhantel: Einarmig am Pult.
Preacher Curls Maschine: Stell den Sitz so ein, dass die Achseln oben am Polster sind.
Bayesian Curls: Steh mit dem Rücken zum Kabel, der Arm geht leicht nach hinten.
Hohe Kabelcurls: Arme seitlich auf Schulterhöhe, beug sie wie beim Posieren.
Spider Curls: Bäuchlings auf der Schrägbank, Arme hängen senkrecht.
Bizepscurls an Ringen: Lehn dich zurück und zieh die Stirn zu den Händen. Je flacher du liegst, desto schwerer.

* Stell dich vor den Kabelzug, Oberarme eng am Körper / Drück nach unten, bis die Arme gestreckt sind / Halt kurz und spür den Trizeps / Lass langsam bis etwa im rechten Winkel zurück
! Nur die Unterarme bewegen sich / Schultern unten lassen
Trizepsdrücken am Seil: Zieh die Seilenden unten leicht auseinander.
Trizepsdrücken Stange: Mit der geraden Stange geht meist etwas mehr Gewicht.
Trizepsdrücken einarmig: Ein Arm nach dem anderen.
Trizepsdrücken Untergriff: Handflächen zeigen nach oben. Nimm weniger Gewicht.
Trizepsdrücken mit Band: Band oben festmachen, zum Beispiel an einer Klimmzugstange.
Trizepsmaschine: Ellbogen auf Höhe des Drehpunkts und nach vorn unten strecken.

* Bring das Gewicht über oder hinter den Kopf, die Oberarme zeigen nach oben / Beug nur die Ellbogen und senk das Gewicht langsam ab / Streck die Arme wieder
! Ellbogen zeigen nach vorn, nicht weit nach außen / Kein Hohlkreuz
Trizepsdrücken über Kopf am Kabel: Steh mit dem Rücken zum Kabel und lehn dich leicht vor.
Trizepsdrücken über Kopf Kurzhantel: Eine Hantel mit beiden Händen unter der oberen Scheibe halten.
Trizepsdrücken über Kopf einarmig: Senk die Hantel hinter den Kopf, die andere Hand darf stützen.
French Press SZ-Stange: Auf der Bank liegend, Stange langsam zur Stirn oder knapp dahinter senken.
French Press Kurzhantel: Liegend, Hanteln neben den Ohren absenken.
Tate Press: Liegend, Ellbogen nach außen, die Hanteln klappen nach innen zur Brust.
Trizepsstrecken an Ringen: Lehn dich nach vorn in die Ringe und beug nur die Ellbogen. Je flacher, desto schwerer.

* Beug dich mit geradem Rücken vor / Leg den Oberarm an den Körper, der Ellbogen ist gebeugt / Streck den Arm nach hinten / Halt kurz und beug langsam wieder
! Der Oberarm bleibt still / Leichtes Gewicht, dafür ganz strecken
Trizeps-Kickbacks Kurzhantel: Beide Arme zugleich oder nacheinander.
Trizeps-Kickbacks am Kabel: Das Kabel hält auch am Anfang Spannung.

* Leg die Unterarme auf die Oberschenkel oder eine Bank, die Hände ragen über den Rand / Beug nur die Handgelenke nach oben / Lass langsam wieder ab
! Unterarme bleiben liegen / Leicht anfangen, viele Wiederholungen
Handgelenkcurls Langhantel: Handflächen zeigen nach oben.
Handgelenkcurls Kurzhantel: Handflächen nach oben, jede Hand arbeitet für sich.
Umgekehrte Handgelenkcurls: Handflächen zeigen nach unten. Deutlich leichteres Gewicht nehmen.
Handgelenkroller: Arme nach vorn strecken und das Seil mit den Handgelenken auf- und wieder abrollen.

* Greif mit den Handflächen nach unten / Beug die Arme, die Ellbogen bleiben am Körper / Lass langsam ab
! Handgelenke gerade halten / Weniger Gewicht als bei normalen Curls
Reverse Curls: Trainiert die Oberseite der Unterarme und den Bizeps.
Reverse Curls am Kabel: Gleichmäßiger Zug, angenehm für die Handgelenke.

* Nimm das Gewicht mit geradem Rücken auf / Halt es fest neben oder vor dem Körper / Geh aufrecht mit kleinen, ruhigen Schritten / Stell es kontrolliert ab
! Schultern unten, Brust raus / Bauch fest, nicht zur Seite kippen / Beim Abstellen in die Knie gehen
Farmers Walk: Schwere Hanteln, viel Griffkraft. Zähl die Sekunden.
Farmers Walk Kettlebell: Der dicke Griff macht es für die Hände schwerer.
Sandsack tragen: Umarm den Sack vor der Brust und atme ruhig weiter.

* Drück mit den Fingern fest zu / Halt die Spannung / Lass langsam wieder locker
! Beide Hände gleich oft trainieren / Bei Schmerzen im Ellbogen pausieren
Plate Pinch: Halt eine glatte Scheibe nur mit den Fingern. Pass auf deine Füße auf.
Griffkrafttrainer: Ganz schließen, kurz halten, langsam öffnen.

* Leg dich auf den Rücken, die Füße stehen am Boden / Roll Kopf und Schultern langsam vom Boden hoch / Spann den Bauch oben kurz an / Roll langsam zurück
! Nicht am Kopf ziehen / Beim Hochkommen ausatmen / Der untere Rücken bleibt am Boden
Crunches: Kleine Bewegung, große Wirkung.
Crunches am Kabel: Knie dich hin, halt das Seil am Kopf und roll dich Richtung Boden ein.
Crunches Maschine: Roll dich mit dem Bauch ein und zieh nicht mit den Armen.
Negativ-Crunches: Auf der schrägen Bank, die Füße sind eingeklemmt.
Fahrrad-Crunches: Ellbogen und gegenüberliegendes Knie zueinander, dann wechseln.
Fersentippen: Schultern leicht heben und abwechselnd links und rechts die Ferse antippen.
Sit-ups: Komm ganz hoch in den Sitz und roll langsam zurück.
Sit-ups mit Gewicht: Halt eine Scheibe vor der Brust.

* Leg dich auf den Rücken oder halt dich fest / Heb die Beine kontrolliert an / Roll am Ende das Becken leicht ein / Senk sie langsam wieder ab
! Kein Schwung / Unterer Rücken darf nicht ins Hohlkreuz / Mit gebeugten Knien wird es leichter
Reverse Crunches: Knie gebeugt zur Brust ziehen und das Becken kurz vom Boden heben.
Beinheben liegend: Beine fast gestreckt, nur so tief senken, wie der Rücken am Boden bleibt.
Beinheben hängend: An der Stange, Beine gestreckt bis zur Waagerechten.
Knieheben hängend: Die leichtere Variante mit gebeugten Knien.
Beinheben im Stütz: Auf die Holme gestützt, Schultern unten lassen.
Toes to Bar: Die Füße gehen bis zur Stange. Nur mit guter Kontrolle.
Klappmesser: Arme und Beine gleichzeitig zueinander führen.
Flutter Kicks: Beine knapp über dem Boden abwechselnd auf und ab bewegen.
Dragon Flag: Nur die Schultern liegen auf, der Körper bleibt steif. Sehr schwer, langsam herantasten.

* Geh in die Stützposition, der Körper ist eine gerade Linie / Spann Bauch und Po fest an / Halt die Position und atme ruhig weiter
! Hüfte nicht durchhängen lassen und nicht hochstrecken / Hör auf, wenn die Haltung nachlässt
Plank: Auf den Unterarmen, die Ellbogen unter den Schultern.
Seitlicher Plank: Auf einem Unterarm, Hüfte oben halten. Dann die Seite wechseln.
Plank mit Gewicht: Lass dir eine Scheibe auf den unteren Rücken legen.
Plank mit Schultertippen: Im hohen Stütz abwechselnd die andere Schulter antippen, ohne zu wackeln.
Copenhagen Plank: Das obere Bein liegt auf der Bank. Trainiert die Innenseite der Oberschenkel.
Mountain Climbers: Im Liegestütz die Knie abwechselnd zügig zur Brust ziehen.

* Nimm die Position ein und spann den Bauch fest an / Halt die Beine gestreckt / Atme ruhig weiter und zähl die Sekunden
! Lieber kürzer und sauber halten
Hollow Hold: Auf dem Rücken, Schultern und Beine leicht angehoben, der untere Rücken drückt in den Boden.
L-Sit: Stütz dich hoch und halt die Beine waagerecht. Mit angezogenen Knien wird es leichter.

* Knie dich hin und halt das Rad unter den Schultern / Roll langsam nach vorn, der Bauch bleibt fest / Zieh dich zurück, bevor der Rücken durchhängt
! Nur so weit rollen, wie der Rücken gerade bleibt / Po anspannen
Ab-Wheel: Fang mit kurzen Wegen an und werde nach und nach länger.

* Stell dich stabil hin oder setz dich hin / Spann den Bauch an / Beweg dich langsam aus dem Rumpf, nicht aus den Armen / Geh kontrolliert zurück und wechsle die Seite
! Nicht ruckartig drehen / Becken möglichst ruhig halten
Russian Twist: Oberkörper leicht zurücklehnen und das Gewicht von Seite zu Seite führen.
Holzhacker am Kabel: Zieh von oben schräg zur anderen Hüfte, wie beim Holzhacken.
Pallof Press: Drück den Griff vor die Brust und lass dich nicht vom Kabel drehen.
Seitbeugen: Nur auf einer Seite ein Gewicht halten, zur Seite neigen und wieder aufrichten.
Rumpfrotation Maschine: Leichtes Gewicht und eine langsame Drehung.

* Nimm die Ausgangsposition ein und spann den Bauch an / Streck gleichzeitig einen Arm und das gegenüberliegende Bein / Komm langsam zurück und wechsle die Seite
! Rumpf bleibt ruhig / Lieber langsam als viele
Dead Bug: Auf dem Rücken. Der untere Rücken bleibt immer am Boden.
Bird Dog: Im Vierfüßlerstand. Die Hüfte bleibt gerade und kippt nicht.

* Stell dich etwa schulterbreit hin, Zehen leicht nach außen / Spann den Bauch an und atme ein / Geh mit der Hüfte nach hinten unten, die Knie zeigen Richtung Zehen / Geh möglichst so tief, dass die Oberschenkel waagerecht sind / Drück dich über den ganzen Fuß wieder hoch
! Rücken gerade, Brust raus / Fersen bleiben am Boden / Knie nicht nach innen fallen lassen
Kniebeugen: Die Stange liegt auf dem oberen Rücken. Stell die Sicherungsablagen ein.
Kniebeugen mit Pause: Bleib unten zwei Sekunden, bevor du hochkommst.
Kniebeugen Multipresse: Geführte Stange. Die Füße dürfen etwas weiter vorn stehen.
Kniebeugen Kurzhantel: Hanteln neben dem Körper halten.
Kniebeugen ohne Gewicht: Gut zum Lernen und Aufwärmen. Arme nach vorn für das Gleichgewicht.
Frontkniebeugen: Die Stange liegt vorn auf den Schultern, Ellbogen hoch. Du bleibst aufrechter.
Zercher Squats: Die Stange liegt in den Armbeugen. Ein Polster macht es angenehmer.
Box Squats: Setz dich kurz auf eine Kiste, ohne locker zu lassen, und steh wieder auf.
Goblet Squats: Halt eine Hantel senkrecht vor der Brust. Super für den Einstieg.
Goblet Squats Kettlebell: Halt die Kettlebell vor der Brust, die Ellbogen zeigen nach unten.
Sumo Squats: Sehr breiter Stand, Zehen nach außen. Trifft Po und Innenseite.
Belt Squat: Das Gewicht hängt am Gürtel, der Rücken wird geschont.
Sprungkniebeugen: Spring aus der Hocke hoch und lande weich.

* Stell dich mit dem Rücken fest ans Polster, Füße schulterbreit auf die Platte / Lös die Sicherung / Beug die Knie, bis die Oberschenkel etwa parallel zur Platte sind / Drück dich über den ganzen Fuß hoch
! Rücken und Po bleiben am Polster / Knie oben nicht hart durchstrecken / Am Ende die Sicherung wieder einlegen
Hackenschmidt: Viel Arbeit für die Vorderseite der Oberschenkel.
Pendulum Squat: Die Maschine schwingt im Bogen. Sehr tief möglich und schonend für den Rücken.
V-Squat: Mit etwas höherer Fußstellung arbeitet der Po stärker mit.

* Setz dich hin, Rücken und Po fest ans Polster / Stell die Füße auf die Platte und lös die Sicherung / Beug die Knie langsam Richtung Brust / Drück die Platte über die Fersen wieder weg
! Der Po darf unten nicht vom Polster abheben / Knie nie ganz durchstrecken / Knie zeigen Richtung Zehen
Beinpresse: Füße schulterbreit in der Mitte der Platte.
Beinpresse einbeinig: Ein Bein drückt, das andere steht am Boden.
Beinpresse eng: Füße eng zusammen, mehr für die Außenseite der Oberschenkel.

* Setz dich hin, die Knie auf Höhe des Drehpunkts / Das Polster liegt knapp über dem Fuß / Streck die Beine, bis sie fast gerade sind / Halt kurz und lass langsam ab
! Nicht hochreißen / An den Griffen festhalten, der Po bleibt sitzen
Beinstrecker: Trainiert gezielt die Vorderseite der Oberschenkel.
Beinstrecker einbeinig: Ein Bein nach dem anderen, gleicht Unterschiede aus.

* Mach einen großen Schritt, der Oberkörper bleibt aufrecht / Senk das hintere Knie bis knapp über den Boden / Drück dich über die vordere Ferse wieder hoch / Wechsle die Seite
! Vorderes Knie bleibt über dem Fuß / Schritt breit genug für ein gutes Gleichgewicht
Split Squats: Die Füße bleiben an ihrem Platz, du gehst nur auf und ab.
Bulgarische Kniebeugen: Der hintere Fuß liegt auf einer Bank. Anstrengend, aber sehr wirksam.
Bulgarische Kniebeugen Langhantel: Nimm die Stange erst, wenn du mit Kurzhanteln sicher stehst.
Ausfallschritte Kurzhantel: Schritt nach vorn und wieder zurück in den Stand.
Ausfallschritte Langhantel: Die Stange liegt auf dem oberen Rücken. Geh ruhig und sicher.
Ausfallschritte im Gehen: Schritt für Schritt vorwärts. Du brauchst etwas Platz.
Ausfallschritte rückwärts: Schritt nach hinten, das ist sanfter für die Knie.
Seitliche Ausfallschritte: Großer Schritt zur Seite, das andere Bein bleibt gestreckt.
Cossack Squats: Breiter Stand, von einer Seite zur anderen wechseln. Macht auch beweglicher.

* Stell einen Fuß ganz auf die Kiste / Drück dich über die Ferse hoch, bis du oben stehst / Steig langsam und kontrolliert wieder ab
! Nicht mit dem unteren Bein abstoßen / Kiste muss fest stehen
Step-ups: Erst alle Wiederholungen auf einer Seite, dann wechseln.
Box Jumps: Spring mit beiden Füßen auf die Kiste, lande weich und steig wieder herunter.

* Steh stabil und streck die Arme nach vorn / Beug das Knie langsam und kontrolliert / Komm ohne Schwung wieder hoch
! Halt dich anfangs an etwas fest / Bei Knieschmerzen aufhören
Pistol Squats: Einbeinige Kniebeuge, das andere Bein ist nach vorn gestreckt.
Sissy Squats: Knie nach vorn, Oberkörper nach hinten, von Knie bis Schulter alles gerade.

* Lehn den Rücken flach an die Wand / Rutsch herunter, bis die Knie im rechten Winkel sind / Halt die Position und atme ruhig weiter
! Knie über den Füßen / Hände nicht auf die Beine drücken
Wandsitzen: Einfach und überall machbar. Zähl die Sekunden.

* Stell dich stabil hin oder setz dich ans Polster / Führ das Bein langsam gegen den Widerstand / Halt kurz / Lass kontrolliert zurück
! Nicht schwingen / Oberkörper ruhig halten
Adduktorenmaschine: Drück die Beine zusammen. Trainiert die Innenseite.
Adduktoren am Kabel: Zieh das Bein von außen nach innen vor dem Standbein vorbei.
Abduktorenmaschine: Drück die Beine auseinander. Trainiert die Außenseite vom Po.
Abduktoren am Kabel: Führ das Bein gestreckt zur Seite weg.

* Stell die Maschine so ein, dass die Knie am Drehpunkt sind / Das Polster liegt knapp über der Ferse / Beug die Knie und zieh die Fersen Richtung Po / Lass langsam wieder strecken
! Hüfte bleibt unten oder am Polster / Langsam ablassen, da passiert viel
Beinbeuger liegend: Auf dem Bauch, die Hüfte drückt ins Polster.
Beinbeuger sitzend: Im Sitzen, das obere Polster hält die Oberschenkel fest.
Beinbeuger stehend: Ein Bein nach dem anderen, der Oberkörper bleibt ruhig.
Beinbeuger am Kabel: Manschette um den Knöchel, Ferse Richtung Po ziehen.
Beinbeuger mit Band: Band um die Knöchel, auf den Bauch legen und Fersen heranziehen.

* Knie dich hin, die Füße sind fest eingehakt / Spann Po und Bauch an / Lehn dich mit geradem Körper so langsam wie möglich nach vorn / Fang dich ab oder zieh dich zurück
! Hüfte bleibt gestreckt / Am Anfang nur ein kleines Stück gehen
Nordic Curls: Sehr schwer. Fang dich mit den Händen ab und drück dich hoch.
Glute Ham Raise: An der Maschine. Zieh dich mit der Rückseite der Beine nach oben.

* Leg dich auf den Rücken, die Füße auf Ball oder Gleiter / Heb die Hüfte an, bis der Körper gerade ist / Zieh die Fersen heran / Streck die Beine langsam wieder
! Die Hüfte bleibt die ganze Zeit oben / Arme am Boden geben Halt
Beinbeuger auf dem Gymnastikball: Der Ball rollt mit, das trainiert auch das Gleichgewicht.
Beinbeuger mit Gleitern: Geht auch mit einem Handtuch auf glattem Boden.

* Lehn den oberen Rücken an eine Bank, die Füße stehen hüftbreit / Schieb die Hüfte nach oben, bis Oberkörper und Oberschenkel eine Linie sind / Spann den Po oben kurz fest an / Senk langsam ab
! Kinn leicht zur Brust / Nicht ins Hohlkreuz drücken / Oben sind die Unterschenkel senkrecht
Hip Thrust: Leg ein Polster zwischen Stange und Hüfte. Die beste Übung für den Po.
Hip Thrust Maschine: Gurt oder Polster über die Hüfte, kein Aufbau nötig.
Hip Thrust Multipresse: Geführte Stange, ebenfalls mit Polster.
Hip Thrust einbeinig: Ein Fuß bleibt in der Luft. Das reicht oft schon ohne Gewicht.
Hip Thrust Kurzhantel: Halt die Hantel mit beiden Händen auf der Hüfte.

* Leg dich auf den Rücken, die Füße nah am Po / Drück die Hüfte nach oben und spann den Po an / Halt kurz / Senk langsam ab
! Nicht ins Hohlkreuz drücken / Über die Fersen drücken
Beckenheben: Der einfache Einstieg für zu Hause.
Beckenheben mit Band: Band über den Knien, die Knie gegen das Band nach außen drücken.
Frog Pumps: Fußsohlen aneinander, Knie nach außen. Viele schnelle Wiederholungen.

* Stütz dich ab, der Rücken bleibt gerade / Führ ein Bein aus der Hüfte nach hinten oder zur Seite / Spann den Po kurz an / Führ das Bein langsam zurück
! Nicht ins Hohlkreuz ausweichen / Becken ruhig halten
Kickbacks am Kabel: Manschette um den Knöchel, Bein nach hinten strecken.
Kickbacks Maschine: Drück die Platte mit der Ferse nach hinten.
Kickbacks im Vierfüßlerstand: Knie bleibt gebeugt, die Fußsohle geht Richtung Decke.
Fire Hydrants: Im Vierfüßlerstand das gebeugte Bein zur Seite heben.
Clamshells: Auf der Seite liegend, Füße zusammen, das obere Knie öffnen.
Seitliches Gehen mit Band: Leicht in die Knie und kleine Schritte zur Seite, das Band bleibt gespannt.

* Stell dich mit den Fußballen fest hin, die Fersen sind frei / Drück dich so hoch wie möglich auf die Zehen / Halt oben eine Sekunde / Lass die Fersen langsam tief absinken
! Ganzer Weg von ganz unten bis ganz oben / Nicht wippen
Wadenheben stehend Maschine: Schultern unter die Polster, Knie fast gestreckt.
Wadenheben sitzend: Die Knie sind gebeugt, das trifft den tiefer liegenden Wadenmuskel.
Wadenheben an der Beinpresse: Nur die Fußballen auf der Platte. Rutsch nicht ab und beug die Knie nicht.
Wadenheben Multipresse: Stell dich auf eine Stufe oder Scheibe.
Wadenheben Kurzhantel: Auf einer Stufe mit Hanteln in den Händen.
Wadenheben einbeinig: Halt dich fest, ein Bein arbeitet allein.
Wadenheben ohne Gewicht: Überall machbar, viele Wiederholungen.
Donkey Calf Raises: Vorgebeugt mit Gewicht auf der Hüfte, die Waden werden stark gedehnt.

* Lehn dich mit dem Rücken an eine Wand, die Füße stehen ein Stück davor / Zieh die Fußspitzen so weit wie möglich hoch / Senk sie langsam wieder ab
! Knie bleiben gestreckt / Viele Wiederholungen
Schienbeinheben: Stärkt die Vorderseite vom Unterschenkel. Gut für Läufer.

* Stell dich hüftbreit hin, das Gewicht vor dir / Schieb die Hüfte zurück, der Rücken ist gerade / Streck die Hüfte explosiv und nutz den Schwung für das Gewicht / Fang es weich ab
! Die Kraft kommt aus der Hüfte, nicht aus den Armen / Rücken immer gerade / Erst die Technik lernen, dann mehr Gewicht
Kettlebell Swings: Schwing bis etwa auf Schulterhöhe. Oben steht der Körper ganz gerade.
Kettlebell Clean: Bring die Kugel nah am Körper vor die Schulter, ohne dass sie auf den Arm knallt.
Kettlebell Snatch: In einem Zug über den Kopf. Lern vorher Swing und Clean.
Kurzhantel Snatch: Vom Boden in einem Zug über den Kopf, danach die Seite wechseln.
Umsetzen: Zieh die Stange explosiv hoch und fang sie vorn auf den Schultern.
Umsetzen und Stoßen: Erst auf die Schultern, dann mit Beinschwung über den Kopf.
Reißen: Mit weitem Griff in einem Zug über den Kopf. Am besten mit Trainer lernen.

* Halt das Gewicht auf Höhe der Schultern oder der Brust / Geh in eine tiefe Kniebeuge / Steh kraftvoll auf und nutz den Schwung nach oben / Fang das Gewicht ab und geh direkt wieder tief
! Fersen bleiben am Boden / Gleichmäßig atmen
Thruster Langhantel: Kniebeuge und Schulterdrücken in einem Zug.
Thruster Kurzhantel: Hanteln auf den Schultern, oben ganz strecken.
Wall Balls: Wirf den Ball aus der Kniebeuge hoch an die Wand und fang ihn wieder.

* Leg dich auf den Rücken und streck das Gewicht mit einem Arm nach oben / Stütz dich erst auf den Ellbogen, dann auf die Hand / Zieh ein Bein unter dir durch ins Knien / Steh auf und geh denselben Weg zurück
! Der Blick bleibt beim Gewicht / Ganz langsam, Schritt für Schritt / Erst ohne Gewicht üben
Turkish Get-up: Üb zuerst mit einem Schuh auf der Faust. Fällt er herunter, war es zu wackelig.

* Geh in die Hocke und stütz dich mit den Händen auf / Spring oder steig mit den Füßen nach hinten in den Liegestütz / Mach einen Liegestütz und komm zurück in die Hocke / Steh auf oder spring hoch
! Bauch fest, damit der Rücken nicht durchhängt / Finde ein Tempo, das du halten kannst
Burpees: Bringt den Puls schnell hoch, ganz ohne Geräte.
Man Makers: Mit Kurzhanteln: Liegestütz, auf jeder Seite einmal rudern, aufstehen und über den Kopf drücken.
HIIT: Wechsle kurze, harte Abschnitte mit Pausen ab, zum Beispiel 30 Sekunden Burpees und 30 Sekunden Pause.

* Such dir ein Tempo, das du halten kannst / Beweg dich gleichmäßig und locker / Atme ruhig weiter
! Weich auf dem Fußballen landen / Langsam anfangen und steigern
Hampelmänner: Beine auseinander und Arme hoch, dann wieder zusammen. Gut zum Aufwärmen.
Seilspringen: Kleine Sprünge, das Seil drehst du aus den Handgelenken.
Seilspringen auf Zehen: Die Fersen berühren den Boden nicht, das trainiert die Waden.

* Geh in den Vierfüßlerstand und heb die Knie knapp vom Boden / Setz gleichzeitig die gegenüberliegende Hand und den Fuß vor / Mach kleine, ruhige Schritte
! Rücken bleibt flach / Hüfte nicht hochstrecken
Bear Crawl: Trainiert Bauch, Schultern und Beine zugleich.

* Heb den Ball mit gestreckten Armen über den Kopf / Spann den Bauch an und wirf ihn kraftvoll vor dir auf den Boden / Geh in die Knie und heb ihn mit geradem Rücken wieder auf
! Nimm einen Ball, der nicht zurückspringt / Beim Werfen ausatmen
Medizinball-Slams: Gut, um Dampf abzulassen.

* Bring den Schlitten auf ein passendes Gewicht / Spann den Bauch an / Mach kurze, kräftige Schritte / Halt das Tempo gleichmäßig
! Rücken gerade / Schuhe mit gutem Halt tragen
Schlitten schieben: Arme gestreckt oder gebeugt, Körper weit nach vorn lehnen.
Schlitten ziehen: Lehn dich zurück und geh rückwärts. Sehr gut und schonend für die Knie.

* Geh leicht in die Knie, ein Seilende in jeder Hand / Schlag die Seile abwechselnd auf und ab / Halt die Wellen gleichmäßig
! Bauch fest, Rücken gerade / Schultern locker lassen
Battle Ropes: Kurze Runden von 20 bis 40 Sekunden reichen.

* Fang fünf Minuten locker an / Such dir ein Tempo, bei dem du es bis zum Schluss schaffst / Lauf am Ende locker aus
! Aufrecht bleiben, Schultern locker / Beim lockeren Ausdauertraining solltest du dich noch unterhalten können / Trag gute Schuhe
Laufband: Klemm den Sicherheitsclip an und halt dich beim Laufen nicht fest.
Laufband Steigung: Zügig bergauf gehen. Schont die Gelenke und trainiert den Po.
Laufen draußen: Kurze, leichte Schritte statt langer.
Gehen: Unterschätzt gut. Jeden Tag 20 bis 30 Minuten bringen schon viel.
Stairmaster: Ganzer Fuß auf die Stufe, nur leicht an den Griffen festhalten.

* Stell das Gerät auf deine Größe ein / Fang locker an und steigere dich langsam / Halt einen gleichmäßigen Rhythmus / Lass die letzten Minuten locker auslaufen
! Rücken gerade, Schultern locker / Lieber gleichmäßig als zu schnell starten
Crosstrainer: Der ganze Fuß bleibt auf dem Tritt. Schieb und zieh mit den Armen mit.
Fahrradergometer: Sattel so hoch, dass das Knie unten fast gestreckt ist.
Spinning: Wechsle zwischen leichten und schweren Abschnitten.
Radfahren draußen: Helm auf, und lieber schnell mit leichtem Gang treten.
Air Bike: Je stärker du trittst, desto schwerer wird es. Perfekt für kurze Sprints.
Rudergerät: Erst die Beine drücken, dann zurücklehnen, dann die Arme ziehen. Zurück in umgekehrter Reihenfolge.
SkiErg: Zieh von oben nach unten und nimm den ganzen Oberkörper mit.

* Schwimm dich ein paar Minuten locker ein / Bleib flach und lang im Wasser / Atme unter Wasser aus und darüber ein
! Pausen am Beckenrand sind völlig okay / Nie allein in offenen Gewässern schwimmen
Schwimmen: Schont die Gelenke und trainiert den ganzen Körper.

* Wärm dich kurz auf / Geh langsam in die Dehnung, bis es leicht zieht / Halt etwa 30 Sekunden und atme ruhig / Wechsle Seite oder Übung
! Es darf ziehen, aber nie wehtun / Nicht federn
Dehnen: Zum Beispiel aus dem Stand langsam Richtung Zehen beugen.

* Stell dich seitlich versetzt hin, die Hände am Kinn / Schlag gerade zum Sack und dreh die Hüfte mit / Zieh die Hand sofort zurück ans Kinn
! Handgelenk gerade, sonst verletzt du dich / Bandagen und Handschuhe tragen / Knie locker lassen
Boxen am Sandsack: Zwei bis drei Minuten schlagen, eine Minute Pause.
`;
const ANLEITUNG = {}; // Name → { schritte, tipps, hinweis }
{ let schritte, tipps;
  const teile = z => z.slice(2).split(" / ");
  for (const z of ANLEITUNG_ROH.split("\n")) {
    if (z[0] === "*") schritte = teile(z); else if (z[0] === "!") tipps = teile(z);
    else if (z) { const i = z.indexOf(": "); ANLEITUNG[z.slice(0, i)] = { schritte, tipps, hinweis: z.slice(i + 2) }; }
  } }
if (typeof module !== "undefined") module.exports = { ANLEITUNG };
