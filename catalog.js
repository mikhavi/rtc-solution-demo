// Порядок текстов в паре: русский, английский. Изображения лежат в assets/catalog.
const product = (name, description, image, keywords = '', model = '') => ({
  name, description, image, keywords, model
});

function tank(code, volume, weight, dimensions, image) {
  return product(
    [`Топливный бак на ${volume} л`, `${volume} L fuel tank`],
    [`Бак из полиэтилена высокой плотности (HDPE). Толщина стенки 7 мм. Масса ${String(weight).replace('.', ',')} кг. Размеры ${dimensions} мм.`,
     `High-density polyethylene (HDPE) tank with 7 mm walls. Weight ${weight} kg. Dimensions ${dimensions} mm.`],
    image, 'дизель diesel', `LD-YG-P${code}`
  );
}

const catalog = [
  {
    id: 'seats', cover: 'seat', title: ['Сиденья и кабина', 'Seats and cab'],
    items: [
      product(['Сиденье с пневмоподвеской', 'Air suspension seat'], [
        'Сиденье с высокой спинкой и пневмоподвеской для карьерных самосвалов, бульдозеров и погрузчиков. Съёмные подушки упрощают обслуживание.',
        'A high-back seat with air suspension for haul trucks, dozers and loaders. Quick-release cushions simplify servicing.'
      ], 'sears1', 'CAT 777 785-7', 'Sears D 8589'),
      product(['Сиденье с обогревом и вентиляцией', 'Heated and ventilated seat'], [
        'Пневмоподвеска гасит вибрации. Водитель может настроить подлокотники, подголовник, длину и угол наклона подушки. Предусмотрены обогрев и вентиляция.',
        'Air suspension dampens vibrations. Adjustable armrests, headrest, cushion length and tilt, with heating and ventilation.'
      ], 'sears2', 'CAT 777 785-7', 'Sears D 8599 ActiveVRS'),
      product(['Сиденье для экскаватора и погрузчика', 'Excavator and loader seat'], [
        'Для экскаваторов и погрузчиков. На выбор механическая или пневматическая подвеска. Ход регулировки по высоте 65 мм, угол наклона спинки от 75° до 140°.',
        'For excavators and loaders. Choose mechanical or air suspension, with 65 mm of height travel and backrest adjustment from 75° to 140°.'
      ], 'excavator-seat', '', 'Guanjie GJ505'),
      product(['Сиденье с регулируемой поддержкой спины', 'Seat with adjustable back support'], [
        'Сиденье на гидростатической подвеске для строительной и сельскохозяйственной техники. Раздельная настройка пневматической поддержки спины. Подушка регулируется по высоте и вылету.',
        'A seat with hydrostatic suspension for construction and agricultural machines. Individually adjustable air support zones in the backrest, plus height and fore-aft cushion adjustment.'
      ], 'back-support', '', 'Guanjie Hydrostatic Shock Absorbing Seat'),
      product(['Сиденье с подголовником', 'Seat with headrest'], [
        'Мягкое сиденье с двумя подлокотниками и подвеской. Перед подбором проверим высоту установки и расстояние между точками крепления.',
        'A cushioned suspension seat with two armrests. We check installation height and mounting hole spacing before recommending a fit.'
      ], 'fabric', '1688'),
      product(['Компактное сиденье', 'Compact seat'], [
        'Формованное сиденье с низкой спинкой и боковыми ручками для компактной спецтехники. Для подбора нужны размеры основания.',
        'A moulded low-back seat with integrated side handles for compact machinery. Please provide the base dimensions for selection.'
      ], 'low', '1688'),
      product(['Климат-контроль кабины', 'Cab climate control'], [
        'Для подбора климатического оборудования укажите модель техники, напряжение бортовой сети и комплектацию кабины.',
        'To select climate control equipment, please specify the machine model, electrical system voltage and cab configuration.'
      ], 'climate'),
      product(['Джойстики управления', 'Control joysticks'], [
        'Органы управления рабочим оборудованием. Для подбора замены пришлите фото рукоятки, маркировки и разъёма.',
        'Controls for machine implements. To find a replacement, send photos of the grip, part number and connector.'
      ], 'joystick')
    ]
  },
  {
    id: 'lights', cover: 'light', title: ['Фары и освещение', 'Work lights'],
    items: [
      product(['Светодиодные рабочие фары', 'LED work lights'], [
        'Для освещения пути и рабочей зоны машины. Укажите напряжение бортовой сети, тип крепления и требуемую дальность света.',
        'For the road ahead and the area around the machine. Specify the voltage, mounting type and required beam distance.'
      ], 'light'),
      product(['Поворотная фара с пультом', 'Remote-controlled spotlight'], [
        'Управление с пульта на расстоянии до 30 м. Поворот на 360° по горизонтали и 180° по вертикали. Доступно магнитное основание.',
        'Remote control from up to 30 m away, with 360° pan and 180° tilt. Magnetic base available.'
      ], 'pl200', '', 'PL-200'),
      product(['Мобильная световая мачта', 'Mobile light tower'], [
        'Высота 4,2 или 5,3 м. Световой поток до 35 000 лм от аккумуляторов и до 65 000 лм от сети. Время автономной работы от 10 до 100 часов. Мачту на колёсной базе может установить один человек. Для работы без сети предусмотрены три съёмных аккумулятора.',
        'Available in 4.2 and 5.3 m heights. Up to 35,000 lm on battery power or 65,000 lm on mains power. Battery runtime of 10 to 100 hours. One person can deploy the wheeled tower. Three removable batteries power it off the grid.'
      ], 'ls500-white', '', 'LS-500'),
      product(['Башня кругового освещения', 'All-round area light'], [
        'Лепестковая головка даёт рассеянный свет на 360°. Подходит для освещения открытых площадок и мест ремонта техники.',
        'A petal-shaped head spreads light through 360° for open work sites and maintenance areas.'
      ], 'pl300', '', 'PL-300'),
      product(['Двойной светильник на треноге', 'Twin-head tripod light'], [
        'Две регулируемые головки направляют свет в рабочую зону. Подходит для осмотров и локального освещения при ремонте.',
        'Two adjustable heads direct light onto the work area for inspections and repairs.'
      ], 'tl200', '', 'TL-200'),
      product(['Автономная мачта для камер и датчиков', 'Off-grid camera and sensor mast'], [
        'Телескопическая мачта высотой до 5 м подходит для камер, датчиков, радаров и оборудования связи. Выходы питания 12 В и 5 В. Солнечная панель поддерживает питание маломощных устройств до 6 Вт.',
        'A telescopic mast up to 5 m tall for cameras, sensors and communications equipment. Includes 12 V and 5 V outputs and can support radars and antennas. A solar panel can supply devices drawing up to 6 W.'
      ], 'gd500', '', 'GD-500')
    ]
  },
  {
    id: 'vision', cover: 'camera', title: ['Обзор и безопасность', 'Visibility and safety'],
    items: [
      product(['Круговой обзор 360°', '360° surround view'], [
        'Изображения с камер вокруг машины объединяются на мониторе в кабине. Оператор видит пространство у колёс и за кузовом при маневрировании.',
        'Images from cameras around the machine are combined on a cab monitor so the operator can see near the wheels and behind the vehicle while manoeuvring.'
      ], 'camera'),
      product(['Контроль состояния оператора', 'Driver monitoring system'], [
        'Камера в кабине отслеживает признаки сонливости и отвлечения от дороги. Система предупреждает оператора, когда замечает такие признаки.',
        'An in-cab camera monitors signs of drowsiness and distraction, alerting the operator when it detects them.'
      ], 'dms', 'DMS'),
      product(['Обнаружение людей в слепых зонах', 'Pedestrian detection'], [
        'Камеры контролируют зоны с ограниченной видимостью и предупреждают водителя о людях рядом с техникой.',
        'Cameras monitor blind spots and warn the driver when people approach the machine.'
      ], 'detection'),
      product(['Контроль сближения техники', 'Vehicle proximity alerts'], [
        'Система предупреждает о сближении машин при совместной работе на площадке. Зоны контроля подбираются под условия объекта.',
        'The system alerts operators when machines work too close together. Monitoring zones are selected for the site.'
      ], 'proximity')
    ]
  },
  {
    id: 'accessories', cover: 'chock', title: ['Упоры и ленты', 'Chocks and tape'],
    items: [
      product(['Противооткатные упоры', 'Wheel chocks'], [
        'Упоры под колёса для стоянки и обслуживания техники. Для подбора укажите массу машины и размер шин.',
        'Wheel chocks for parking and maintenance. Specify the machine weight and tyre size to find a suitable option.'
      ], 'chock', 'откаты периферия accessories'),
      product(['Светоотражающие ленты', 'Reflective tape'], [
        'Для обозначения габаритов техники при слабом освещении. Уточните нужный цвет, ширину и общую длину ленты.',
        'For marking the outline of machinery in low light. Specify the colour, width and total length needed.'
      ], 'tape', 'периферия accessories')
    ]
  },
  {
    id: 'tanks', cover: 'tank', title: ['Топливные баки', 'Fuel tanks'],
    items: [
      tank(440, 440, 70, '1000 × 900 × 950', 'p440'),
      tank(230, 230, 41, '1000 × 740 × 620', 'p230'),
      tank(420, 420, 70.5, '901 × 1001 × 951', 'tall-tank'),
      tank(210, 210, 40, '740 × 1000 × 621', 'flat-tank'),
      product(['Переносной судовой бак', 'Portable marine fuel tank'], [
        'Переносной топливный бак со встроенной ручкой и шлангом. Для подбора уточните тип топлива и место установки.',
        'A portable fuel tank with an integrated handle and hose. Please specify the fuel type and installation location.'
      ], 'p130', '', 'LD-YG-P130')
    ]
  }
];
