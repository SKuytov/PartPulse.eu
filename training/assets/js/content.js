/* PartPulse training content. Every text is a pair: [English, Bulgarian].
   Keep claims in line with the product: no savings figures, no automatic ordering or ERP posting,
   no qualified e-signature, technicians never see prices. */
(function () {
  'use strict';

  var shot = function (src, w, h, en, bg, opt) {
    return Object.assign({ type: 'img', src: 'assets/img/' + src, w: w, h: h, cap: [en, bg] }, opt || {});
  };
  var flow = function (en, bg, steps) { return { type: 'flow', cap: [en, bg], steps: steps }; };
  var sec = function (en, bg, pEn, pBg, fig) { return { h: [en, bg], p: [pEn, pBg], fig: fig }; };
  var q = function (question, options, answer, why) { return { q: question, o: options, a: answer, why: why }; };

  var lessons = {};

  /* ================= PartPulse V3 ================= */

  lessons['v3-find'] = {
    mins: 5,
    title: ['Find a spare part', 'Намиране на резервна част'],
    lead: ['Search by code, name or scan, then confirm the part by its photo.', 'Търсете по код, име или сканиране и потвърдете частта по снимката.'],
    sections: [
      sec('One part, one code', 'Една част, един код',
        'Each spare part has one internal code. Brand names, manufacturer numbers and supplier codes are linked to that code, so you look for the part and not for the label on one particular box.',
        'Всяка резервна част има един вътрешен код. Марките, номерите на производителя и кодовете на доставчиците са свързани с него, затова търсите самата част, а не надписа върху конкретна кутия.',
        { type: 'codes', cap: ['One real part record: searching by number or by a word from the name leads to the same item.', 'Запис на реална част: търсенето по номер или по дума от името води до един и същ артикул.'] }),
      sec('Search by code or name', 'Търсене по код или име',
        'Open Spare Parts and type a code, a manufacturer number or part of the name. Search works in Bulgarian and English, in Cyrillic or Latin letters, and forgives typing mistakes.',
        'Отворете „Резервни части“ и напишете код, номер на производител или част от името. Търсенето работи на български и английски, на кирилица или латиница, и прощава правописни грешки.'),
      sec('Scan it', 'Сканиране',
        'If the box or shelf label has a barcode or QR code, open Scanner and scan it. A USB scanner or typing the code works too. The camera needs the secure (HTTPS) address of the app.',
        'Ако на кутията или рафта има баркод или QR код, отворете „Сканер“ и го сканирайте. Може и с USB скенер или като напишете кода. Камерата изисква защитения (HTTPS) адрес на приложението.'),
      sec('Confirm before you take it', 'Проверете, преди да вземете',
        'Compare the photo, code, manufacturer and size with the old part. Then read the location: building, warehouse and shelf. If two results look alike, do not guess. Ask the storekeeper.',
        'Сравнете снимката, кода, производителя и размера със старата част. След това вижте мястото: сграда, склад и рафт. Ако два резултата си приличат, не гадайте, а попитайте склада.'),
      sec('Good habits', 'Добри навици',
        'Search for the existing record before asking for a new part, so one part does not end up under two codes. If the photo is missing, the label is wrong or the shelf does not match the screen, tell the storekeeper the same day. A corrected record saves the next person the search, especially on a night shift when nobody is there to ask.',
        'Потърсете съществуващия запис, преди да поискате нова част, за да не се окаже една част с два кода. Ако липсва снимка, етикетът е грешен или рафтът не отговаря на екрана, кажете на склада още същия ден. Поправеният запис спестява търсене на следващия човек, особено в нощна смяна, когато няма кого да попита.')
    ],
    task: [
      ['Open Spare Parts and search for a part you know by its code (for example 100263, if it is in your catalogue).', 'Отворете „Резервни части“ и потърсете позната част по код (например 100263, ако е в каталога ви).'],
      ['Search again using one word from its name.', 'Потърсете отново с една дума от името.'],
      ['Open the part. Check the photo and manufacturer, and note the warehouse and shelf.', 'Отворете частта. Проверете снимката и производителя и запишете склада и рафта.']
    ],
    quiz: [
      q(['The same part is sold under two manufacturer numbers. What should you expect in V3?', 'Една и съща част се продава с два номера на производител. Какво очаквате във V3?'],
        [['Two separate items with their own codes', 'Два отделни артикула със свои кодове'],
         ['One internal code with both numbers linked to it', 'Един вътрешен код, с който са свързани и двата номера'],
         ['Only the newest number is kept', 'Пази се само по-новият номер']], 1,
        ['One code links every brand and number for the same part.', 'Един код свързва всички марки и номера на същата част.']),
      q(['A search result looks like your part, but you are not sure. What do you do?', 'Резултатът прилича на вашата част, но не сте сигурни. Какво правите?'],
        [['Compare code, manufacturer, size and photo, and ask if still unsure', 'Сравнявам код, производител, размер и снимка и питам, ако още се колебая'],
         ['Take it; search only shows exact matches', 'Взимам я, защото търсенето показва само точни съвпадения'],
         ['Create a new part with your description', 'Създавам нова част с моето описание']], 0,
        ['Search forgives typing mistakes, so always confirm the part itself.', 'Търсенето прощава грешки, затова винаги потвърждавайте самата част.'])
    ]
  };

  lessons['v3-issue'] = {
    mins: 5,
    title: ['Issue a part to a machine', 'Изписване на част към машина'],
    lead: ['Card, scan, machine, quantity: the record shows who took what.', 'Карта, сканиране, машина, количество: записът показва кой какво е взел.'],
    sections: [
      sec('Identify yourself', 'Идентифицирайте се',
        'At the workshop kiosk, sign in with your RFID card. Use only your own card: your name goes on the record of every part taken in your session.',
        'На киоска в работилницата влезте с вашата RFID карта. Ползвайте само своята карта: името ви влиза в записа на всяка част, взета по време на сесията.',
        flow('The issue sequence', 'Последователност при изписване', [
          ['Card', 'Карта'], ['Scan the part', 'Сканиране на частта'], ['Machine', 'Машина'], ['Quantity', 'Количество'], ['Confirm', 'Потвърждение']])),
      sec('Scan the part', 'Сканирайте частта',
        'Open Scanner and scan the barcode or QR code, or type the code. Check that the name and photo on screen match what is in your hand.',
        'Отворете „Сканер“ и сканирайте баркода или QR кода, или напишете кода. Проверете дали името и снимката на екрана отговарят на това в ръката ви.'),
      sec('Machine and quantity', 'Машина и количество',
        'Choose the machine the part will be fitted to and enter the quantity you actually take. The machine can be left empty, but then the part does not appear in any machine history.',
        'Изберете машината, на която ще се монтира частта, и въведете количеството, което наистина взимате. Машината може да остане празна, но тогава частта не влиза в историята на нито една машина.'),
      sec('Confirm', 'Потвърдете',
        'After you confirm, stock goes down and the movement keeps who, what, how many, which machine and when. You cannot issue more than the recorded stock. If the shelf and the screen disagree, tell the storekeeper. Restocking is not part of the technician role.',
        'След потвърждение наличността намалява, а движението пази кой, какво, колко, за коя машина и кога. Не може да изпишете повече от отчетената наличност. Ако рафтът и екранът се разминават, кажете на склада. Зареждането не влиза в ролята на техника.'),
      sec('Good habits', 'Добри навици',
        'Record the part at the moment you take it, not at the end of the shift from memory. Issue only what leaves the shelf for that machine. If you took the wrong part or quantity, do not try to hide it with a second entry: return the part and ask the storekeeper to correct the record. Sign out when you leave the kiosk so nobody else works under your name.',
        'Записвайте частта в момента, в който я взимате, а не по памет в края на смяната. Изписвайте само това, което напуска рафта за тази машина. Ако сте взели грешна част или количество, не го прикривайте с втори запис, а върнете частта и помолете склада да коригира. Излезте от киоска, когато приключите, за да не работи друг от ваше име.')
    ],
    task: [
      ['At a training kiosk, sign in with your card and scan a part.', 'На учебен киоск влезте с картата си и сканирайте част.'],
      ['Choose a machine and enter quantity 1.', 'Изберете машина и въведете количество 1.'],
      ['Check every field. Confirm only if you really take the part.', 'Проверете всички полета. Потвърдете само ако наистина взимате частта.']
    ],
    quiz: [
      q(['Why choose the machine when you issue a part?', 'Защо избирате машина при изписване?'],
        [['So the part shows in that machine’s history and cost', 'За да влезе частта в историята и разхода на тази машина'],
         ['So the machine stops automatically', 'За да спре машината автоматично'],
         ['So a new order is sent to the supplier', 'За да се изпрати поръчка към доставчика']], 0,
        ['Machine history and cost are built from these records.', 'Историята и разходът по машина се градят от тези записи.']),
      q(['A colleague without their card asks you to take a part for their job. What is right?', 'Колега без карта ви моли да вземете част за неговата работа. Кое е правилно?'],
        [['Issue it on your card and leave the machine empty', 'Изписвам я с моята карта и оставям машината празна'],
         ['Take it now and record nothing', 'Взимам я и не записвам нищо'],
         ['The record should name the person taking it, so they use their own access', 'Записът трябва да показва кой взима, затова колегата ползва своя достъп']], 2,
        ['“Who took what” is only true if each person uses their own card.', '„Кой какво е взел“ е вярно само ако всеки ползва своята карта.'])
    ]
  };

  lessons['v3-twin'] = {
    mins: 6,
    title: ['Open the digital twin', 'Дигитален двойник на машината'],
    lead: ['Find a part by its place on the exploded drawing.', 'Намерете частта по мястото ѝ върху разгънатия чертеж.'],
    sections: [
      sec('The drawing is the catalogue', 'Чертежът е каталогът',
        'Open Digital twin and choose a machine. The exploded drawing shows the assembly with numbered balloons. The ACM 17 main assembly, for example, has 29 numbered positions and 36 part references.',
        'Отворете „Дигитален двойник“ и изберете машина. Разгънатият чертеж показва възела с номерирани балони. Главният възел на ACM 17 например има 29 номерирани позиции и 36 референции към части.',
        shot('acm17-drawing.webp', 2400, 2264, 'ACM 17 main assembly. Manufacturer drawing shown for demonstration.', 'Главен възел на ACM 17. Чертежът на производителя е показан за демонстрация.', { drawing: true })),
      sec('Tap a number', 'Докоснете номер',
        'Tap a balloon to open the part behind that position: its part code, the quantity used per machine, and the stock and shelf. Technicians do not see prices.',
        'Докоснете балон, за да отворите частта на тази позиция: кода, количеството в една машина, наличността и рафта. Техниците не виждат цени.'),
      sec('Use it at the machine', 'На машината',
        'Find the same area on the real machine, match the position, then confirm the code against the part itself before you issue it. The numbers of positions and references differ, so read the part list instead of assuming one balloon means one item.',
        'Намерете същото място на самата машина, сравнете позицията и сверете кода с частта, преди да я изпишете. Броят на позициите и на референциите е различен, затова четете списъка с части и не приемайте, че един балон значи един артикул.'),
      sec('Drawings and 3D models', 'Чертежи и 3D модели',
        'Where files have been added to a part, photos, datasheets, PDF drawings and 3D models open in the browser. A 3D model can be rotated, measured and cut in section.',
        'Когато към частта има добавени файлове, снимките, техническите листове, PDF чертежите и 3D моделите се отварят в браузъра. 3D моделът може да се върти, измерва и разрязва.'),
      sec('Good habits', 'Добри навици',
        'Check that you opened the right machine and the right assembly before you read a number: similar machines can differ. If a balloon points to the wrong part, or a part is missing, report it to whoever maintains the catalogue instead of working around it. Never remove guards or open a machine just to compare it with the drawing; follow your isolation rules first.',
        'Проверете дали сте отворили правилната машина и правилния възел, преди да четете номер: сходни машини може да се различават. Ако балон сочи грешна част или частта липсва, съобщете на поддържащия каталога, вместо да заобикаляте проблема. Не сваляйте предпазители и не отваряйте машина само за да я сравните с чертежа – първо спазете правилата за обезопасяване.')
    ],
    task: [
      ['Open Digital twin and choose a machine.', 'Отворете „Дигитален двойник“ и изберете машина.'],
      ['Tap one balloon. Write down the part code and quantity per machine.', 'Докоснете един балон. Запишете кода и количеството в машината.'],
      ['Find that position on the real machine, keeping safety rules.', 'Намерете позицията на машината, като спазвате правилата за безопасност.']
    ],
    quiz: [
      q(['What do you get when you tap a balloon?', 'Какво получавате, когато докоснете балон?'],
        [['An automatic order to the supplier', 'Автоматична поръчка към доставчика'],
         ['The part at that position, with code, quantity per machine and location', 'Частта на тази позиция с код, количество в машината и място'],
         ['The purchase price of the whole machine', 'Покупната цена на цялата машина']], 1,
        ['The balloon is a shortcut from the drawing to the part record.', 'Балонът е пряк път от чертежа към записа на частта.']),
      q(['An assembly has 29 positions but 36 part references. What follows?', 'Един възел има 29 позиции, но 36 референции към части. Какво следва?'],
        [['Seven parts are missing from the drawing', 'Седем части липсват от чертежа'],
         ['Every balloon number is also the part code', 'Номерът на балона е и код на частта'],
         ['Check the part list and code; do not assume one balloon equals one item', 'Проверявам списъка и кода; един балон не значи непременно един артикул']], 2,
        ['Balloon numbers are positions on the drawing, not part codes.', 'Номерата на балоните са позиции в чертежа, а не кодове на части.'])
    ]
  };

  lessons['v3-stop'] = {
    mins: 6,
    title: ['Call a technician and record a stop', 'Повикване на техник и запис на престой'],
    lead: ['The Downtime workspace at the machine: call, accept, reason, close.', 'Работното пространство „Престой“ на машината: повикване, приемане, причина, край.'],
    sections: [
      sec('Call from the machine', 'Повикване от машината',
        'This is the Downtime workspace inside PartPulse V3. On the station tablet, one touch calls a technician. The workshop board sounds until someone accepts, and unanswered calls escalate.',
        'Това е работното пространство „Престой“ в PartPulse V3. На таблета до машината с едно докосване викате техник. Таблото в работилницата звъни, докато някой приеме, а неприетите повиквания се ескалират.',
        shot('v3-station.png', 1280, 900, 'Station tablet with an open call and the button for a new downtime record.', 'Таблет на машината с отворено повикване и бутон за нов запис за престой.', { bgUi: true })),
      sec('Accept', 'Приемане',
        'The technician accepts the call. The machine then shows as accepted, so colleagues know someone is on the way. More than one technician can join the same repair with a card or PIN.',
        'Техникът приема повикването. Машината вече се показва като приета и колегите знаят, че някой идва. Към един ремонт могат да се включат няколко техници с карта или ПИН.',
        shot('v3-tv.png', 1600, 900, 'Workshop screen: red means a call or open stop, amber an accepted call.', 'Екран в работилницата: червено е повикване или отворен престой, жълто – прието повикване.', { bgUi: true })),
      sec('Close and give the reason', 'Край и причина',
        'Pressing Done stops the clock at once. The description can follow afterwards, but do add the reason: analytics are only as good as what is recorded.',
        'Бутонът „Готово“ спира часовника веднага. Описанието може да се допълни след това, но задължително посочете причината: анализите са толкова точни, колкото са записите.'),
      sec('Mistakes and past stops', 'Грешки и минали спирания',
        'Cancel a call made by mistake. For a short stop that has already ended, add a new downtime record on the station; it goes to the current shift and the shift report.',
        'Откажете повикване, направено по грешка. За кратко спиране, което вече е приключило, добавете нов запис за престой от таблета; той влиза в текущата смяна и в сменния отчет.'),
      sec('Good habits', 'Добри навици',
        'Make the call when the machine stops, not after you have tried everything, so the waiting time is real. Choose the correct machine and, when asked, the type of call. Write the reason in words the next shift will understand: what you saw, what you did and what is still open. If the machine is not safe, follow your site safety rules before touching the tablet.',
        'Подайте повикването, когато машината спре, а не след като сте опитали всичко, за да е вярно времето за чакане. Изберете правилната машина и, когато се иска, вида на повикването. Опишете причината така, че следващата смяна да я разбере: какво сте видели, какво сте направили и какво остава. Ако машината не е безопасна, първо спазете правилата за безопасност и тогава посегнете към таблета.')
    ],
    task: [
      ['Tell your team first: a call sounds on the workshop board. Use a training station.', 'Първо предупредете екипа: повикването звъни на таблото. Ползвайте учебна станция.'],
      ['Make a call, have a colleague accept it, then press Done.', 'Направете повикване, колега да го приеме, след това натиснете „Готово“.'],
      ['Add the reason and find the stop in the shift report.', 'Добавете причината и намерете спирането в сменния отчет.']
    ],
    quiz: [
      q(['How long does the workshop board keep sounding?', 'Докога звъни таблото в работилницата?'],
        [['For five seconds only', 'Само пет секунди'],
         ['Until someone accepts the call', 'Докато някой приеме повикването'],
         ['Until the monthly report is made', 'До изготвяне на месечния отчет']], 1,
        ['The sound stops when a technician takes responsibility.', 'Звукът спира, когато техник поеме повикването.']),
      q(['A jam was cleared before anyone called. How do you record it?', 'Засядане е отстранено, преди някой да повика. Как го записвате?'],
        [['Add a new downtime record on the station', 'С нов запис за престой от таблета на машината'],
         ['Do not record short stops', 'Кратките спирания не се записват'],
         ['Make a call and leave it open', 'Правя повикване и го оставям отворено']], 0,
        ['Short finished stops belong in the shift report too.', 'И кратките приключили спирания влизат в сменния отчет.'])
    ]
  };

  lessons['v3-cost'] = {
    mins: 5,
    title: ['Read the cost and the history', 'Разходи и история по машина'],
    lead: ['What was used on a machine and why it stopped.', 'Какво е вложено в машината и защо е спирала.'],
    sections: [
      sec('Machine history', 'История на машината',
        'Every part issued to a machine stays in its record: which part, how many, who took it and when. Read it before a repair to see what was replaced recently.',
        'Всяка част, изписана към машина, остава в нейния запис: коя част, колко, кой я е взел и кога. Прегледайте я преди ремонт, за да видите какво е сменяно наскоро.'),
      sec('Cost per machine', 'Разход по машина',
        'Issued parts add up to a maintenance cost per machine, kept separate from lost production. Only roles allowed to see prices can read money values. Technicians do not see prices.',
        'От изписаните части се натрупва разход за поддръжка по машина, отделно от загубеното производство. Паричните стойности се виждат само от роли с достъп до цени. Техниците не виждат цени.'),
      sec('Downtime analytics', 'Анализ на престоя',
        'In Downtime, the Analyses tab filters by period, machine, department, loss category and shift. It shows stop time, number of events, repair time and the main causes. Check the data-problem count: events without minutes are not in the totals.',
        'В „Престой“ разделът „Анализи“ филтрира по период, машина, отдел, категория загуба и смяна. Показва време на престой, брой събития, време за ремонт и основните причини. Следете проблемите с данни: събития без минути не участват в сумите.',
        shot('v3-analytics.png', 1600, 1000, 'Downtime analytics for a chosen period.', 'Анализ на престоя за избран период.', { bgUi: true })),
      sec('Reorder suggestions', 'Предложения за презапасяване',
        'Items below their reorder level can be turned into a quotation request. V3 does not place orders on its own; a person decides.',
        'Артикулите под нивото за презапасяване могат да се превърнат в запитване за оферта. V3 не поръчва сам – решава човек.'),
      sec('Good habits', 'Добри навици',
        'Read figures together with what was recorded. A machine with few issued parts may be healthy, or people may simply not be recording. Compare the same periods and the same machines. When something looks wrong, open the events or movements behind the number before drawing a conclusion, and agree one owner for any follow-up.',
        'Четете числата заедно с това, което е записано. Машина с малко изписани части може да е изправна, а може и просто да не се записва. Сравнявайте еднакви периоди и едни и същи машини. Когато нещо изглежда грешно, отворете събитията или движенията зад числото, преди да правите извод, и определете един отговорник за последващите действия.')
    ],
    task: [
      ['Open a machine and read the latest parts issued to it.', 'Отворете машина и прегледайте последните изписани към нея части.'],
      ['Open Downtime → Analyses and choose last month and one machine.', 'Отворете „Престой“ → „Анализи“ и изберете миналия месец и една машина.'],
      ['Name the biggest cause of stop time and any incomplete records.', 'Посочете най-голямата причина за престой и непълните записи, ако има.']
    ],
    quiz: [
      q(['A technician wants to know the price of a bearing. What is true?', 'Техник иска да знае цената на лагер. Кое е вярно?'],
        [['Prices are printed on the drawing', 'Цените са изписани на чертежа'],
         ['Technician accounts do not show prices', 'Техническите профили не показват цени'],
         ['Prices appear after scanning twice', 'Цените се виждат след второ сканиране']], 1,
        ['Money stays with the roles that need it.', 'Парите остават при ролите, на които са нужни.']),
      q(['An item falls below its reorder level. What happens?', 'Артикул пада под нивото за презапасяване. Какво се случва?'],
        [['It is suggested for reorder; a person can raise a quotation request', 'Предлага се за презапасяване; човек може да пусне запитване'],
         ['An order is sent to the supplier automatically', 'Поръчката се изпраща автоматично към доставчика'],
         ['The item is removed from the catalogue', 'Артикулът се премахва от каталога']], 0,
        ['Suggestions support the decision; they do not buy anything.', 'Предложенията подпомагат решението, но не купуват нищо.'])
    ]
  };

  /* ================= PartPulse Orders ================= */

  lessons['o-create'] = {
    mins: 5,
    title: ['Create a request', 'Създаване на заявка'],
    lead: ['From a photo, the picture catalogue or a code.', 'Със снимка, от каталога със снимки или по код.'],
    sections: [
      sec('Pick the part', 'Изберете частта',
        'If you know what it looks like, open Catalogue and use Choose by picture, then check size, material and code. If you know the code, type it in the search. If neither helps, start a new request and photograph the part and its marking.',
        'Ако знаете как изглежда, отворете „Каталог“ и „Избери по снимка“, после проверете размера, материала и кода. Ако знаете кода, напишете го в търсачката. Ако нищо не помага, започнете нова заявка и снимайте частта и маркировката ѝ.',
        flow('Three ways in, one request number', 'Три начина, един номер на заявка', [
          ['Photo, picture catalogue or code', 'Снимка, каталог със снимки или код'], ['Quantity, machine, date', 'Количество, машина, дата'], ['Review and send', 'Преглед и изпращане'], ['Request number', 'Номер на заявка']])),
      sec('Add the details', 'Добавете данните',
        'Enter the quantity and unit, the machine or cost centre, and the date you need it by. You can attach up to 5 files of 10 MB each. Say what you know, such as dimensions; do not guess the closest size.',
        'Въведете количество и мерна единица, машината или разходния център и датата, до която ви трябва. Може да прикачите до 5 файла по 10 MB. Напишете каквото знаете, например размери, и не избирайте „най-близкото“ наслуки.'),
      sec('Stopped machine', 'Спряла машина',
        'Tick Machine is down only when the machine cannot work without this part. If everything is urgent, purchasing cannot see what is truly urgent.',
        'Отбележете „Машината е спряла“ само ако без тази част машината не може да работи. Ако всичко е спешно, снабдяването не вижда кое наистина е спешно.'),
      sec('Send and check', 'Изпратете и проверете',
        'Send and note the request number. If the connection drops, look in My requests first. An unfinished list stays on the same device, but sending needs a connection.',
        'Изпратете и запомнете номера на заявката. Ако връзката прекъсне, първо проверете „Моите заявки“. Недовършеният списък остава на същото устройство, но за изпращане е нужна връзка.'),
      sec('Good habits', 'Добри навици',
        'Write one request for one need and give each different part its own line. Include the dimensions, the text from the nameplate or the old part number when you have them. Before sending, the app can flag a similar open request: read it, and if it covers your need, follow that one instead of creating a duplicate.',
        'Пускайте една заявка за една нужда и давайте на всяка различна част отделен ред. Добавете размерите, надписа от табелката или стария номер, когато ги имате. Преди изпращане приложението може да ви предупреди за сходна отворена заявка: прочетете я и ако покрива нуждата ви, следете нея, вместо да правите дубликат.')
    ],
    task: [
      ['Start a new request and add a photo of a part.', 'Започнете нова заявка и добавете снимка на част.'],
      ['Fill in quantity, machine and needed-by date.', 'Попълнете количество, машина и краен срок.'],
      ['Review it. Send only if the part is really needed, or if you are on a test system.', 'Прегледайте я. Изпратете само ако частта наистина трябва или работите в тестова система.']
    ],
    quiz: [
      q(['You know what the part looks like but not its name. What do you do?', 'Знаете как изглежда частта, но не и как се казва. Какво правите?'],
        [['Wait until you learn the name', 'Чакам, докато науча името'],
         ['Use the picture catalogue, or send a photo', 'Ползвам каталога със снимки или изпращам снимка'],
         ['Choose any similar item', 'Избирам някой подобен артикул']], 1,
        ['A photo is better than a guess.', 'Снимката е по-добра от предположението.']),
      q(['When should you mark Machine is down?', 'Кога отбелязвате „Машината е спряла“?'],
        [['Only when the machine cannot work without this part', 'Само когато машината не може да работи без тази част'],
         ['Every time, so it arrives faster', 'Винаги, за да дойде по-бързо'],
         ['Only for expensive parts', 'Само за скъпи части']], 0,
        ['The mark sets priority, so it must be true.', 'Отметката дава приоритет, затова трябва да е вярна.'])
    ]
  };

  lessons['o-follow'] = {
    mins: 4,
    title: ['Follow a request', 'Проследяване на заявка'],
    lead: ['See the stage, ask on the request and report an arrival.', 'Вижте етапа, питайте в заявката и съобщете за пристигане.'],
    sections: [
      sec('My requests and the department', 'Моите заявки и отделът',
        'My requests shows the stage, what changed and the expected delivery date when there is one. Switch to Whole department to check whether a colleague already asked for the part. Your needed-by date is not a supplier promise.',
        '„Моите заявки“ показва етапа, промените и очакваната дата за доставка, когато има такава. Изберете „Целият отдел“, за да проверите дали колега вече е поискал частта. Вашият краен срок не е обещание на доставчика.',
        flow('Status names you will see (not every request passes through all)', 'Статуси, които ще виждате (не всяка заявка минава през всички)', [
          ['New', 'Нова'], ['Quote Requested', 'Поискана оферта'], ['Quote Received', 'Получена оферта'], ['Quote Under Approval', 'Оферта за одобрение'], ['Approved', 'Одобрена'], ['Ordered', 'Поръчана'], ['In Transit', 'В транзит'], ['Delivered', 'Доставена']])),
      sec('Ask a question', 'Задайте въпрос',
        'Press Ask on the request itself. You can add a photo. The answer stays in the same place, so nobody has to search messages or phone around.',
        'Натиснете „Попитай“ в самата заявка. Може да добавите снимка. Отговорът остава на същото място и не се налага да търсите съобщения или да звъните.'),
      sec('It arrived', 'Пристигна',
        'If the part is already with you, press It arrived and add a photo if useful. This tells purchasing, who confirm the handover.',
        'Ако частта вече е при вас, натиснете „Пристигна“ и при нужда добавете снимка. Така уведомявате снабдяването, а то потвърждава предаването.'),
      sec('Order again', 'Поръчай пак',
        'Use an earlier request to start a new one. Check the quantity, cost centre and date before sending.',
        'Използвайте предишна заявка за нова. Преди изпращане проверете количеството, разходния център и срока.'),
      sec('Good habits', 'Добри навици',
        'Check the request before you call: the stage and the last message usually answer the question. When purchasing asks you something, reply on the request, because a waiting question can hold the order. If the need changes or disappears, say so early, so nobody buys a part you no longer want. If the machine has since stopped, tell purchasing straight away.',
        'Проверете заявката, преди да звъните: етапът и последното съобщение обикновено дават отговора. Когато снабдяването ви пита нещо, отговорете в заявката, защото чакащ въпрос може да задържи поръчката. Ако нуждата се промени или отпадне, кажете навреме, за да не се купи ненужна част. Ако междувременно машината е спряла, съобщете веднага на снабдяването.')
    ],
    task: [
      ['Open My requests and read the stage of one request.', 'Отворете „Моите заявки“ и вижте етапа на една заявка.'],
      ['Switch to Whole department and back.', 'Превключете на „Целият отдел“ и обратно.'],
      ['Open Order again, look at the copied fields and close without sending.', 'Отворете „Поръчай пак“, прегледайте копираните полета и затворете без изпращане.']
    ],
    quiz: [
      q(['How can you check whether a colleague already ordered the part?', 'Как проверявате дали колега вече е поръчал частта?'],
        [['Create a second request and wait', 'Пускам втора заявка и чакам'],
         ['Ask purchasing for supplier invoices', 'Искам фактурите от снабдяването'],
         ['Look in My requests → Whole department', 'Гледам в „Моите заявки“ → „Целият отдел“']], 2,
        ['The department view helps avoid duplicate requests.', 'Изгледът на отдела помага да няма двойни заявки.']),
      q(['What does It arrived do?', 'Какво прави бутонът „Пристигна“?'],
        [['Informs purchasing, who confirm the handover', 'Уведомява снабдяването, което потвърждава предаването'],
         ['Pays the supplier', 'Плаща на доставчика'],
         ['Deletes the request', 'Изтрива заявката']], 0,
        ['Your report and the confirmed handover are separate steps.', 'Вашият сигнал и потвърденото предаване са отделни стъпки.'])
    ]
  };

  lessons['o-supplier'] = {
    mins: 6,
    title: ['Choose a supplier', 'Избор на доставчик'],
    lead: ['Up to three suggestions with reasons. The buyer decides.', 'До три предложения с причини. Купувачът решава.'],
    sections: [
      sec('Start with today’s work', 'Започнете от „Днес“',
        'The Today screen gathers questions, delivery problems and work that needs follow-up. Claim a request before you work on it.',
        'Екранът „Днес“ събира въпросите, проблемите с доставки и работата, която чака действие. Поемете заявката, преди да работите по нея.'),
      sec('Suggestions from your history', 'Предложения от вашата история',
        'In the request details and in By Supplier you see up to three suppliers, ranked from your own order history. A missing suggestion does not stop you choosing a supplier yourself. Suggestions draw on recorded work such as confirmed purchases, saved codes, delivery timing and reported problems.',
        'В детайлите на заявката и в „По доставчик“ виждате до три фирми, подредени според вашата история на поръчките. Липсата на предложение не пречи да изберете доставчик сами. Предложенията стъпват върху записаната работа: потвърдени покупки, запазени кодове, срокове и сигнали за проблеми.',
        shot('orders-advice.png', 1400, 1001, 'By Supplier: two suggestions with past price, delivery times and open problems.', '„По доставчик“: две предложения с предишна цена, срокове и нерешени проблеми.', { bgUi: true })),
      sec('Read the reasons', 'Прочетете причините',
        'Check what matched, how long earlier deliveries took, and any open problem or delay. Compare the whole code and specification; similar wording is not the same part.',
        'Вижте какво съвпада, колко време са отнели предишните доставки и има ли нерешен проблем или забавяне. Сверете целия код и спецификацията: сходното описание не значи същата част.'),
      sec('Past prices are history', 'Старите цени са история',
        'A shown price has its own date, unit, currency and request number. It is not a current offer or a stock check. Confirm price, stock and date with the supplier. Do not compare amounts in different currencies or units without converting them yourself.',
        'Показаната цена е със собствена дата, мерна единица, валута и номер на заявка. Тя не е актуална оферта или проверка на наличност. Потвърдете цената, наличността и срока с фирмата. Не сравнявайте суми в различна валута или мерна единица, без сами да ги приравните.'),
      sec('You decide', 'Вие решавате',
        'Mark a suggestion Useful or Not suitable to help similar requests; you can undo it. Choosing a supplier does not send an order.',
        'Отбележете „Полезно“ или „Неподходящ“, за да помогнете при сходни заявки; оценката може да се отмени. Изборът на доставчик не изпраща поръчка.')
    ],
    task: [
      ['Open By Supplier and expand the comparison for one item.', 'Отворете „По доставчик“ и разгънете сравнението за един артикул.'],
      ['Write down one reason and one warning for the first suggestion.', 'Запишете една причина и едно предупреждение за първото предложение.'],
      ['Check the date of the past price.', 'Проверете датата на предишната цена.']
    ],
    quiz: [
      q(['A suggestion shows a past price from last month. How do you use it?', 'Предложение показва цена от миналия месец. Как я ползвате?'],
        [['As the price of today’s order', 'Като цена на днешната поръчка'],
         ['As history; confirm the current price with the supplier', 'Като история; потвърждавам актуалната цена с доставчика'],
         ['As proof the item is in stock', 'Като доказателство, че артикулът е наличен']], 1,
        ['Past prices are not live prices.', 'Предишните цени не са актуални цени.']),
      q(['Who chooses the supplier?', 'Кой избира доставчика?'],
        [['The buyer', 'Купувачът'],
         ['The app, automatically', 'Приложението, автоматично'],
         ['The supplier with the first rank, without review', 'Първият в класацията, без проверка']], 0,
        ['Ranking is advice; the decision is yours.', 'Подреждането е съвет; решението е ваше.'])
    ]
  };

  lessons['o-rfq'] = {
    mins: 6,
    title: ['RFQ and approval', 'Запитване и одобрение'],
    lead: ['Ask several suppliers, compare, get approval on screen or on paper.', 'Питайте няколко фирми, сравнете и вземете одобрение на екран или на хартия.'],
    sections: [
      sec('Group requests', 'Групирайте заявки',
        'Combine items from several requests, also from different buildings, into one request for quotation (RFQ).',
        'Обединете артикули от няколко заявки, и от различни сгради, в едно запитване за оферта.',
        flow('From request to approved offer', 'От заявка до одобрена оферта', [
          ['Group requests', 'Групиране'], ['Send to suppliers', 'Изпращане към доставчици'], ['Compare offers', 'Сравнение на оферти'], ['Approve: screen or paper', 'Одобрение: екран или хартия'], ['Purchase order', 'Поръчка за покупка']])),
      sec('Send to several suppliers', 'Изпратете на няколко фирми',
        'Choose the suppliers and only the attachments they should see. The RFQ PDF is available in Bulgarian or English. A supplier needs a saved e-mail address to receive it from the app.',
        'Изберете фирмите и само файловете, които трябва да виждат. PDF на запитването има на български и английски. За изпращане от приложението доставчикът трябва да има записан имейл.'),
      sec('Compare offers', 'Сравнете офертите',
        'Record each supplier’s offer on the RFQ and compare price, currency, delivery and terms side by side. An Excel export is available.',
        'Запишете офертата на всяка фирма към запитването и сравнете цена, валута, срок и условия една до друга. Има износ към Excel.'),
      sec('Approval', 'Одобрение',
        'On screen, the assigned approver reviews the supplier’s quote and can change quantities or refuse lines. A quote signed on paper can be recorded with the corrected quantities. On-screen approval is an internal electronic approval with an audit trail, not a qualified electronic signature.',
        'На екрана определеният одобряващ преглежда офертата на доставчика и може да променя количества или да отказва редове. Подписана на хартия оферта се записва с коригираните количества. Одобрението на екран е вътрешно електронно одобрение с одитна следа, а не квалифициран електронен подпис (КЕП).'),
      sec('Good habits', 'Добри навици',
        'Before sending, check each line: description, part number, quantity, unit and needed-by date. Attach drawings or photos that help the supplier, but not internal notes. When offers arrive, attach the supplier file itself, so the approver reviews the same document the supplier sent. Compare like with like: a lower price with a later date or a different specification is not automatically better.',
        'Преди изпращане проверете всеки ред: описание, номер, количество, мярка и краен срок. Прикачете чертежи или снимки, които помагат на доставчика, но не и вътрешни бележки. Когато офертите пристигнат, прикачете самия файл на фирмата, за да преглежда одобряващият същия документ. Сравнявайте еднакви неща: по-ниска цена с по-късен срок или друга спецификация не е непременно по-добра.')
    ],
    task: [
      ['Open Quotes and choose one quotation request.', 'Отворете „Оферти“ и изберете едно запитване.'],
      ['Find its items, supplier offers and sending history.', 'Намерете артикулите, офертите на фирмите и историята на изпращане.'],
      ['Do not send anything from live data while practising.', 'Не изпращайте нищо от реални данни, докато се упражнявате.']
    ],
    quiz: [
      q(['Three requests need items from the same kind of supplier. What helps?', 'Три заявки са за артикули от един тип доставчик. Какво помага?'],
        [['Delete two requests', 'Изтривам две от заявките'],
         ['Group them into one RFQ and send it to several suppliers', 'Групирам ги в едно запитване и го изпращам на няколко фирми'],
         ['Order without offers', 'Поръчвам без оферти']], 1,
        ['One RFQ keeps the items and offers together.', 'Едно запитване държи артикулите и офертите заедно.']),
      q(['Which statement about on-screen approval is correct?', 'Кое за одобрението на екран е вярно?'],
        [['It is a qualified electronic signature', 'Това е квалифициран електронен подпис (КЕП)'],
         ['It leaves no history', 'Не оставя история'],
         ['It is an internal approval with an audit trail', 'Това е вътрешно одобрение с одитна следа']], 2,
        ['Do not present it as a qualified or certified signature.', 'Не го представяйте като квалифициран или удостоверен подпис.'])
    ]
  };

  lessons['o-delivery'] = {
    mins: 7,
    title: ['Purchase order and delivery', 'Поръчка за покупка и доставка'],
    lead: ['Bilingual PO, split quantities, partial receipt and handover.', 'Двуезична поръчка, разделени количества, частично приемане и предаване.'],
    sections: [
      sec('Purchase order', 'Поръчка за покупка',
        'Create the purchase order from the approved offer. It is produced as a PDF in Bulgarian and English. Check it before you send it; it can be revised if needed. Sending it to the supplier is a separate, deliberate step.',
        'Създайте поръчката за покупка от одобрената оферта. Тя се изготвя като PDF на български и английски. Проверете я преди изпращане; при нужда се прави ревизия. Изпращането към доставчика е отделна, съзнателна стъпка.'),
      sec('Split between suppliers', 'Разделяне между доставчици',
        'When one firm cannot supply everything, use Plan by supplier: up to 20 suppliers, each with its own quantity, price, currency, date and status. The total must equal the requested quantity. Saving the plan does not send anything to suppliers.',
        'Когато една фирма не може да достави всичко, ползвайте „Разпредели по доставчици“: до 20 фирми, всяка със свое количество, цена, валута, дата и статус. Общото трябва да е равно на заявеното. Записът на плана не изпраща нищо към доставчиците.',
        shot('orders-split.png', 918, 872, 'Split plan for 6 bearings: 4 from one supplier, 2 from another.', 'План за 6 лагера: 4 от една фирма и 2 от друга.', { bgUi: true, narrow: true })),
      sec('Received is not handed over', 'Получено не значи предадено',
        'Press Receive for what actually arrived. Press Hand over for what you give the technician. Partial amounts are normal. Count the pieces before you record them, and add a note or photo when something is unclear.',
        'С „Приеми“ отбелязвате това, което наистина е пристигнало, а с „Предай“ – това, което давате на техника. Частичните количества са нормални. Пребройте бройките, преди да ги запишете, и добавете бележка или снимка, когато нещо не е ясно.'),
      sec('Worked example', 'Пример',
        'Six bearings: supplier A will send 4 and supplier B 2. A delivers 3 and you give 2 to the technician.',
        'Шест лагера: фирма А ще изпрати 4, а фирма Б – 2. А доставя 3 и вие давате 2 на техника.',
        { type: 'table', cap: ['One request, two deliveries', 'Една заявка, две доставки'],
          head: [['Delivery', 'Доставка'], ['Planned', 'Заявени'], ['Received', 'Получени'], ['Handed over', 'Предадени'], ['Still due', 'Чакаме'], ['Ready', 'За предаване']],
          rows: [[['Supplier A', 'Фирма А'], 4, 3, 2, 1, 1], [['Supplier B', 'Фирма Б'], 2, 0, 0, 2, 0], [['Total', 'Общо'], 6, 3, 2, 3, 1]] }),
      sec('Who to call', 'На кого да звъннете',
        'In By Supplier, filter by status to see what is still waiting from a supplier or ready to hand over.',
        'В „По доставчик“ филтрирайте по статус, за да видите какво чакате от доставчика и какво е за предаване.',
        shot('orders-balances.png', 1400, 1001, 'By Supplier: what each supplier still owes on the same request.', '„По доставчик“: какво дължи всяка фирма по една и съща заявка.', { bgUi: true }))
    ],
    task: [
      ['On a test request for 6 pieces, open Plan by supplier.', 'В тестова заявка за 6 броя отворете „Разпредели по доставчици“.'],
      ['Enter 4 for one supplier and 2 for another and check the total.', 'Въведете 4 за една фирма и 2 за друга и проверете общия брой.'],
      ['On the test system, save, receive 3 from the first and hand over 2.', 'В тестовата система запазете, приемете 3 от първата и предайте 2.']
    ],
    quiz: [
      q(['6 requested, 3 received, 2 handed over. How many are ready for handover?', 'Заявени 6, получени 3, предадени 2. Колко са за предаване?'],
        [['1', '1'], ['3', '3'], ['4', '4']], 0,
        ['Ready = received minus handed over.', 'За предаване = получени минус предадени.']),
      q(['What does saving a split plan do?', 'Какво прави записът на план за разделяне?'],
        [['Sends purchase orders to both suppliers', 'Изпраща поръчки към двете фирми'],
         ['Records an internal plan; orders are a separate step', 'Записва вътрешен план; поръчките са отделна стъпка'],
         ['Marks all pieces as received', 'Отбелязва всички бройки като получени']], 1,
        ['A plan is a record, not a purchase order or an RFQ.', 'Планът е запис, а не поръчка или запитване.'])
    ]
  };

  lessons['o-problems'] = {
    mins: 7,
    title: ['Problems and external repairs', 'Проблеми и външни ремонти'],
    lead: ['Report a bad delivery, or track a part sent to a workshop.', 'Сигнализирайте за проблемна доставка или следете част, изпратена за ремонт.'],
    sections: [
      sec('Report a problem', 'Сигнал за проблем',
        'Open the original request, even if it is finished, and choose Report a problem. Pick wrong item, damage, short shipment or other, give the quantity and add a photo or PDF up to 15 MB.',
        'Отворете първоначалната заявка, дори да е приключена, и изберете „Сигнал за проблем“. Посочете грешен артикул, повреда, липса или друго, въведете количеството и добавете снимка или PDF до 15 MB.',
        shot('orders-problem.png', 918, 691, 'A damaged bearing reported after handover, with the follow-up.', 'Повреден лагер, сигнализиран след предаването, с проследяване.', { bgUi: true, narrow: true })),
      sec('Follow up and resolve', 'Проследяване и решаване',
        'Purchasing adds comments, records the real outcome and can reopen the report. Resolving it does not refund money, correct stock or change received quantities. A later delivery is received separately.',
        'Снабдяването добавя коментари, записва действителното решение и може да отвори сигнала отново. Решаването не връща пари, не коригира склада и не променя получените количества. Последваща доставка се приема отделно.'),
      sec('External repair', 'Външен ремонт',
        'For an existing part sent out, such as a shaft or a welding torch, choose Repairs → New repair. Say which machine, what must be done and by when, and add photos.',
        'За съществуваща част, която изпращате навън, например вал или заваръчна горелка, изберете „Ремонти“ → „Нов ремонт“. Посочете машината, какво трябва да се направи и до кога и добавете снимки.',
        shot('orders-repair.png', 1231, 949, 'A shaft at an outside workshop: conversation, movement, costs and history.', 'Вал в сервиз: разговор, движение, разходи и история.', { bgUi: true })),
      sec('Talk, track, confirm', 'Разговор, движение, потвърждение',
        'Use the conversation for questions. Movement shows where the part is and when it is expected back. Put offers and invoices under Documents, not in the conversation the technician reads. On return, the technician confirms receipt, or reopens the repair if the fault returns.',
        'Въпросите се задават в „Разговор“. „Движение на частта“ показва къде е и кога се очаква. Оферти и фактури се качват в „Документи“, а не в разговора, който техникът чете. При връщане техникът потвърждава получаването или отваря ремонта отново.',
        shot('orders-repair-phone.png', 390, 844, 'The technician answers a question from the phone.', 'Техникът отговаря на въпрос от телефона.', { bgUi: true, phone: true })),
      sec('Good habits', 'Добри навици',
        'Report as soon as you notice, while the packaging, label and delivery note are still at hand. Describe what you expected and what you got, and keep the part aside until purchasing says what to do. For a repair, photograph the whole part before it leaves, so its condition is on record.',
        'Подайте сигнал веднага щом забележите, докато опаковката, етикетът и доставната бележка са под ръка. Опишете какво сте очаквали и какво сте получили и оставете частта настрана, докато снабдяването каже какво да правите. При ремонт снимайте цялата част, преди да замине, за да има запис за състоянието ѝ.')
    ],
    task: [
      ['Open a finished test request and start Report a problem.', 'Отворете приключена тестова заявка и започнете „Сигнал за проблем“.'],
      ['Choose a type and quantity, then close without submitting.', 'Изберете вид и количество, после затворете без подаване.'],
      ['Open Repairs and find where questions waiting for your reply are listed.', 'Отворете „Ремонти“ и намерете къде са въпросите, които чакат вашия отговор.']
    ],
    quiz: [
      q(['You notice a crack while fitting a bearing you already received. What do you do?', 'При монтажа забелязвате пукнатина на вече получен лагер. Какво правите?'],
        [['Report a problem on the original request, with a photo', 'Подавам сигнал по първоначалната заявка, със снимка'],
         ['Nothing, the request is closed', 'Нищо, заявката е приключена'],
         ['Edit the invoice', 'Редактирам фактурата']], 0,
        ['Problems stay with the order, even after handover.', 'Проблемите остават към поръчката и след предаване.']),
      q(['Where does a repair invoice belong?', 'Къде се качва фактура за ремонт?'],
        [['In the conversation with the technician', 'В разговора с техника'],
         ['Nowhere; repairs have no documents', 'Никъде, ремонтите нямат документи'],
         ['In the repair’s Documents section', 'В раздел „Документи“ на ремонта']], 2,
        ['Commercial documents are kept from requesters; the conversation is not.', 'Търговските документи са скрити от заявителите, а разговорът – не.'])
    ]
  };

  lessons['o-docs'] = {
    mins: 5,
    title: ['Documents and accounting', 'Документи и счетоводство'],
    lead: ['Attach scans to the right orders. A person confirms.', 'Свържете сканираните документи с правилните поръчки. Човек потвърждава.'],
    sections: [
      sec('Documents stay with the order', 'Документите остават към поръчката',
        'Offers, purchase orders, invoices and delivery notes are kept with their orders, and a list shows what is still missing.',
        'Офертите, поръчките, фактурите и доставните бележки стоят при своите поръчки, а списък показва какво още липсва.',
        flow('From scan to order', 'От сканиране до поръчка', [
          ['Add a scan', 'Добавяне на сканиране'], ['Orders are suggested', 'Предложени поръчки'], ['A person checks', 'Човек проверява'], ['Assign', 'Свързване']])),
      sec('Scan inbox', 'Входящи сканирания',
        'Add a scanned invoice or delivery note to the scan inbox. The app suggests the document type, the supplier and likely orders, with the reason for each match.',
        'Добавете сканирана фактура или доставна бележка във „Входящи сканирания“. Приложението предлага вид на документа, доставчик и вероятни поръчки, с причина за всяко съвпадение.'),
      sec('A person confirms', 'Човек потвърждава',
        'Compare the suggestion with the document: order number, supplier, items and amounts. Select the right orders and press Assign. If nothing matches, enter the order number yourself. Nothing is filed without your confirmation.',
        'Сравнете предложението с документа: номер на поръчка, доставчик, артикули и суми. Изберете правилните поръчки и натиснете „Свържи“. Ако нищо не съвпада, въведете номера сами. Нищо не се подрежда без вашето потвърждение.'),
      sec('Accounting', 'Счетоводство',
        'Accounting sees invoices, due and unpaid items and can export them. There is no automatic posting to ERP, SAP or accounting software.',
        'Счетоводството вижда фактурите, падежите и неплатените позиции и може да ги изнесе. Няма автоматично осчетоводяване в ERP, SAP или счетоводна програма.'),
      sec('Good habits', 'Добри навици',
        'Scan whole pages, straight and readable, so the order numbers and amounts can be checked. Keep one document per scan where you can. Look at the missing-paperwork list regularly and close gaps while the delivery is still fresh. If a file was linked to the wrong order, ask a colleague with the right access to correct it rather than adding a second copy.',
        'Сканирайте цели страници, изправени и четливи, за да могат да се проверят номерата и сумите. По възможност по един документ на сканиране. Преглеждайте редовно списъка с липсващи документи и ги допълвайте, докато доставката е прясна. Ако файл е свързан с грешна поръчка, помолете колега с права да го коригира, вместо да качвате второ копие.')
    ],
    task: [
      ['Open the scan inbox with a test document.', 'Отворете „Входящи сканирания“ с тестов документ.'],
      ['Check the suggested order and supplier against the paper.', 'Сверете предложената поръчка и доставчика с хартиения документ.'],
      ['Assign only when they match.', 'Свържете само ако съвпадат.']
    ],
    quiz: [
      q(['A scan suggests two orders. What happens next?', 'За едно сканиране са предложени две поръчки. Какво следва?'],
        [['Both are linked automatically', 'И двете се свързват автоматично'],
         ['You check the document and confirm the right orders', 'Проверявате документа и потвърждавате правилните поръчки'],
         ['The scan is deleted', 'Сканирането се изтрива']], 1,
        ['Suggestions help you find orders; you decide.', 'Предложенията помагат да намерите поръчките; вие решавате.']),
      q(['Is an assigned invoice posted to your ERP automatically?', 'Свързаната фактура осчетоводява ли се автоматично в ERP?'],
        [['No, there is no ready-made ERP or SAP posting', 'Не, няма готова връзка за осчетоводяване в ERP или SAP'],
         ['Yes, always', 'Да, винаги'],
         ['Yes, after one day', 'Да, след един ден']], 0,
        ['Transfer to accounting software is a separate step.', 'Прехвърлянето към счетоводна програма е отделна стъпка.'])
    ]
  };

  /* ================= Managers and approvers ================= */

  lessons['m-approve'] = {
    mins: 6,
    title: ['Approve an offer', 'Одобряване на оферта'],
    lead: ['Review the quote, adjust quantities and sign, return or reject.', 'Прегледайте офертата, коригирайте количества и подпишете, върнете или откажете.'],
    sections: [
      sec('What you see', 'Какво виждате',
        'Open Approvals. You see the supplier’s quote itself, with supplier, total, the orders covered and any note or decision date. Review every page before deciding.',
        'Отворете „Одобрения“. Виждате самата оферта на доставчика, фирмата, общата сума, включените поръчки и бележка или срок за решение, ако има. Прегледайте всички страници, преди да решите.',
        flow('The approver’s steps', 'Стъпки на одобряващия', [
          ['Open', 'Отваряне'], ['Review all pages', 'Преглед на всички страници'], ['Adjust quantities', 'Корекция на количества'], ['Approve, return or reject', 'Одобрение, връщане или отказ']])),
      sec('Change or refuse a line', 'Промяна или отказ на ред',
        'Pick the order line and mark over the old printed quantity. The old number is struck through and the new one written next to it. Zero means Do not buy: that line is left out of the total and the purchase order. You can also add notes and highlights.',
        'Изберете реда от поръчката и отбележете върху старото отпечатано количество. Старото число се задрасква и до него се изписва новото. Нула означава „Не купувай“: редът не влиза в сумата и в поръчката за покупка. Може да добавяте бележки и маркировки.'),
      sec('Decide', 'Решение',
        'Approve & sign asks for a drawn or typed signature and your password again. Otherwise Send back for changes or Reject, with a reason. If every line is refused, return or reject instead of signing.',
        '„Одобри и подпиши“ изисква нарисуван или напечатан подпис и повторно въвеждане на паролата. Иначе „Върни за корекции“ или „Откажи“ с причина. Ако всички редове са отказани, върнете или откажете офертата вместо да подписвате.'),
      sec('Audit trail', 'Одитна следа',
        'The approval records who decided, when, and what changed. It is an internal electronic approval, not a qualified electronic signature.',
        'Одобрението пази кой е решил, кога и какво е променено. Това е вътрешно електронно одобрение, а не квалифициран електронен подпис (КЕП).'),
      sec('Good habits', 'Добри навици',
        'Check that the items match what was requested, that the quantity is still needed and that the delivery time suits the date. If a price or term looks unusual, send the offer back with a clear question instead of signing with a doubt. Decide promptly: the order waits until you do.',
        'Проверете дали артикулите отговарят на заявеното, дали количеството още е нужно и дали срокът на доставка устройва крайната дата. Ако цена или условие изглеждат необичайни, върнете офертата с ясен въпрос, вместо да подписвате със съмнение. Решавайте навреме: поръчката чака вашето решение.')
    ],
    task: [
      ['Open Approvals and review a test offer assigned to you.', 'Отворете „Одобрения“ и прегледайте тестова оферта, възложена на вас.'],
      ['Change one quantity and check how it is shown.', 'Променете едно количество и вижте как се показва.'],
      ['Sign only on a test system; otherwise leave without deciding.', 'Подписвайте само в тестова система; иначе излезте, без да решавате.']
    ],
    quiz: [
      q(['You accept two lines but not the third. What do you do?', 'Приемате два реда, но не и третия. Какво правите?'],
        [['Set the third line to Do not buy, then approve', 'Отбелязвам третия ред с „Не купувай“ и одобрявам'],
         ['Approve all and phone later', 'Одобрявам всичко и се обаждам по-късно'],
         ['Delete the supplier', 'Изтривам доставчика']], 0,
        ['The refused line is recorded and kept out of the purchase order.', 'Отказаният ред се записва и не влиза в поръчката за покупка.']),
      q(['What is needed to approve on screen, besides your signature?', 'Какво освен подписа е нужно за одобрение на екран?'],
        [['A colleague’s card', 'Картата на колега'],
         ['A qualified certificate on a smart card', 'Квалифициран електронен подпис на смарт карта'],
         ['Your password again', 'Паролата ви още веднъж']], 2,
        ['Re-entering the password ties the decision to you.', 'Повторната парола свързва решението с вас.'])
    ]
  };

  lessons['m-paper'] = {
    mins: 4,
    title: ['Paper signatures', 'Подпис на хартия'],
    lead: ['Record a quote signed by hand, with corrected quantities.', 'Записване на оферта, подписана на ръка, с коригирани количества.'],
    sections: [
      sec('When to use it', 'Кога се ползва',
        'Some approvers sign a printed quote. The app can record that decision so the order moves on without pretending it was signed on screen.',
        'Някои одобряващи подписват разпечатана оферта. Приложението записва това решение, за да продължи поръчката, без да се представя като подпис на екрана.',
        flow('Paper approval', 'Одобрение на хартия', [
          ['Sign and mark changes', 'Подпис и корекции'], ['Select the orders', 'Избор на поръчките'], ['Correct quantities', 'Корекция на количества'], ['Attach the signed sheet', 'Прикачване на листа'], ['Record as approved', 'Записване като одобрени']])),
      sec('Mark the paper clearly', 'Пишете ясно',
        'If you change a quantity, write the new number legibly next to the old one, sign, and date as your company requires. Hand the sheet to purchasing.',
        'Ако променяте количество, напишете четливо новото число до старото, подпишете и поставете дата според правилата на фирмата. Предайте листа на снабдяването.'),
      sec('Purchasing records it', 'Снабдяването го записва',
        'Purchasing or an administrator opens Deliveries → Signed quotes, selects the signed orders, corrects the quantities you changed, attaches the signed sheet and presses Record as approved. A quantity split between suppliers must be checked by supplier first.',
        'Снабдяването или администратор отваря „Доставки“ → „Подписани оферти“, избира подписаните поръчки, нанася променените от вас количества, прикача подписания лист и натиска „Запиши като одобрени“. Количество, разделено между фирми, първо се проверява по доставчици.'),
      sec('What the history shows', 'Какво остава в историята',
        'The request history shows a manual paper approval. There is no digital signature. Keep the original sheet as your company rules require.',
        'Историята на заявката показва ръчно одобрение на хартия. Няма цифров подпис. Пазете оригинала според правилата на фирмата.'),
      sec('Good habits', 'Добри навици',
        'Use one path for each offer: either sign on screen or sign on paper, not both. Compare the recorded quantities with the sheet right after entry, line by line. A line the approver crossed out should not be ordered; agree with purchasing how it is recorded before anything is sent to the supplier. Keep the signed sheet readable, because it is the evidence of the decision.',
        'За всяка оферта ползвайте един път: подпис на екран или на хартия, не и двата. Веднага след въвеждане сравнете записаните количества с листа, ред по ред. Зачертан от одобряващия ред не бива да се поръчва – уточнете със снабдяването как се отразява, преди нещо да замине към доставчика. Пазете подписания лист четлив, защото той доказва решението.')
    ],
    task: [
      ['On a printed test quote, change one quantity and sign.', 'Върху разпечатана тестова оферта променете едно количество и подпишете.'],
      ['With purchasing, find the order under Deliveries → Signed quotes.', 'Със снабдяването намерете поръчката в „Доставки“ → „Подписани оферти“.'],
      ['Check that the recorded quantity matches the paper.', 'Проверете дали записаното количество съвпада с листа.']
    ],
    quiz: [
      q(['The approver changed 10 pieces to 8 on paper. What should the record show?', 'Одобряващият е променил 10 броя на 8 върху листа. Какво трябва да се запише?'],
        [['10, because that was quoted', '10, защото толкова е офертирано'],
         ['8, entered when the paper approval is recorded', '8, въведено при записване на одобрението от хартия'],
         ['Nothing until the parts arrive', 'Нищо, докато частите не пристигнат']], 1,
        ['The record must match what was signed.', 'Записът трябва да отговаря на подписаното.']),
      q(['Does a recorded paper approval carry a digital signature?', 'Записаното одобрение на хартия има ли цифров подпис?'],
        [['No, it is recorded as a paper approval', 'Не, записва се като одобрение на хартия'],
         ['Yes, the app signs for the manager', 'Да, приложението подписва вместо мениджъра'],
         ['Yes, a qualified one', 'Да, квалифициран']], 0,
        ['The app never signs on someone’s behalf.', 'Приложението не подписва от чуждо име.'])
    ]
  };

  lessons['m-exceptions'] = {
    mins: 5,
    title: ['Exceptions', 'Изключения'],
    lead: ['Delivery problems and repairs: what you can see and what you can change.', 'Проблеми с доставки и ремонти: какво виждате и какво може да променяте.'],
    sections: [
      sec('View, not edit', 'Преглед без редакция',
        'Managers can open the delivery-split, problem and repair records, but not change them. Updates come from the responsible buyer or an administrator.',
        'Мениджърите виждат записите за разделени доставки, проблеми и ремонти, но не ги променят. Промените прави отговорният снабдител или администратор.'),
      sec('Delivery problems', 'Проблеми с доставки',
        'Check what was reported as wrong, damaged or missing, what has been agreed with the supplier and whether it was reopened. A resolved report records an outcome; it does not by itself refund money or correct stock.',
        'Вижте какво е сигнализирано като грешно, повредено или липсващо, какво е уговорено с доставчика и отварян ли е сигналът отново. Решеният сигнал записва резултата, но сам по себе си не връща пари и не коригира склада.'),
      sec('External repairs', 'Външни ремонти',
        'A repair shows where the part is, the expected return, the estimate and final charge, documents and history. Look for late returns and repairs that were reopened.',
        'Ремонтът показва къде е частта, очакваното връщане, офертата и крайната цена, документите и историята. Следете закъснели връщания и повторно отворени ремонти.',
        shot('orders-repair.png', 1231, 949, 'Repair record with status, expected return and restricted cost details.', 'Запис за ремонт със статус, очаквано връщане и ограничени данни за разходи.', { bgUi: true })),
      sec('Act on it', 'Действайте',
        'Ask the responsible buyer about a missing date or an old open report. Give priority to anything that keeps a machine stopped.',
        'Попитайте отговорния снабдител за липсваща дата или стар отворен сигнал. Дайте приоритет на всичко, което държи машина спряла.'),
      sec('Good habits', 'Добри навици',
        'Set a regular moment to look through open problems and repairs. Ask three things: who owns it, what is the next step, and by when. If a stop is waiting for a part or a repair, agree whether a temporary measure or another supplier is needed. Leave the record to its owner, so the history stays accurate.',
        'Определете редовен момент за преглед на отворените сигнали и ремонти. Задайте три въпроса: кой отговаря, каква е следващата стъпка и до кога. Ако спиране чака част или ремонт, уговорете дали е нужна временна мярка или друг доставчик. Оставете записа на отговорника му, за да остане историята вярна.')
    ],
    task: [
      ['Open a test repair and read the expected return date.', 'Отворете тестов ремонт и вижте очакваната дата на връщане.'],
      ['Find who is responsible and the latest history entry.', 'Намерете отговорника и последния запис в историята.'],
      ['Decide what question you would ask.', 'Преценете какъв въпрос бихте задали.']
    ],
    quiz: [
      q(['A manager sees that a repair date is out of date. What is right?', 'Мениджър вижда, че датата на ремонт е остаряла. Кое е правилно?'],
        [['Change it in the record', 'Променя я в записа'],
         ['Ask the responsible buyer or an administrator to update it', 'Моли отговорния снабдител или администратор да я обнови'],
         ['Create a second repair', 'Създава втори ремонт']], 1,
        ['Managers have read access to these records.', 'Мениджърите имат достъп само за преглед до тези записи.']),
      q(['A report is resolved as “refund”. What does that tell you?', 'Сигнал е решен като „върната сума“. Какво означава това?'],
        [['The outcome was recorded; verify the payment separately', 'Записан е резултатът; плащането се проверява отделно'],
         ['The app has moved the money', 'Приложението е превело парите'],
         ['Stock has been corrected automatically', 'Складът е коригиран автоматично']], 0,
        ['Resolving a problem does not change payments or stock.', 'Решаването на сигнал не променя плащания и наличности.'])
    ]
  };

  /* ================= Administrators ================= */

  lessons['a-users'] = {
    mins: 5,
    title: ['Users and roles', 'Потребители и роли'],
    lead: ['Give each person the access their work needs, and no more.', 'Всеки получава достъпа, нужен за работата му, и не повече.'],
    sections: [
      sec('Five roles in Orders', 'Пет роли в Orders',
        'Requester asks for parts and follows them. Procurement buys. Manager oversees and approves. Accounting handles invoices. Admin manages users and settings.',
        'Заявителят поръчва части и ги следи. Снабдяването купува. Мениджърът наблюдава и одобрява. Счетоводството обработва фактурите. Администраторът управлява потребителите и настройките.',
        { type: 'table', cap: ['Orders roles', 'Роли в Orders'],
          head: [['Role', 'Роля'], ['Main work', 'Основна работа'], ['Commercial data', 'Търговски данни']],
          rows: [
            [['Requester', 'Заявител'], ['Request and follow', 'Заявки и проследяване'], ['Hidden', 'Скрити']],
            [['Procurement', 'Снабдяване'], ['Buy and deliver', 'Купуване и доставка'], ['Visible', 'Видими']],
            [['Manager', 'Мениджър'], ['Oversee, approve', 'Надзор, одобрение'], ['Visible', 'Видими']],
            [['Accounting', 'Счетоводство'], ['Invoices', 'Фактури'], ['For invoices', 'За фактурите']],
            [['Admin', 'Администратор'], ['Users and settings', 'Потребители и настройки'], ['Visible', 'Видими']]
          ] }),
      sec('Least privilege', 'Минимален достъп',
        'Start with the smallest role that lets the person do the job. Raise it only for a clear reason and review it when duties change.',
        'Започнете с най-малката роля, с която човекът може да си върши работата. Разширявайте само при ясна причина и преглеждайте при промяна на задълженията.'),
      sec('Commercial data', 'Търговски данни',
        'Requesters do not see supplier prices, repair costs or commercial documents. Department visibility does not give them a colleague’s private records.',
        'Заявителите не виждат цени на доставчици, разходи за ремонт и търговски документи. Видимостта на отдела не им дава чужди лични записи.'),
      sec('Other apps and leavers', 'Другите приложения и напускащи',
        'V3 has its own roles: technicians issue parts and do not see prices. Check access in each application. Deactivate the account when someone leaves.',
        'V3 има свои роли: техниците изписват части и не виждат цени. Проверявайте достъпа във всяко приложение. Деактивирайте профила, когато някой напусне.'),
      sec('Good habits', 'Добри навици',
        'Give every person their own account; shared accounts make the history useless. Check the department or building on each account, because it affects what people see. Ask users to choose their own strong password and never send passwords in chat. Test a new role with a test account before you give it to a whole team, and review the user list on a fixed date.',
        'Давайте на всеки човек собствен профил – общите профили обезсмислят историята. Проверявайте отдела или сградата на всеки профил, защото от тях зависи какво вижда. Нека всеки сам избира силна парола и не изпращайте пароли в чат. Изпробвайте нова роля с тестов профил, преди да я дадете на цял екип, и преглеждайте списъка на определена дата.')
    ],
    task: [
      ['Review the user list and find anyone with more access than needed.', 'Прегледайте списъка с потребители и потърсете излишен достъп.'],
      ['Sign in as a test requester.', 'Влезте с тестов профил на заявител.'],
      ['Confirm that prices and commercial documents are not visible.', 'Уверете се, че не се виждат цени и търговски документи.']
    ],
    quiz: [
      q(['A technician needs to ask for parts in Orders. Which role?', 'Техник трябва да заявява части в Orders. Коя роля?'],
        [['Admin', 'Администратор'], ['Accounting', 'Счетоводство'], ['Requester', 'Заявител']], 2,
        ['Requester is enough to request and follow.', 'Ролята „Заявител“ стига за заявяване и проследяване.']),
      q(['What should a requester not see?', 'Какво не трябва да вижда заявителят?'],
        [['Supplier prices and commercial documents', 'Цени на доставчици и търговски документи'],
         ['The status of their own request', 'Статуса на своята заявка'],
         ['Answers to their questions', 'Отговорите на своите въпроси']], 0,
        ['Commercial data is for the roles that need it.', 'Търговските данни са за ролите, на които са нужни.'])
    ]
  };

  lessons['a-data'] = {
    mins: 5,
    title: ['Master data and imports', 'Основни данни и импорт'],
    lead: ['One item code, clean suppliers and machines, checked imports.', 'Един код на артикул, подредени доставчици и машини, проверени импорти.'],
    sections: [
      sec('One item code', 'Един код на артикул',
        'Search before creating a part. A new brand or manufacturer number for the same part is linked to the existing code, not added as a new item.',
        'Търсете, преди да създадете част. Нова марка или номер на производител за същата част се свързва със съществуващия код, а не се добавя като нов артикул.',
        flow('Before adding anything', 'Преди да добавите нещо', [
          ['Search first', 'Първо търсене'], ['Link or create', 'Свързване или създаване'], ['Check code, unit, photo', 'Проверка на код, мярка, снимка'], ['Set the location', 'Задаване на място']])),
      sec('Suppliers', 'Доставчици',
        'Keep one record per firm with a correct name and e-mail; the address is needed to send quotation requests. Mark firms you no longer use as inactive.',
        'Пазете по един запис на фирма с точно име и имейл – адресът е нужен за изпращане на запитвания. Фирмите, с които вече не работите, маркирайте като неактивни.'),
      sec('Machines', 'Машини',
        'Use one consistent code and name per machine. Parts issued, costs and stops attach to it, and the Downtime workspace uses the same machines as the rest of V3.',
        'Използвайте един постоянен код и име за всяка машина. Към нея се трупат изписаните части, разходите и спиранията, а „Престой“ ползва същите машини като останалата част от V3.',),
      sec('Catalogue imports', 'Импорт на каталози',
        'Supplier catalogues and your own data can be imported. Check a sample of rows for code, unit and description. Similar specifications can be compared, but an import does not approve a substitute part. A person does.',
        'Каталози на доставчици и ваши данни могат да се импортират. Проверете извадка от редове за код, мярка и описание. Сходни спецификации могат да се сравняват, но импортът не одобрява заместител – това прави човек.'),
      sec('Good habits', 'Добри навици',
        'Agree who may create parts, suppliers and machines, and how they are named. Use one language style and the same units, so that search and reports stay consistent. Before a large import, confirm a recent backup, try a small sample first and keep the source file, so the change can be checked later.',
        'Уговорете кой може да създава части, доставчици и машини и как се именуват. Ползвайте един стил на описание и еднакви мерни единици, за да са последователни търсенето и справките. Преди голям импорт се уверете, че има скорошен архив, пробвайте първо с малка извадка и пазете изходния файл, за да може промяната да се провери.')
    ],
    task: [
      ['Pick a part that has two manufacturer numbers.', 'Изберете част с два номера на производител.'],
      ['Search by each number and confirm both lead to one code.', 'Потърсете по всеки номер и проверете, че водят до един код.'],
      ['Note any duplicate you find for review.', 'Запишете за преглед дублиранията, които откриете.']
    ],
    quiz: [
      q(['A new brand arrives for a bearing you already stock. What do you do?', 'Идва нова марка за лагер, който вече имате. Какво правите?'],
        [['Create a new item', 'Създавам нов артикул'],
         ['Link the brand and number to the existing code', 'Свързвам марката и номера със съществуващия код'],
         ['Overwrite the old brand', 'Презаписвам старата марка']], 1,
        ['One code keeps stock and history together.', 'Един код пази наличността и историята заедно.']),
      q(['An imported catalogue shows an item with similar specifications. Is it an approved substitute?', 'Импортиран каталог показва артикул със сходни характеристики. Одобрен заместител ли е?'],
        [['No. A qualified person has to check and decide', 'Не. Компетентен човек трябва да провери и реши'],
         ['Yes, if it was imported', 'Да, щом е импортиран'],
         ['Yes, if it is cheaper', 'Да, ако е по-евтин']], 0,
        ['The catalogue compares; it does not approve.', 'Каталогът сравнява, но не одобрява.'])
    ]
  };

  lessons['a-backups'] = {
    mins: 5,
    title: ['Backups and updates', 'Архивиране и обновяване'],
    lead: ['Self-hosted on your server, with standard databases.', 'Инсталирано на ваш сървър, със стандартни бази данни.'],
    sections: [
      sec('Your server', 'Вашият сървър',
        'PartPulse applications are self-hosted: they run on a server you control, and people use them in a browser. Each application works on its own. Decide who looks after the server, its disk space, its certificates and its network access.',
        'Приложенията PartPulse се инсталират на сървър, който вие управлявате, а хората работят с тях през браузър. Всяко приложение работи самостоятелно. Определете кой отговаря за сървъра, дисковото пространство, сертификатите и мрежовия достъп.',
        flow('What to protect', 'Какво пазите', [
          ['Your server', 'Вашият сървър'], ['A separate database per app', 'Отделна база за всяко приложение'], ['Uploaded files', 'Качени файлове'], ['Verified backups', 'Проверени архиви']])),
      sec('Standard databases', 'Стандартни бази данни',
        'Data is kept in standard PostgreSQL and MySQL databases, separate by design. Lists and reports can be exported to CSV for Excel.',
        'Данните са в стандартни бази PostgreSQL и MySQL, отделни по замисъл. Списъци и справки се изнасят в CSV за Excel.'),
      sec('Backups', 'Архиви',
        'Backups are set up during installation. Your team should still check that they run, include uploaded files as well as databases, and can be restored. Keep at least one copy away from the server itself.',
        'Архивирането се настройва при инсталацията. Екипът ви все пак трябва да проверява дали се изпълнява, дали обхваща и качените файлове, не само базите, и дали може да се възстанови. Пазете поне едно копие извън самия сървър.'),
      sec('Updates', 'Обновявания',
        'Updates are included in the yearly price. Agree a time with support, confirm a fresh backup first, and check the main screens afterwards. Tell users about the window, and note the version before and after.',
        'Обновяванията са включени в годишната цена. Уговорете време с поддръжката, първо се уверете, че има пресен архив, и след това проверете основните екрани. Предупредете потребителите за прекъсването и запишете версията преди и след.'),
      sec('Connections to other systems', 'Връзки с други системи',
        'There is no ready-made SAP or ERP connector. A connection is a separate project; the Downtime workspace offers an API and webhooks.',
        'Няма готов конектор към SAP или ERP. Връзката е отделен проект; „Престой“ предлага API и уебхукове.')
    ],
    task: [
      ['Find out where backups are stored and the date of the latest one.', 'Разберете къде се пазят архивите и от коя дата е последният.'],
      ['Write down who can restore them and who to contact.', 'Запишете кой може да ги възстанови и с кого да се свържете.'],
      ['Plan a restore test on a separate machine with support.', 'Планирайте с поддръжката пробно възстановяване на отделна машина.']
    ],
    quiz: [
      q(['Is there a ready-made SAP connector?', 'Има ли готов конектор към SAP?'],
        [['Yes, it is switched on in settings', 'Да, включва се от настройките'],
         ['No, a connection is a separate project', 'Не, връзката е отделен проект'],
         ['Yes, for every ERP', 'Да, за всяка ERP система']], 1,
        ['Do not promise an integration that does not exist.', 'Не обещавайте интеграция, която не съществува.']),
      q(['What should you check before an update?', 'Какво проверявате преди обновяване?'],
        [['That a recent backup exists', 'Че има скорошен архив'],
         ['That all requests are closed', 'Че всички заявки са приключени'],
         ['Nothing; updates cannot fail', 'Нищо – обновяванията не могат да се провалят']], 0,
        ['A backup is your way back if something goes wrong.', 'Архивът е пътят назад, ако нещо се обърка.'])
    ]
  };

  window.PP_CONTENT = {
    lessons: lessons,
    courses: [
      { id: 'v3', code: 'V3', title: ['PartPulse V3 essentials', 'PartPulse V3 – основи'],
        who: ['Technicians and storekeepers', 'Техници и складови работници'],
        desc: ['Find parts, issue them to machines, use the digital twin and record stops.', 'Намиране на части, изписване към машини, дигитален двойник и записване на престои.'],
        modules: [
          { title: ['Parts', 'Части'], lessons: ['v3-find', 'v3-issue'] },
          { title: ['At the machine', 'На машината'], lessons: ['v3-twin', 'v3-stop'] },
          { title: ['History and analysis', 'История и анализ'], lessons: ['v3-cost'] }
        ] },
      { id: 'orders', code: 'ORD', title: ['PartPulse Orders essentials', 'PartPulse Orders – основи'],
        who: ['Requesters and purchasing', 'Заявители и снабдяване'],
        desc: ['One request number, from the first photo to the part in hand.', 'Един номер на заявка – от първата снимка до частта в ръка.'],
        modules: [
          { title: ['Requesting', 'Заявяване'], lessons: ['o-create', 'o-follow'] },
          { title: ['Buying and delivery', 'Купуване и доставка'], lessons: ['o-supplier', 'o-rfq', 'o-delivery'] },
          { title: ['After delivery', 'След доставката'], lessons: ['o-problems', 'o-docs'] }
        ] },
      { id: 'managers', code: 'MGR', title: ['Managers and approvers', 'Мениджъри и одобряващи'],
        who: ['Managers and approvers', 'Мениджъри и одобряващи'],
        desc: ['Approve offers, handle paper signatures and follow exceptions.', 'Одобряване на оферти, подписи на хартия и проследяване на изключения.'],
        modules: [
          { title: ['Approvals', 'Одобрения'], lessons: ['m-approve', 'm-paper'] },
          { title: ['Oversight', 'Контрол'], lessons: ['m-exceptions'] }
        ] },
      { id: 'admins', code: 'ADM', title: ['Administrators', 'Администратори'],
        who: ['System administrators', 'Системни администратори'],
        desc: ['Users and roles, master data, backups and updates.', 'Потребители и роли, основни данни, архиви и обновявания.'],
        modules: [
          { title: ['Access and data', 'Достъп и данни'], lessons: ['a-users', 'a-data'] },
          { title: ['Operations', 'Експлоатация'], lessons: ['a-backups'] }
        ] }
    ],
    paths: [
      { id: 'technician', title: ['Technician', 'Техник'],
        desc: ['Find and take parts, call for help, request what is missing.', 'Намиране и вземане на части, повикване на помощ, заявяване на липсващото.'],
        lessons: ['v3-find', 'v3-issue', 'v3-twin', 'v3-stop', 'o-create', 'o-follow', 'o-problems'] },
      { id: 'purchasing', title: ['Purchasing', 'Снабдяване'],
        desc: ['From request to offer, order, delivery and documents.', 'От заявката до офертата, поръчката, доставката и документите.'],
        lessons: ['o-create', 'o-follow', 'o-supplier', 'o-rfq', 'm-paper', 'o-delivery', 'o-problems', 'o-docs'] },
      { id: 'manager', title: ['Manager / Approver', 'Мениджър / одобряващ'],
        desc: ['Decide on offers and keep an eye on exceptions and cost.', 'Решения по оферти и поглед върху изключения и разходи.'],
        lessons: ['m-approve', 'm-paper', 'm-exceptions', 'o-follow', 'v3-cost'] },
      { id: 'administrator', title: ['Administrator', 'Администратор'],
        desc: ['Set up access and data, and keep the system safe.', 'Настройка на достъп и данни и опазване на системата.'],
        lessons: ['a-users', 'a-data', 'a-backups', 'v3-find', 'o-create'] }
    ]
  };
}());
