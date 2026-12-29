// Русский и английский тексты. Коды моделей используются в поиске и запросах WhatsApp.
const product = (name, description, image, keywords = "", model = "", section = null) => ({
  name, description, image, keywords, model, section
});

const catalog = [
  {
    id: "seats", cover: "seat", title: ["Сиденья и кабина","Seats and cab"],
    intro: ["Сиденья с механической и пневматической подвеской, подлокотники, ремни и органы управления для разных типов техники.","Mechanical and air suspension seats, armrests, seat belts and controls for different types of machinery."],
    items: [
      product(["Сиденье с пневмоподвеской","Air suspension seat"], [
        "Сиденье с высокой спинкой и пневмоподвеской для карьерных самосвалов, бульдозеров и погрузчиков. Съёмные подушки упрощают обслуживание.",
        "A high-back seat with air suspension for haul trucks, dozers and loaders. Quick-release cushions simplify servicing."
      ], "sears1", "CAT 777 785-7", "Sears D 8589", ["Сиденья операторов","Operator seats"]),
      product(["Сиденье с обогревом и вентиляцией","Heated and ventilated seat"], [
        "Пневмоподвеска гасит вибрации. Водитель может настроить подлокотники, подголовник, длину и угол наклона подушки. Предусмотрены обогрев и вентиляция.",
        "Air suspension dampens vibrations. Adjustable armrests, headrest, cushion length and tilt, with heating and ventilation."
      ], "sears2", "CAT 777 785-7", "Sears D 8599 ActiveVRS", ["Сиденья операторов","Operator seats"]),
      product(["Сиденье для экскаватора и погрузчика","Excavator and loader seat"], [
        "Для экскаваторов и погрузчиков. На выбор механическая или пневматическая подвеска. Ход регулировки по высоте 65 мм, угол наклона спинки от 75° до 140°.",
        "For excavators and loaders. Choose mechanical or air suspension, with 65 mm of height travel and backrest adjustment from 75° to 140°."
      ], "excavator-seat", "", "Guanjie GJ505", ["Сиденья операторов","Operator seats"]),
      product(["Сиденье с регулируемой поддержкой спины","Seat with adjustable back support"], [
        "Сиденье на гидростатической подвеске для строительной и сельскохозяйственной техники. Раздельная настройка пневматической поддержки спины. Подушка регулируется по высоте и вылету.",
        "A seat with hydrostatic suspension for construction and agricultural machines. Individually adjustable air support zones in the backrest, plus height and fore-aft cushion adjustment."
      ], "back-support", "", "Guanjie Hydrostatic Shock Absorbing Seat", ["Сиденья операторов","Operator seats"]),
      product(["Сиденье с подголовником","Seat with headrest"], [
        "Мягкое сиденье с двумя подлокотниками и подвеской. Перед подбором проверим высоту установки и расстояние между точками крепления.",
        "A cushioned suspension seat with two armrests. We check installation height and mounting hole spacing before recommending a fit."
      ], "fabric", "1688", "", ["Сиденья операторов","Operator seats"]),
      product(["Компактное сиденье","Compact seat"], [
        "Формованное сиденье с низкой спинкой и боковыми ручками для компактной спецтехники. Для подбора нужны размеры основания.",
        "A moulded low-back seat with integrated side handles for compact machinery. Please provide the base dimensions for selection."
      ], "low", "1688", "", ["Сиденья операторов","Operator seats"]),
      product(["Сиденье с регулировкой глубины","Depth-adjustable seat"], [
        "Настройка глубины подушки и наклона спинки. Продольное перемещение 190 мм, ход механической подвески 70 мм, вес оператора 50–130 кг.",
        "Adjustable cushion depth and backrest angle. Fore-aft travel 190 mm and mechanical suspension stroke 70 mm for operators weighing 50–130 kg."
      ], "kl02", "KL Seating", "KL02", ["Строительная и карьерная техника","Construction and mining"]),
      product(["Сиденье с контрастной окантовкой","Contrast-trim seat"], [
        "Высокая спинка с подголовником и регулируемая глубина подушки. Ход подвески 70 мм, продольная регулировка с шагом 10 мм.",
        "High backrest with headrest and adjustable cushion depth. Suspension stroke 70 mm with 10 mm fore-aft adjustment steps."
      ], "kl0210", "KL Seating", "KL02.10", ["Строительная и карьерная техника","Construction and mining"]),
      product(["Сиденье с широкой спинкой","Wide-back seat"], [
        "Продольная регулировка 176 мм с шагом 16 мм. Ход подвески от 40 до 110 мм, настройка под вес от 50 до 130 кг.",
        "Fore-aft adjustment of 176 mm in 16 mm steps. Suspension travel 40–110 mm, adjustable for 50–130 kg."
      ], "ys15", "KL Seating", "YS15", ["Строительная и карьерная техника","Construction and mining"]),
      product(["Сиденье с боковыми опорами","Side support seat"], [
        "Высокая спинка и подлокотники. Ход подвески от 40 до 110 мм, настройка под вес оператора 50–120 кг.",
        "High back and armrests. Suspension travel of 40–110 mm for operators weighing 50–120 kg."
      ], "ys28", "KL Seating", "YS2-8", ["Строительная и карьерная техника","Construction and mining"]),
      product(["Сиденье с коротким ходом подвески","Short-travel suspension seat"], [
        "Сиденье с подлокотниками и подвеской с ходом 50 мм. Настройка под вес оператора от 50 до 120 кг.",
        "Armrests and 50 mm suspension travel. Adjustable for operators weighing 50–120 kg."
      ], "kl10", "KL Seating", "KL10", ["Строительная и карьерная техника","Construction and mining"]),
      product(["Сиденье погрузчика на подвеске","Suspension forklift seat"], [
        "Наклон спинки регулируется. Продольное смещение на 80 мм в каждую сторону, ход механической подвески 50 мм.",
        "Adjustable backrest, 80 mm of travel in each direction and a 50 mm mechanical suspension stroke."
      ], "kl01", "KL Seating", "KL01", ["Вилочные погрузчики","Forklifts"]),
      product(["Тканевое сиденье погрузчика","Fabric forklift seat"], [
        "Подголовник, подлокотники и регулировка наклона спинки. Механическая подвеска с ходом 50 мм для оператора весом 50–130 кг.",
        "Headrest, armrests and reclining backrest. A 50 mm mechanical suspension stroke for operators weighing 50–130 kg."
      ], "kl0180", "KL Seating", "KL01.80", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с широкими подлокотниками","Wide-armrest forklift seat"], [
        "Для вилочного погрузчика. Продольная регулировка положения на 160 мм, по 80 мм вперёд и назад.",
        "Forklift seat with 160 mm of fore-aft adjustment, 80 mm in either direction."
      ], "kl1120", "KL Seating", "KL11.20", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с боковыми поручнями","Forklift seat with side rails"], [
        "Боковые поручни и салазки с продольным ходом 176 мм. Смещение вперёд 80 мм, назад 96 мм.",
        "Side rails and a 176 mm slide range, with 80 mm forward and 96 mm backward travel."
      ], "kl11", "KL Seating", "KL11", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с формованной спинкой","Moulded backrest seat"], [
        "Подвеска с ходом 48 мм. Регулировка под вес оператора от 40 до 120 кг.",
        "Suspension travel of 48 mm, adjustable for operators weighing 40–120 kg."
      ], "yy53", "KL Seating", "YY53", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с откидной спинкой","Folding backrest seat"], [
        "Продольная регулировка 176 мм. Спинка наклоняется вперёд на 20° и назад на 35° с допуском 5°.",
        "Fore-aft travel of 176 mm. Backrest tilts 20° forward or 35° backward with a tolerance of 5°."
      ], "yy51", "KL Seating", "YY51", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с боковой регулировкой","Side-adjusted seat"], [
        "Регулируемая спинка и продольное смещение на 90 мм вперёд и 60 мм назад.",
        "Adjustable backrest and slide travel of 90 mm forward and 60 mm backward."
      ], "yl01", "KL Seating", "YL01", ["Вилочные погрузчики","Forklifts"]),
      product(["Низкое сиденье со складной спинкой","Low folding seat"], [
        "Спинку можно сложить вперёд. Продольная регулировка на 80 мм вперёд и 60 мм назад.",
        "Forward-folding backrest with 80 mm of forward and 60 mm of rearward travel."
      ], "ys02", "KL Seating", "YS02", ["Вилочные погрузчики","Forklifts"]),
      product(["Сиденье с регулируемыми салазками","Seat on adjustable slides"], [
        "Подвеска с ходом 50 мм и регулировка под вес 50–120 кг. Салазки позволяют смещать сиденье на 80 мм в обе стороны.",
        "Suspension stroke of 50 mm, adjustable for 50–120 kg. Slides allow 80 mm of travel in either direction."
      ], "kl16", "KL Seating", "KL16", ["Садовая техника","Grounds maintenance"]),
      product(["Двухцветное сиденье с подголовником","Two-tone high-back seat"], [
        "Регулируемая спинка и подлокотники. Продольная регулировка 160 мм с шагом 10 мм.",
        "Adjustable backrest and armrests. Fore-aft adjustment of 160 mm in 10 mm steps."
      ], "yy15", "KL Seating", "YY15", ["Садовая техника","Grounds maintenance"]),
      product(["Сиденье с опцией обогрева","Seat with optional heating"], [
        "Механическая подвеска с ходом 50 мм для оператора весом 50–130 кг. Доступны варианты с обогревом и охлаждением.",
        "A 50 mm mechanical suspension for operators weighing 50–130 kg. Heating and cooling options available."
      ], "kl0110", "KL Seating", "KL01.10", ["Садовая техника","Grounds maintenance"]),
      product(["Цельное сиденье на пластиковой основе","One-piece plastic shell seat"], [
        "Пластиковая основа с несколькими монтажными отверстиями. Для подбора нужны размеры креплений.",
        "Plastic shell with multiple mounting holes. Please provide the mounting dimensions."
      ], "yy70", "KL Seating", "YY70", ["Садовая техника","Grounds maintenance"]),
      product(["Сиденье с цветной прострочкой","Contrast-stitched seat"], [
        "Компактное сиденье с обивкой из ПВХ. Доступна прострочка разных цветов.",
        "Compact PVC seat with a choice of stitching colours."
      ], "yy61", "KL Seating", "YY61", ["Садовая техника","Grounds maintenance"]),
      product(["Узкое сиденье для садовой техники","Narrow garden machinery seat"], [
        "Сиденье без подлокотников с обивкой из ПВХ. Для подбора уточните размеры площадки.",
        "Armless PVC seat for compact equipment. Specify the mounting platform dimensions."
      ], "yy60", "KL Seating", "YY60", ["Садовая техника","Grounds maintenance"]),
      product(["Сиденье со сменным чехлом","Replaceable-cover seat"], [
        "Низкая спинка для компактной техники. Чехол можно заменить отдельно от основания.",
        "Low backrest for compact equipment. The cover can be replaced separately from the base."
      ], "yy19", "KL Seating", "YY19", ["Садовая техника","Grounds maintenance"]),
      product(["Тракторное сиденье с компрессором","Tractor seat with compressor"], [
        "Пневмоподвеска с ходом 80 мм и компрессор на 24 В. Продольное перемещение 175 мм, вес оператора 50–130 кг.",
        "Air suspension with 80 mm travel and a 24 V compressor. Fore-aft travel 175 mm for operators weighing 50–130 kg."
      ], "yj03", "KL Seating", "YJ03", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Тракторное сиденье с открытой спинкой","Open-back tractor seat"], [
        "Настройка под вес 50–120 кг. Салазки позволяют сдвинуть сиденье на 70 мм вперёд и 60 мм назад.",
        "Adjustable for 50–120 kg. Slides allow movement of 70 mm forward and 60 mm backward."
      ], "yy08", "KL Seating", "YY08", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Сиденье на механическом основании","Mechanical tractor seat"], [
        "Раздельные подушка и спинка. Ход механической подвески 80 мм, регулировка под вес от 50 до 120 кг.",
        "Separate cushion and backrest. Mechanical suspension travel of 80 mm, adjustable for 50–120 kg."
      ], "yy10", "KL Seating", "YY10", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Сиденье с гофрированным кожухом","Seat with suspension bellows"], [
        "Продольная регулировка 150 мм с шагом 15 мм. Настройка под вес от 50 до 130 кг.",
        "Fore-aft travel of 150 mm in 15 mm steps. Adjustable for 50–130 kg."
      ], "yy123", "KL Seating", "YY12-3", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Сиденье на продольных направляющих","Sliding tractor seat"], [
        "Ход направляющих 150 мм. Положение сиденья меняется с шагом 15 мм.",
        "Slide range of 150 mm with 15 mm adjustment steps."
      ], "yy33", "KL Seating", "YY33", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Формованное тракторное сиденье","Moulded tractor seat"], [
        "Для оператора весом от 50 до 130 кг. Продольная регулировка 150 мм с шагом 15 мм.",
        "For operators weighing 50–130 kg. Fore-aft adjustment of 150 mm in 15 mm steps."
      ], "yy603", "KL Seating", "YY60-3", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Сиденье с водостойким покрытием","Water-resistant tractor seat"], [
        "Низкая спинка и водостойкая обивка из ПВХ для открытой техники.",
        "Low backrest and water-resistant PVC cover for open machinery."
      ], "yy30", "KL Seating", "YY30", ["Сельскохозяйственная техника","Agriculture"]),
      product(["Подвески сидений","Seat suspensions"], [
        "Основания для установки под сиденье. Для подбора укажите высоту основания, ход подвески и расстояние между креплениями.",
        "Seat bases in several configurations. Specify the base height, travel and mounting hole spacing."
      ], "suspensions", "KL Seating", "J03 / J0303 / J07 / J08 / J11 / J0301 / J09", ["Комплектующие сидений","Seat components"]),
      product(["Датчики присутствия оператора","Seat switches"], [
        "Микровыключатели с разными типами разъёмов. Для подбора нужна фотография штатного датчика.",
        "Seat switches with various connectors. Please supply a photo of the original switch."
      ], "switches", "KL Seating", "D01 / D02 / D03 / D08", ["Комплектующие сидений","Seat components"]),
      product(["Ремни безопасности","Seat belts"], [
        "Ремни и замки для сидений операторов. При подборе учитываем тип крепления и расположение замка.",
        "Belts and buckles for operator seats. We match the mount and buckle position."
      ], "belts", "KL Seating", "A01 / A02 / A03 / A05", ["Комплектующие сидений","Seat components"]),
      product(["Салазки для сиденья","Seat slides"], [
        "Направляющие для продольного перемещения сиденья. Уточните длину и расстояние между отверстиями.",
        "Rails for sliding a seat forward and backward. Specify length and hole spacing."
      ], "slides", "KL Seating", "H02 / H05 / H10 / H30", ["Комплектующие сидений","Seat components"]),
      product(["Подлокотники","Armrests"], [
        "Подлокотники для операторских сидений с разными вариантами крепления и регулировки.",
        "Operator seat armrests with various mounting and adjustment options."
      ], "armrests", "KL Seating", "F01 / F02 / F03 / F09", ["Комплектующие сидений","Seat components"]),
      product(["Подголовники","Headrests"], [
        "Сменные подголовники. Для подбора укажите ширину спинки и расстояние между направляющими.",
        "Replacement headrests. Specify the backrest width and spacing between support rods."
      ], "headrests", "KL Seating", "K04 / K05", ["Комплектующие сидений","Seat components"]),
      product(["Пульт на подлокотник","Armrest control box"], [
        "Модуль с кнопками управления для установки на подлокотник сиденья оператора.",
        "A push-button control module for mounting on the seat armrest."
      ], "console", "KL Seating", "Armrest Control Box", ["Комплектующие сидений","Seat components"]),
      product(["Поворотное основание сиденья","Seat swivel base"], [
        "Поворотный механизм на 360°. Перед подбором сверяем размеры посадочной площадки и креплений.",
        "A 360° swivel mechanism. We check platform and mounting dimensions before selection."
      ], "swivel", "KL Seating", "360 Swivel", ["Комплектующие сидений","Seat components"]),
      product(["Климат-контроль кабины","Cab climate control"], [
        "Для подбора климатического оборудования укажите модель техники, напряжение бортовой сети и комплектацию кабины.",
        "To select climate control equipment, please specify the machine model, electrical system voltage and cab configuration."
      ], "climate", "", "", ["Оснащение кабины","Cab equipment"]),
      product(["Джойстики управления","Control joysticks"], [
        "Органы управления рабочим оборудованием. Для подбора замены пришлите фото рукоятки, маркировки и разъёма.",
        "Controls for machine implements. To find a replacement, send photos of the grip, part number and connector."
      ], "joystick", "", "", ["Оснащение кабины","Cab equipment"]),
    ]
  },
  {
    id: "signals", cover: "amber", title: ["Маяки и сигналы","Beacons and alarms"],
    intro: ["Проблесковые маяки и флагштоки делают машину заметнее. Сигнальные фары обозначают границы рабочей зоны, а звуковой сигнал предупреждает о движении задним ходом.","Flashing beacons and flags make vehicles more visible. Warning lights mark work zones, while reversing alarms alert people nearby."],
    items: [
      product(["Проблесковый маяк с вилкой, 144 Вт","Plug-in amber beacon, 144 W"], [
        "Янтарный маяк с высоким колпаком и штекером для автомобильной розетки. Питание 12–24 В, 12 режимов вспышки.",
        "Tall amber beacon with a vehicle power plug. Operates at 12–24 V with 12 flash patterns."
      ], "amber", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL716-096WAM", ["Проблесковые маяки","Warning beacons"]),
      product(["Проводной проблесковый маяк, 144 Вт","Hardwired amber beacon, 144 W"], [
        "Янтарный маяк для подключения к бортовой сети 12–24 В. Алюминиевое основание, поликарбонатный колпак и 12 режимов вспышки.",
        "Amber beacon wired to the 12–24 V vehicle supply. Aluminium base, polycarbonate dome and 12 flash patterns."
      ], "wired", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL706-096WAM", ["Проблесковые маяки","Warning beacons"]),
      product(["Компактный янтарный маяк, 72 Вт","Compact amber beacon, 72 W"], [
        "Низкий корпус для установки на крыше. Маяк работает от сети 12–24 В и поддерживает 12 режимов вспышки.",
        "Low-profile roof beacon with a 12–24 V supply and 12 flash patterns."
      ], "compact", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL616-048WAM", ["Проблесковые маяки","Warning beacons"]),
      product(["Маяк на кронштейне DIN","DIN mount beacon"], [
        "Янтарный маяк мощностью 72 Вт для установки на кронштейн DIN. Питание 12–24 В, 12 режимов вспышки.",
        "Amber 72 W beacon for a DIN mount. Operates at 12–24 V with 12 flash patterns."
      ], "din", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL626-048WAM", ["Проблесковые маяки","Warning beacons"]),
      product(["Маяк с гибким основанием DIN","Flexible DIN beacon"], [
        "Янтарный маяк с гибким основанием под кронштейн DIN. Мощность 72 Вт, питание 12–24 В, 12 режимов вспышки.",
        "Amber beacon with a flexible DIN base. Rated at 72 W, with a 12–24 V supply and 12 flash patterns."
      ], "spring", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL626-048WAM-B", ["Проблесковые маяки","Warning beacons"]),
      product(["Красный проблесковый маяк","Red warning beacon"], [
        "Красный светодиодный маяк мощностью 72 Вт. Питание 12–24 В, 12 режимов вспышки. Варианты крепления на магнит или болты.",
        "Red 72 W LED beacon with 12 flash patterns. Operates at 12–24 V with magnetic or bolt mounting."
      ], "red", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL615-048WRD", ["Проблесковые маяки","Warning beacons"]),
      product(["Синий проблесковый маяк","Blue warning beacon"], [
        "Синий светодиодный маяк мощностью 72 Вт. Питание 12–24 В, 12 режимов вспышки. Варианты крепления на магнит или болты.",
        "Blue 72 W LED beacon with 12 flash patterns. Operates at 12–24 V with magnetic or bolt mounting."
      ], "blue", " маячок маячки маяк мигалка проблесковый проблесковые стробоскоп flashing", "APL613-048WBL", ["Проблесковые маяки","Warning beacons"]),
      product(["Звуковой сигнал заднего хода","Reversing alarm"], [
        "Оповещает людей рядом с машиной при движении задним ходом. Громкость 107 ± 3 дБ, питание 9–80 В, мощность 15 Вт. Встроенный кронштейн, защита IP65.",
        "Warns people nearby when the vehicle reverses. Sound level 107 ± 3 dB, supply 9–80 V, power 15 W. Built-in bracket and IP65 protection."
      ], "alarm", "", "APL303", ["Звуковые и световые сигналы","Audible and visual warnings"]),
      product(["Фара красного заливающего света","Red zone floodlight"], [
        "Широкий красный луч обозначает зону рядом с машиной. Мощность 28 Вт, питание 12–24 В, встроенный двухконтактный разъём Deutsch.",
        "A wide red beam marks the area around a machine. Rated at 28 W, 12–24 V, with an integrated two-pin Deutsch connector."
      ], "redzone", "", "Scorpius Go 420 Red Zone", ["Звуковые и световые сигналы","Audible and visual warnings"]),
      product(["Линейная красная фара, 30 Вт","Red line light, 30 W"], [
        "Проецирует красную линию на поверхность рядом с техникой. Прямоугольный корпус, питание 9–110 В, двухконтактный разъём Deutsch.",
        "Projects a red line onto the ground next to the vehicle. Rectangular housing, 9–110 V input and two-pin Deutsch connector."
      ], "line30", "", "APL5301-030WSL", ["Звуковые и световые сигналы","Audible and visual warnings"]),
      product(["Линейная красная фара, 20 Вт","Red line light, 20 W"], [
        "Компактная овальная фара обозначает границу рабочей зоны красной линией. Питание 9–110 В, двухконтактный разъём Deutsch.",
        "Compact oval lamp that marks a work area with a red line. Input 9–110 V with a two-pin Deutsch connector."
      ], "line20", "", "APL6020C-020WSL", ["Звуковые и световые сигналы","Audible and visual warnings"]),
      product(["Синяя сигнальная фара","Blue warning light"], [
        "Проецирует синее пятно на пол перед погрузчиком или позади него. Мощность 16 Вт, номинальное питание 12–48 В, крепление одним болтом М8.",
        "Projects a blue spot on the floor ahead of or behind a forklift. Rated at 16 W and 12–48 V, with a single M8 mounting bolt."
      ], "bluezone", "", "Vela N2201 Blue", ["Звуковые и световые сигналы","Audible and visual warnings"]),
      product(["Сигнальный флагшток с подсветкой","Illuminated safety flag"], [
        "Для сервисных машин в карьере. Флаг со светоотражающими полосами, светодиодный индикатор и пружинный адаптер. Высота 1,8, 2,4 или 3 м. Питание 12–24 В.",
        "For mine service vehicles. Reflective stripes, LED indicator and spring adapter. Available in 1.8, 2.4 and 3 m lengths with a 12–24 V supply."
      ], "flag", "", "APLQ206FT-EWL / APLQ208FT-EWL / APLQ210FT-EWL", ["Флагштоки и крепления","Safety flags and mounts"]),
      product(["Трёхточечное магнитное основание","Three-point magnetic base"], [
        "Кронштейн для флагштока с тремя точками опоры. Размеры 32 × 28 × 8 см, толщина панели 2 см.",
        "Flag mount with three magnetic feet. Measures 32 × 28 × 8 cm with a 2 cm thick plate."
      ], "tripodmount", "", "APL053-WLB", ["Флагштоки и крепления","Safety flags and mounts"]),
      product(["Поворотный магнитный кронштейн","Pivoting magnetic mount"], [
        "Двухточечное основание позволяет наклонять флагшток на 180°. Диаметр магнитов 88 мм.",
        "Two-point base with a 180° pivot for adjusting the flagpole. Magnet diameter 88 mm."
      ], "hinge", "", "APL048-ELE", ["Флагштоки и крепления","Safety flags and mounts"]),
      product(["Кронштейн с вертикальной пластиной","Upright magnetic mount"], [
        "Магнитное основание с двумя точками опоры и вертикальной пластиной для крепления флагштока. Диаметр магнитов 88 мм.",
        "Two magnetic feet and an upright plate for a safety flag. Magnet diameter 88 mm."
      ], "rotating", "", "APL105-ELE", ["Флагштоки и крепления","Safety flags and mounts"]),
      product(["Плоское магнитное основание","Flat magnetic base"], [
        "Плоская монтажная пластина на двух магнитах диаметром 88 мм для установки флагштока.",
        "Flat mounting plate on two 88 mm magnets for a safety flag."
      ], "flatmount", "", "APL106-ELE", ["Флагштоки и крепления","Safety flags and mounts"]),
      product(["Поворотный кронштейн без магнитов","Non-magnetic swivel mount"], [
        "Механическое крепление для сигнального флагштока. Поворотный узел позволяет менять положение в диапазоне 360°.",
        "Mechanical mount for a safety flag with a 360° swivel joint."
      ], "bracket", "", "APL052-WLB", ["Флагштоки и крепления","Safety flags and mounts"]),
    ]
  },
  {
    id: "lights", cover: "heavy", title: ["Фары и освещение","Work lights"],
    intro: ["Рабочие фары, светодиодные балки, прожекторы и головная оптика для работы в темноте и при плохой видимости.","Work lights, LED bars, floodlights and headlights for night shifts and low visibility."],
    items: [
      product(["Светодиодные рабочие фары","LED work lights"], [
        "Для освещения пути и рабочей зоны машины. Укажите напряжение бортовой сети, тип крепления и требуемую дальность света.",
        "For the road ahead and the area around the machine. Specify the voltage, mounting type and required beam distance."
      ], "light", "", "", ["Рабочий свет","Work lights"]),
      product(["Рабочая фара для тяжёлой техники","Heavy-duty work light"], [
        "Рабочий световой поток 7 200 лм при мощности 85 Вт. Номинальное питание 24 В, цветовая температура 5 700 К.",
        "Delivers 7,200 lm at 85 W. Rated voltage 24 V and colour temperature 5,700 K."
      ], "heavy", "Nordic Lights", "Scorpius LED N4601 QD", ["Рабочий свет","Work lights"]),
      product(["Круглая рабочая фара","Round work light"], [
        "Световой поток 3 000 лм, цветовая температура 5 000 К. Мощность 28 Вт, питание 12–24 В.",
        "Delivers 3,000 lm at 5,000 K. Rated at 28 W and 12–24 V."
      ], "round", "Nordic Lights", "Canis Pro 330", ["Рабочий свет","Work lights"]),
      product(["Квадратная фара рабочего света","Square work light"], [
        "Для бортовой сети 12 или 24 В. Два варианта светового потока, 1 000 и 1 800 лм. Цветовая температура 5 000 К.",
        "For 12 or 24 V systems. Available with 1,000 or 1,800 lm at 5,000 K."
      ], "budget", "Nordic Lights", "Scorpius Go 410 / 420", ["Рабочий свет","Work lights"]),
      product(["Компактная круглая фара","Compact round lamp"], [
        "Круглая светодиодная фара для локального освещения. Рабочий световой поток 1 000 или 1 800 лм при 5 000 К.",
        "Round LED light for local illumination. Available with 1,000 or 1,800 lm at 5,000 K."
      ], "smallround", "Nordic Lights", "Canis Go 410 / 420", ["Рабочий свет","Work lights"]),
      product(["Овальная фара рабочего света","Oval work light"], [
        "Овальный корпус для установки на спецтехнике. Световой поток 1 000 или 2 300 лм в зависимости от исполнения.",
        "Oval housing for heavy equipment. Output of 1,000 or 2,300 lm depending on the version."
      ], "oval", "Nordic Lights", "Sato Go 610 / 625", ["Рабочий свет","Work lights"]),
      product(["Компактная фара с рассеивателем","Compact diffused lamp"], [
        "Светодиодная фара с рассеивателем. Световой поток 1 000 или 1 500 лм при цветовой температуре 5 700 К.",
        "LED work lamp with a diffuser. Output of 1,000 or 1,500 lm at 5,700 K."
      ], "square", "Nordic Lights", "KL1001 LED / KL1002 LED", ["Рабочий свет","Work lights"]),
      product(["Фара для сельхозтехники","Agricultural work light"], [
        "Овальная фара с широким лучом для трактора. Световой поток 2 200 лм, мощность 32 Вт, питание 12 или 24 В.",
        "Oval tractor floodlight with a 2,200 lm output. Rated at 32 W for 12 or 24 V systems."
      ], "tractor", "Nordic Lights", "Sato 725", ["Рабочий свет","Work lights"]),
      product(["Светодиодная балка дальнего света","LED driving light bar"], [
        "Световой поток 6 200 лм в основном режиме и 7 100 лм в усиленном. Цветовая температура 4 500 К, питание 12–24 В.",
        "Delivers 6,200 lm in standard mode or 7,100 lm in boost mode. Colour temperature 4,500 K and supply 12–24 V."
      ], "bar", "Nordic Lights", "Mirage", ["Балки и прожекторы","Light bars and floodlights"]),
      product(["Двухсекционный прожектор","Dual-section floodlight"], [
        "Для освещения больших рабочих площадок. Световой поток 19 200 или 25 200 лм, номинальное питание 24 В.",
        "For large working areas. Output of 19,200 or 25,200 lm with a nominal 24 V supply."
      ], "projector", "Nordic Lights", "Gemini LED N4701 / N4702", ["Балки и прожекторы","Light bars and floodlights"]),
      product(["Фара для стрелы спецтехники","Boom work light"], [
        "Узкий корпус удобно разместить вдоль стрелы. Световой поток 3 000 лм, мощность 46 Вт, питание 12 или 24 В.",
        "Slim housing for installation on a machine boom. Output 3,000 lm at 46 W, with 12 or 24 V power."
      ], "boom", "Nordic Lights", "Pictor Pro 830", ["Балки и прожекторы","Light bars and floodlights"]),
      product(["Низкопрофильная фара","Low-profile lamp"], [
        "Для монтажа на стреле или корпусе машины. Световой поток 1 800 лм, мощность 28 Вт, питание 12 или 24 В.",
        "Mounts on the boom or vehicle body. Delivers 1,800 lm at 28 W on 12 or 24 V."
      ], "lowprofile", "Nordic Lights", "Pictor 620", ["Балки и прожекторы","Light bars and floodlights"]),
      product(["Панель рассеянного света","Diffused light panel"], [
        "Две световые полосы для освещения рабочей зоны. Световой поток 1 950 лм, мощность 30 Вт, питание 12–24 В.",
        "Dual illuminated panels for the work area. Delivers 1,950 lm at 30 W with a 12–24 V supply."
      ], "panel", "Nordic Lights", "Taurus LED N7201", ["Балки и прожекторы","Light bars and floodlights"]),
      product(["Светодиодная головная фара","LED headlight"], [
        "Головная оптика ближнего и дальнего света. Цветовая температура 5 700 К, номинальное питание 12–24 В.",
        "Low and high beam headlight. Colour temperature 5,700 K and nominal supply 12–24 V."
      ], "headlight", "Nordic Lights", "Sculptor N6001 QD / N6002 QD", ["Головные фары и фонари","Headlights and vehicle lamps"]),
      product(["Галогенная головная фара","Halogen headlight"], [
        "Фара со сменной лампой H4. Для подбора уточните напряжение бортовой сети и расположение креплений.",
        "Headlight with a replaceable H4 bulb. Specify the supply voltage and mounting position."
      ], "halogen", "Nordic Lights", "N523 / N520 / N503 / N500", ["Головные фары и фонари","Headlights and vehicle lamps"]),
      product(["Линзованная головная фара","Projector headlight"], [
        "Ближний и дальний свет в компактном корпусе. Питание 12 или 24 В, цветовая температура 5 800 К.",
        "Compact low and high beam module for 12 or 24 V systems. Colour temperature 5,800 K."
      ], "lens", "Nordic Lights", "Bumblebee", ["Головные фары и фонари","Headlights and vehicle lamps"]),
      product(["Дневной ходовой огонь","Daytime running light"], [
        "Совмещает дневной ходовой огонь, габарит и указатель поворота. Питание 24 В, световой поток в дневном режиме 500 лм.",
        "Combines daytime running, position and turn indicator functions. Rated at 24 V with 500 lm in daytime mode."
      ], "daytime", "Nordic Lights", "Cue", ["Головные фары и фонари","Headlights and vehicle lamps"]),
      product(["Комбинированный задний фонарь","Combination rear lamp"], [
        "Габаритный огонь, стоп-сигнал и указатель поворота в одном корпусе. Питание 12 или 24 В.",
        "Combines tail, brake and indicator functions in one housing. Runs on 12 or 24 V."
      ], "taillight", "Nordic Lights", "Dorado N70", ["Головные фары и фонари","Headlights and vehicle lamps"]),
      product(["Круглый задний фонарь","Round rear lamp"], [
        "Светодиодный задний фонарь для сети 12 или 24 В. Доступны исполнения под разные способы монтажа.",
        "LED rear light for 12 or 24 V systems. Available with different mounting options."
      ], "rear", "Nordic Lights", "Corona 400", ["Головные фары и фонари","Headlights and vehicle lamps"]),
    ]
  },
  {
    id: "vision", cover: "camera", title: ["Обзор и безопасность","Visibility and safety"],
    intro: ["Камеры кругового обзора, системы обнаружения людей и контроля состояния оператора. Здесь же можно подобрать противооткатные упоры.","Surround-view cameras, pedestrian detection, driver monitoring systems and wheel chocks for parked equipment."],
    items: [
      product(["Круговой обзор 360°","360° surround view"], [
        "Изображения с камер вокруг машины объединяются на мониторе в кабине. Оператор видит пространство у колёс и за кузовом при маневрировании.",
        "Images from cameras around the machine are combined on a cab monitor so the operator can see near the wheels and behind the vehicle while manoeuvring."
      ], "camera"),
      product(["Контроль состояния оператора","Driver monitoring system"], [
        "Камера в кабине отслеживает признаки сонливости и отвлечения от дороги. Система предупреждает оператора, когда замечает такие признаки.",
        "An in-cab camera monitors signs of drowsiness and distraction, alerting the operator when it detects them."
      ], "dms", "DMS"),
      product(["Обнаружение людей в слепых зонах","Pedestrian detection"], [
        "Камеры контролируют зоны с ограниченной видимостью и предупреждают водителя о людях рядом с техникой.",
        "Cameras monitor blind spots and warn the driver when people approach the machine."
      ], "detection"),
      product(["Контроль сближения техники","Vehicle proximity alerts"], [
        "Система предупреждает о сближении машин при совместной работе на площадке. Зоны контроля подбираются под условия объекта.",
        "The system alerts operators when machines work too close together. Monitoring zones are selected for the site."
      ], "proximity"),
      product(["Противооткатные упоры","Wheel chocks"], [
        "Упоры под колёса для стоянки и обслуживания техники. Для подбора укажите массу машины и размер шин.",
        "Wheel chocks for parking and maintenance. Specify the machine weight and tyre size to find a suitable option."
      ], "chock", "откаты периферия accessories"),
    ]
  },
  {
    id: "mobile", cover: "tripods", title: ["Мобильный свет и питание","Portable lighting and power"],
    intro: ["Переносные фонари, световые мачты и стойки для камер. Для работы вдали от сети — сменные аккумуляторы и складные солнечные панели.","Portable lights, lighting towers and camera stands, with spare batteries and folding solar panels for off-grid use."],
    items: [
      product(["Поворотная фара с пультом","Remote-controlled spotlight"], [
        "Управление с пульта на расстоянии до 30 м. Поворот на 360° по горизонтали и 180° по вертикали. Доступно магнитное основание.",
        "Remote control from up to 30 m away, with 360° pan and 180° tilt. Magnetic base available."
      ], "pl200", "", "PL-200", ["Мобильное освещение","Mobile lighting"]),
      product(["Мобильная световая мачта","Mobile light tower"], [
        "Высота 4,2 или 5,3 м. Световой поток до 35 000 лм от аккумуляторов и до 65 000 лм от сети. Время автономной работы от 10 до 100 часов. Мачту на колёсной базе может установить один человек. Для работы без сети предусмотрены три съёмных аккумулятора.",
        "Available in 4.2 and 5.3 m heights. Up to 35,000 lm on battery power or 65,000 lm on mains power. Battery runtime of 10 to 100 hours. One person can deploy the wheeled tower. Three removable batteries power it off the grid."
      ], "ls500-white", "", "LS-500", ["Мобильное освещение","Mobile lighting"]),
      product(["Башня кругового освещения","All-round area light"], [
        "Лепестковая головка даёт рассеянный свет на 360°. Подходит для освещения открытых площадок и мест ремонта техники.",
        "A petal-shaped head spreads light through 360° for open work sites and maintenance areas."
      ], "pl300", "", "PL-300", ["Мобильное освещение","Mobile lighting"]),
      product(["Двойной светильник на треноге","Twin-head tripod light"], [
        "Две регулируемые головки направляют свет в рабочую зону. Подходит для осмотров и локального освещения при ремонте.",
        "Two adjustable heads direct light onto the work area for inspections and repairs."
      ], "tl200", "", "TL-200", ["Мобильное освещение","Mobile lighting"]),
      product(["Автономная мачта для камер и датчиков","Off-grid camera and sensor mast"], [
        "Телескопическая мачта высотой до 5 м подходит для камер, датчиков, радаров и оборудования связи. Выходы питания 12 В и 5 В. Солнечная панель поддерживает питание маломощных устройств до 6 Вт.",
        "A telescopic mast up to 5 m tall for cameras, sensors and communications equipment. Includes 12 V and 5 V outputs and can support radars and antennas. A solar panel can supply devices drawing up to 6 W."
      ], "gd500", "", "GD-500", ["Мобильное освещение","Mobile lighting"]),
      product(["Световая башня на колёсах","Wheeled light tower"], [
        "Исполнения высотой 4,2 и 5,3 м. Световой поток от сети до 62 000 и 65 000 лм соответственно. Три аккумулятора обеспечивают от 10 до 100 часов работы в зависимости от режима.",
        "Available in 4.2 and 5.3 m versions delivering up to 62,000 and 65,000 lm on mains power respectively. Three batteries provide 10 to 100 hours depending on the mode."
      ], "towers", "G-Comin", "TL-500", ["Мобильное освещение","Mobile lighting"]),
      product(["Переносные светильники для площадки","Portable site lights"], [
        "Односекционный фонарь на стойке 1,4 м даёт 4 000 лм. У двойной модели высотой 3,1 м световой поток от сети достигает 14 000 лм, у мачты 2,2 м на колёсах — 17 000 лм. Для кругового освещения есть компактный фонарь на 6 000 лм.",
        "The 1.4 m single-head stand delivers 4,000 lm. On mains power, the 3.1 m twin-head model reaches 14,000 lm and the 2.2 m wheeled stand reaches 17,000 lm. A compact 6,000 lm lantern provides all-round illumination."
      ], "tripods", "G-Comin", "TL-100 / TL-300 / TL-400 / PL-200 / PS-200", ["Мобильное освещение","Mobile lighting"]),
      product(["Магнитный прожектор с пультом","Remote-controlled magnetic spotlight"], [
        "Поворотный аккумуляторный прожектор с магнитным креплением. Световой поток до 12 000 лм, время работы от 2 до 20 часов. Масса 4,4 кг.",
        "Battery spotlight with remote control and a magnetic mount. Up to 12,000 lm, 2–20 hours of operation and a weight of 4.4 kg."
      ], "remote", "G-Comin", "PT-200", ["Мобильное освещение","Mobile lighting"]),
      product(["Прожектор на складной треноге","Remote spotlight on folding tripod"], [
        "Телескопическая стойка, складные опоры и ручка для переноски. Световой поток до 12 000 лм, время работы от 5 до 38 часов. Масса 9,7 кг.",
        "Telescopic stand, folding legs and a carrying handle. Up to 12,000 lm and 5–38 hours of operation. Weight 9.7 kg."
      ], "remoteleg", "G-Comin", "PT-200H", ["Мобильное освещение","Mobile lighting"]),
      product(["Стойки для камер и датчиков","Camera and sensor stands"], [
        "Переносные стойки высотой 2,2 и 3,1 м для камер, датчиков и оборудования связи. Предусмотрено питание устройств на 5 или 12 В.",
        "Portable 2.2 and 3.1 m stands for cameras, sensors and communication devices with 5 or 12 V outputs."
      ], "masts", "G-Comin", "GD-200 / GD-300", ["Мобильное освещение","Mobile lighting"]),
      product(["Фонарь с магнитом и крючком","Magnetic work light with hook"], [
        "Регулируемая цветовая температура, крепление на магнит или крючок и режим красно-синего предупреждающего света.",
        "Adjustable colour temperature, magnetic or hook mounting and a red and blue warning mode."
      ], "handlight", "G-Comin", "X3", ["Персональные фонари","Personal lights"]),
      product(["Карманный рабочий фонарь","Pocket work light"], [
        "Три режима работы в одном корпусе. Можно использовать как ручной фонарь, рабочую лампу или сигнальный светильник.",
        "Three modes in one housing. Use it as a torch, work lamp or warning light."
      ], "pocket", "G-Comin", "S3", ["Персональные фонари","Personal lights"]),
      product(["Налобный фонарь","Head torch"], [
        "Фонарь с эластичным ремнём для работы со свободными руками. Два режима освещения.",
        "A strap-mounted light for hands-free tasks with two lighting modes."
      ], "headlamp", "G-Comin", "T2", ["Персональные фонари","Personal lights"]),
      product(["Сменный аккумулятор для фонарей","Removable light battery"], [
        "Компактный литий-ионный блок для переносного освещения. Подберём исполнение по модели светильника.",
        "Compact lithium-ion pack for portable lights. We match the battery to the lamp model."
      ], "battery", "G-Comin", "D24-54 / D24-100", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Аккумулятор для мобильной мачты","Mobile tower battery"], [
        "Сменный литий-ионный блок для мобильного освещения. Уточните модель мачты и разъём для подключения.",
        "Removable lithium-ion pack for mobile lighting. Specify the tower model and connector."
      ], "pack", "G-Comin", "D24-500", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Зарядное устройство для аккумулятора","Single battery charger"], [
        "Зарядная станция для одного литий-ионного аккумулятора рабочего светильника.",
        "Charging dock for a single lithium-ion work light battery."
      ], "charger", "G-Comin", "MC-1", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Двойное зарядное устройство","Dual battery charger"], [
        "Два отсека для зарядки сменных аккумуляторов переносного освещения.",
        "Two charging slots for removable portable lighting batteries."
      ], "chargerpair", "G-Comin", "MC-2", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Вертикальная зарядная станция","Upright charging station"], [
        "Настольное устройство с двумя вертикальными отсеками для аккумуляторов.",
        "Desktop station with two upright battery charging slots."
      ], "double", "G-Comin", "MC-2H", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Зарядный кейс на девять аккумуляторов","Nine-bay charging case"], [
        "Переносной кейс с девятью отсеками для быстрой зарядки комплекта аккумуляторов выездной бригады.",
        "Portable case with nine rapid charging slots for a field crew’s batteries."
      ], "case", "G-Comin", "TKC-9", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Сетевой блок питания","Mains power supply"], [
        "Адаптер для подключения рабочего светильника к сети переменного тока. Для подбора нужна модель светильника.",
        "AC adapter for powering a work light from mains electricity. Specify the lamp model."
      ], "driver", "G-Comin", "X1-75", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Сетевой адаптер с кабелем","Inline AC adapter"], [
        "Блок питания с кабелем для подключения мобильного освещения к сети переменного тока.",
        "Inline power supply for connecting mobile lighting to an AC source."
      ], "adapter", "G-Comin", "X5-320", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Автомобильное зарядное устройство","Vehicle charger"], [
        "Для зарядки аккумуляторов рабочего освещения от бортовой сети автомобиля.",
        "Charges work light batteries from the vehicle electrical system."
      ], "car", "G-Comin", "CC-3", ["Аккумуляторы и зарядные устройства","Batteries and chargers"]),
      product(["Двухсекционная солнечная панель","Two-section solar panel"], [
        "Компактная складная панель для автономной подзарядки оборудования на выезде.",
        "A compact folding panel for charging equipment in the field."
      ], "solar2", "G-Comin", "FS2-40", ["Солнечные панели","Solar panels"]),
      product(["Четырёхсекционная солнечная панель","Four-section solar panel"], [
        "Четыре секции раскладываются в ряд. Для подключения подберём совместимый кабель и аккумулятор.",
        "Four sections unfold in a row. We can match the panel with a compatible cable and battery."
      ], "solar4", "G-Comin", "FS4-100", ["Солнечные панели","Solar panels"]),
      product(["Складная панель с опорами","Folding solar panel with stands"], [
        "Восемь секций и опоры для установки панели под углом на открытой площадке.",
        "Eight folding sections with supports for positioning the panel at an angle on site."
      ], "solar", "G-Comin", "FS8-200", ["Солнечные панели","Solar panels"]),
    ]
  },
  {
    id: "tanks", cover: "tank", title: ["Топливные баки","Fuel tanks"],
    intro: ["Баки объёмом от 210 до 440 литров для выездной заправки техники и компактный судовой бак со шлангом для подачи топлива.","Tanks from 210 to 440 litres for refuelling equipment on site, plus a compact marine tank with a fuel hose."],
    items: [
      product(["Топливный бак на 440 л","440 L fuel tank"], [
        "Бак из полиэтилена высокой плотности (HDPE). Толщина стенки 7 мм. Масса 70 кг. Размеры 1000 × 900 × 950 мм.",
        "High-density polyethylene (HDPE) tank with 7 mm walls. Weight 70 kg. Dimensions 1000 × 900 × 950 mm."
      ], "p440", "дизель diesel", "LD-YG-P440"),
      product(["Топливный бак на 230 л","230 L fuel tank"], [
        "Бак из полиэтилена высокой плотности (HDPE). Толщина стенки 7 мм. Масса 41 кг. Размеры 1000 × 740 × 620 мм.",
        "High-density polyethylene (HDPE) tank with 7 mm walls. Weight 41 kg. Dimensions 1000 × 740 × 620 mm."
      ], "p230", "дизель diesel", "LD-YG-P230"),
      product(["Топливный бак на 420 л","420 L fuel tank"], [
        "Бак из полиэтилена высокой плотности (HDPE). Толщина стенки 7 мм. Масса 70,5 кг. Размеры 901 × 1001 × 951 мм.",
        "High-density polyethylene (HDPE) tank with 7 mm walls. Weight 70.5 kg. Dimensions 901 × 1001 × 951 mm."
      ], "tall-tank", "дизель diesel", "LD-YG-P420"),
      product(["Топливный бак на 210 л","210 L fuel tank"], [
        "Бак из полиэтилена высокой плотности (HDPE). Толщина стенки 7 мм. Масса 40 кг. Размеры 740 × 1000 × 621 мм.",
        "High-density polyethylene (HDPE) tank with 7 mm walls. Weight 40 kg. Dimensions 740 × 1000 × 621 mm."
      ], "flat-tank", "дизель diesel", "LD-YG-P210"),
      product(["Переносной судовой бак","Portable marine fuel tank"], [
        "Переносной топливный бак со встроенной ручкой и шлангом. Для подбора уточните тип топлива и место установки.",
        "A portable fuel tank with an integrated handle and hose. Please specify the fuel type and installation location."
      ], "p130", "", "LD-YG-P130"),
    ]
  },
];
