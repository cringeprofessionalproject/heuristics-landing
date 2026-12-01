(function(){const e=document.createElement("link").relList;if(e&&e.supports&&e.supports("modulepreload"))return;for(const s of document.querySelectorAll('link[rel="modulepreload"]'))t(s);new MutationObserver(s=>{for(const n of s)if(n.type==="childList")for(const u of n.addedNodes)u.tagName==="LINK"&&u.rel==="modulepreload"&&t(u)}).observe(document,{childList:!0,subtree:!0});function a(s){const n={};return s.integrity&&(n.integrity=s.integrity),s.referrerPolicy&&(n.referrerPolicy=s.referrerPolicy),s.crossOrigin==="use-credentials"?n.credentials="include":s.crossOrigin==="anonymous"?n.credentials="omit":n.credentials="same-origin",n}function t(s){if(s.ep)return;s.ep=!0;const n=a(s);fetch(s.href,n)}})();const A={phone:"+7 (495) 775-01-02",phoneRaw:"+74957750102",stats:[{value:"6+ лет",label:"хирургической практики",code:"Опыт"},{value:"ISAPS",label:"международное членство",code:"Статус"},{value:"5 стран",label:"стажировки: ФРГ ×3, КНР, РБ",code:"Школа"},{value:"Нить 9–0",label:"микрохирургический шов",code:"Точность"}],credentials:[{year:"2025–н.в.",title:"Аспирантура Сеченовского Университета",detail:"Кафедра онкологии и реконструктивно-пластической хирургии"},{year:"Преподавание",title:"Ассистент кафедры ИПХиК · Замдиректора УЦ «ЛАНЦЕТЪ»",detail:"Ежедневная клиническая и кадаверная подготовка хирургов и ординаторов"},{year:"Конгрессы",title:"Спикер IAM Dubai 2025 & Euromed Beauty 2025",detail:"Доклады по щадящей реконструкции груди и эндоскопическому доступу через подмышку"},{year:"Микрохирургия",title:"Победитель конкурса молодых специалистов",detail:"Номинация «Микрохирургическая техника» · РНИМУ и Первый МГМУ"}],equipment:[{name:"Бинокулярная оптика 4.5× и микроскоп ИПХиК",spec:"Оптическое увеличение",purpose:"Точное сопоставление краёв тканей нитью 9–0 и визуализация тонких ветвей нервов"},{name:"Harmonic HD 1000i",spec:"Ультразвуковой диссектор",purpose:"Бескровная работа в глубоких слоях SMAS с минимальным послеоперационным отёком"},{name:"Berchtold ChromoPhare",spec:"Бестеневой свет операционной",purpose:"Естественная цветопередача тканей и контроль симметрии рельефа на столе"},{name:"VASER Ultrasound",spec:"Селективная липоскульптура",purpose:"Деликатное контурирование с сохранением сосудов и ровным сокращением кожи"}]},M=[{id:"face",code:"01 · Лицо и шея",title:"Структурная хирургия лица",subtitle:"Работа с глубоким мышечно-апоневротическим каркасом (SMAS) без эффекта «натянутой кожи»",leadTime:"Возврат в социум: 7–14 дней",anesthesia:"Местная / TIVA с BIS-мониторингом",layerFocus:"Deep Plane / SMAS / Периорбитальные пакеты",procedures:[{name:"Жиросохраняющая блефаропластика",tag:"Открытый взгляд",summary:"Перераспределение орбитальных пакетов вместо их агрессивного удаления: уходит тяжесть век и мешки, но сохраняется ваш родной разрез глаз.",rehab:"5–7 дней до снятия микрополосок"},{name:"Глубокий SMAS-лифтинг и платизмопластика",tag:"Минус 10–12 лет",summary:"Перемещение провисшего глубокого каркаса лица и шеи в анатомически молодую позицию. Кожа укладывается свободно, без перетяжения.",rehab:"12–16 дней базовая реабилитация"},{name:"Структурный микролипофилинг (Tulip)",tag:"Свои ткани без филлеров",summary:"Деликатное восполнение утраченного объёма висков и средней трети собственными микрографтами без риска отёков от гиалуронового геля.",rehab:"5–8 дней умеренного отёка"}]},{id:"breast",code:"02 · Грудь без швов на декольте",title:"Эстетическая маммопластика",subtitle:"Эндоскопические и анатомически бережные доступы с сохранением чувствительности",leadTime:"Возврат к ритму: 10–14 дней",anesthesia:"Общая анестезия с BIS-контролем",layerFocus:"Двухплоскостная установка под видеоэндоскопом",procedures:[{name:"Эндоскопическая маммопластика через подмышку",tag:"0 разрезов на груди",summary:"Установка имплантата через естественную складку в подмышечной области под контролем HD-эндоскопа. На самой груди и под ней нет ни одного шва.",rehab:"2 недели до офисного режима"},{name:"Мастопексия (подтяжка груди)",tag:"Форма после кормления",summary:"Восстановление высокого наполненного контура и эстетики ареолы с внутренним «бюстгальтером» из собственных тканей.",rehab:"14–21 день в комфортном белье"},{name:"Гибридное моделирование",tag:"Мягкие контуры",summary:"Сочетание компактного имплантата с микролипофилингом верхнего склона у хрупких пациенток для полной естественности.",rehab:"10–14 дней"}]},{id:"body",code:"03 · Талия и восстановление после родов",title:"Пластика тела и скульптура",subtitle:"Восстановление мышечного корсета и линий талии после беременностей и колебаний веса",leadTime:"Базовое восстановление: 2–3 недели",anesthesia:"Комбинированная анестезия + стационар ИПХиК",layerFocus:"Апоневроз прямых мышц / ультразвук VASER",procedures:[{name:"Абдоминопластика с ушиванием диастаза",tag:"Плоский живот",summary:"Сведение разошедшихся прямых мышц живота во внутренний корсет, низкий шов под бельём и естественная форма пупка с мягкой ложбинкой выше него.",rehab:"3–4 недели в бандаже"},{name:"Ультразвуковая липоскульптура VASER",tag:"Точёная талия",summary:"Бережное удаление плотных жировых ловушек (бока, талия, спина, подбородок) через проколы 3 мм с выраженным сокращением кожи.",rehab:"7–12 дней до активного графика"}]},{id:"recon",code:"04 · Рубцы и реконструкция",title:"Реконструктивная и рубцовая хирургия",subtitle:"Научная база онкореконструкции Сеченовского университета и микрохирургическая пластика шрамов",leadTime:"Индивидуальный протокол ИПХиК",anesthesia:"Местная / общая по показаниям",layerFocus:"Послойная разгрузка дермы нитью 9–0 · Z/W-пластика",procedures:[{name:"Микрохирургическая ревизия старых рубцов",tag:"Нить 9–0 + CO₂",summary:"Иссечение грубых послеоперационных или травматических шрамов со снятием поверхностного натяжения кожи под увеличением.",rehab:"Амбулаторно · контроль до 6 мес"},{name:"Щадящая реконструкция молочной железы",tag:"Доклад IAM Dubai",summary:"Восстановление симметрии, мягкости тканей и естественного силуэта после онкологических этапов и травм.",rehab:"Персональное ведение 24/7"}]}],V=[{id:"sci-1",journal:"PRS · Plastic & Reconstructive Surgery",tag:"Метаанализ · 47 работ",year:"2025–2026",title:"Deep Plane vs. High Lateral SMAS: долгосрочная стабильность овала и безопасность",doctorNote:"Глубокая работа со связочным каркасом даёт живую мимику без перетянутой кожи у уха, но требует обязательной работы в оптическом увеличении.",category:"face"},{id:"sci-2",journal:"IAM DUBAI · Доклад Л. А. Биячуевой",tag:"Спикер конгресса",year:"2025",title:"Functional Gentle Breast Reconstruction: щадящие протоколы сохранения тканей",doctorNote:"Качество реконструкции оценивается не только стоя на фото, но и по мягкости тканей и комфорту женщины через 5 лет.",category:"recon"},{id:"sci-3",journal:"Euromed Beauty · Доклад спикера",tag:"Эндоскопия",year:"2025",title:"Трансаксиллярная маммопластика: контроль нижнего полюса без разреза на груди",doctorNote:"С видеоэндоскопом точность формирования складки через подмышку равна прямому доступу — но на декольте и под грудью остаётся абсолютно чистая кожа.",category:"breast"},{id:"sci-4",journal:"Aesthetic Surgery Journal",tag:"Липофилинг",year:"2026",title:"Закрытая подготовка микрографтов и выживаемость собственной жировой ткани",doctorNote:"Системы закрытого переноса Tulip без контакта с воздухом дают мягкое приживление в зоне висков и скул без отёчности филлеров.",category:"face"}];function X(){const i=document.getElementById("golden-grid-canvas");if(!i)return;const e=i.getContext("2d");let a=0,t=0,s=.62,n=.38,u=.62,l=.38;function g(){const p=i.parentElement.getBoundingClientRect(),o=Math.min(window.devicePixelRatio||1,2);a=p.width,t=p.height,i.width=a*o,i.height=t*o,e.setTransform(o,0,0,o,0,0)}window.addEventListener("resize",g),g();const y=i.parentElement;y.addEventListener("mousemove",p=>{const o=y.getBoundingClientRect();u=(p.clientX-o.left)/o.width,l=(p.clientY-o.top)/o.height});function d(){s+=(u-s)*.05,n+=(l-n)*.05,e.clearRect(0,0,a,t);const p=a*.618,o=t*.382,c=p+(s-.5)*44,m=o+(n-.5)*32;e.strokeStyle="rgba(150, 111, 66, 0.14)",e.lineWidth=1,e.beginPath(),e.moveTo(c,0),e.lineTo(c,t),e.moveTo(0,m),e.lineTo(a,m),e.stroke(),[74,120,194,314].forEach((x,S)=>{e.beginPath(),e.strokeStyle=S%2===0?"rgba(150, 111, 66, 0.13)":"rgba(21, 23, 25, 0.06)",e.arc(c,m,x,0,Math.PI*2),e.stroke()}),e.strokeStyle="rgba(21, 23, 25, 0.14)";for(let x=40;x<t;x+=36)e.beginPath(),e.moveTo(c-4,x),e.lineTo(c+4,x),e.stroke();requestAnimationFrame(d)}requestAnimationFrame(d)}const T=[{id:"real-01",category:"eyes",categoryLabel:"Веки и взгляд",code:"КЕЙС #LB-104",patientMeta:"Елена, 47 лет · главный бухгалтер",timeframe:"Через 3 месяца",title:"Круговая жиросохраняющая блефаропластика (верхние веки + грыжи нижних)",request:"«Тяжёлые веки буквально лежали на ресницах, а мешки под глазами не уходили ни от патчей, ни от косметолога»",solution:"Иссечение избыточного кожного капюшона верхнего века в естественной складке + трансконъюнктивальное перераспределение грыжевых пакетов снизу без наружного разреза. Шов 9–0.",beforeImg:"./assets/cases/real01_before.jpg",afterImg:"./assets/cases/real01_after.jpg",metrics:[{label:"Операция",value:"1 час 10 мин"},{label:"Снятие нитей",value:"На 6-й день"},{label:"Выход на работу",value:"Через 8 дней"}],blueprintNote:"Скрытый шов в пальпебральной складке + уплотнение орбитальной септы без эффекта «круглого глаза»"},{id:"real-02",category:"face",categoryLabel:"SMAS и шея",code:"КЕЙС #LB-308",patientMeta:"Ирина, 56 лет · руководитель",timeframe:"Через 4 месяца",title:"Глубокий SMAS-лифтинг нижней трети и платизмопластика шеи",request:"«Не хотела превращаться в натянутую маску — просто вернуть своё лицо и убрать тяжёлые брыли с провисшей шеей»",solution:"Глубокая мобилизация и вертикальная фиксация мышечно-апоневротического каркаса (SMAS) + корсетная пластика тяжей платизмы с диссектором Harmonic HD 1000i.",beforeImg:"./assets/cases/real02_before.jpg",afterImg:"./assets/cases/real02_after.jpg",metrics:[{label:"Стационар ИПХиК",value:"2 суток"},{label:"Базовый отёк",value:"14 дней"},{label:"Стойкость",value:"10–12 лет"}],blueprintNote:"Вектор фиксации глубокого каркаса 42° вверх-латерально; кожа уложена без горизонтального натяжения"},{id:"real-08",category:"body",categoryLabel:"Живот и диастаз",code:"КЕЙС #LB-412",patientMeta:"Светлана, 36 лет · мама двоих детей",timeframe:"Через 4 месяца",title:"Абдоминопластика с ушиванием диастаза 5 см и пластикой пупка",request:"«После вторых родов живот торчал вперёд и висел складкой над бельём, хотя лишнего веса почти не было»",solution:"Полная реконструкция белой линии живота (сведение прямых мышц во внутренний корсет), удаление перерастянутого кожного лоскута и формирование аккуратного естественного пупка. Шов спрятан глубоко в зоне бикини.",beforeImg:"./assets/cases/real08_before.jpg",afterImg:"./assets/cases/real08_after.jpg",metrics:[{label:"Диастаз 5 см",value:"Устранён полностью"},{label:"Стационар",value:"2–3 суток"},{label:"Рубец",value:"Под линией белья"}],blueprintNote:"Ушивание апоневроза прямых мышц по средней линии + перенос пупка без видимого внешнего кольца"},{id:"real-06",category:"breast",categoryLabel:"Грудь без рубцов",code:"КЕЙС #LB-219",patientMeta:"Анна, 31 год · восстановление после ГВ",timeframe:"Через 3 месяца",title:"Эндоскопическое увеличение груди через подмышку (0 швов на груди)",request:"«После двух лет кормления ушёл весь верхний объём, но я панически боялась шрамов под грудью»",solution:"Трансаксиллярная эндоскопическая установка анатомически соразмерных имплантатов (315 мл) через естественную складку подмышки под контролем Full HD оптики.",beforeImg:"./assets/cases/real06_before.jpg",afterImg:"./assets/cases/real06_after.jpg",metrics:[{label:"Швы на декольте",value:"0 разрезов"},{label:"Доступ 3 см",value:"В складке подмышки"},{label:"Стационар",value:"1 сутки"}],blueprintNote:"Эндоскопический туннель под видеоконтролем с коагуляцией сосудов — минимальный отёк и чистая грудь"},{id:"real-03",category:"eyes",categoryLabel:"Мужская хирургия",code:"КЕЙС #LB-274",patientMeta:"Андрей, 51 год · предприниматель",timeframe:"Через 2 месяца",title:"Мужская верхняя и нижняя блефаропластика (сохранение мужского взгляда)",request:"«Из-за отёчных мешков под глазами на переговорах все думали, что я не сплю сутками. Главное — не изменить разрез глаз»",solution:"Деликатное устранение нижних жировых грыж с укреплением септы и строго консервативная коррекция нависания сверху по мужскому низкому контуру складки.",beforeImg:"./assets/cases/real03_before.jpg",afterImg:"./assets/cases/real03_after.jpg",metrics:[{label:"Операция",value:"60 мин"},{label:"Феминизация",value:"Исключена (0%)"},{label:"В строй",value:"Через 7–9 дней"}],blueprintNote:"Мужской протокол: сохранение низкой супратарзальной складки и прямой линии нижнего века"},{id:"real-04",category:"face",categoryLabel:"Подбородок и угол шеи",code:"КЕЙС #LB-341",patientMeta:"Марина, 43 года · юрист",timeframe:"Через 3 месяца",title:"Липоскульптура подподбородочной зоны + медиальная платизмопластика",request:"«При любом наклоне головы к телефону появлялся тяжёлый второй подбородок, лицо казалось полнее, чем я есть»",solution:"Ультразвуковая эмульгация глубокой и поверхностной жировой ловушки VASER + ушивание медиальных ножек платизмы через микродоступ 2 см в подбородочной складке.",beforeImg:"./assets/cases/real04_before.jpg",afterImg:"./assets/cases/real04_after.jpg",metrics:[{label:"Микродоступ",value:"2 см под подбородком"},{label:"Повязка",value:"5–7 дней"},{label:"Эффект",value:"Точёный профиль"}],blueprintNote:"Формирование прямого шейно-подбородочного угла за счёт работы под платизмой, а не только с ПЖК"},{id:"real-07",category:"breast",categoryLabel:"Подтяжка груди",code:"КЕЙС #LB-389",patientMeta:"Наталья, 41 год · снижение веса на 14 кг",timeframe:"Через 4 месяца",title:"Мастопексия (подтяжка груди) с внутренним мышечно-фасциальным каркасом",request:"«После похудения грудь сильно опустилась и потеряла опору — хотелось поднять высоко и собрать аккуратную форму»",solution:"Вертикальная ремоделирующая мастопексия с фиксацией тканей к грудной фасции («внутренний бюстгальтер») и микрохирургическим внутрикожным швом.",beforeImg:"./assets/cases/real07_before.jpg",afterImg:"./assets/cases/real07_after.jpg",metrics:[{label:"Имплантаты",value:"Без имплантов (свои ткани)"},{label:"Стационар",value:"1 сутки ИПХиК"},{label:"Компрессия",value:"4 недели"}],blueprintNote:"Перераспределение собственного объёма в верхний полюс с разгрузкой натяжения кожи вокруг ареолы"},{id:"real-09",category:"body",categoryLabel:"Талия и бока VASER",code:"КЕЙС #LB-455",patientMeta:"Ксения, 34 года · маркетолог",timeframe:"Через 3 месяца",title:"Круговая ультразвуковая липоскульптура талии, фланков и живота VASER",request:"«Спорт убирал руки и ноги, но спасательный круг на боках и внизу живота стоял намертво с 25 лет»",solution:"Селективная ультразвуковая липосакция VASER через проколы 3 мм: бережное удаление плотных жировых ловушек на боках и спине с выраженным сокращением кожи.",beforeImg:"./assets/cases/real09_before.jpg",afterImg:"./assets/cases/real09_after.jpg",metrics:[{label:"Проколы",value:"3 мм (без разрезов)"},{label:"Изгиб талии",value:"Песочные часы"},{label:"К работе",value:"Через 5–7 дней"}],blueprintNote:"Атравматичное сохранение сосудистой сети обеспечивает ровный рельеф без бугров и провалов"},{id:"real-05",category:"eyes",categoryLabel:"Височный лифтинг + веки",code:"КЕЙС #LB-503",patientMeta:"Ольга, 38 лет · стоматолог",timeframe:"Через 2 месяца",title:"Эндоскопический височный лифтинг бровей + верхняя блефаропластика",request:"«Опущенные хвосты бровей давили на веки и создавали хмурое, строгое лицо, даже когда у меня отличное настроение»",solution:"Эндоскопическое освобождение и подъём латерального края брови через два доступа по 1,5 см в волосах + деликатная коррекция кожной складки верхнего века.",beforeImg:"./assets/cases/real05_before.jpg",afterImg:"./assets/cases/real05_after.jpg",metrics:[{label:"Разрезы виска",value:"Скрыты в волосах"},{label:"Ботокс лба",value:"Больше не нужен"},{label:"Реабилитация",value:"7–10 дней"}],blueprintNote:"Снятие тяжести латерального капюшона за счёт возврата брови на анатомический край орбиты"},{id:"real-10",category:"recon",categoryLabel:"Ревизия грубого шрама",code:"КЕЙС #LB-617",patientMeta:"Дарья, 29 лет · последствие старой травмы",timeframe:"Через 6 месяцев",title:"Иссечение гипертрофического рубца с микрохирургическим швом 9–0 и CO₂",request:"«Широкий розовый рубец со следами грубых ниток после экстренного ушивания в обычной больнице притягивал взгляды»",solution:"Полное иссечение рубцовой ткани под оптикой Carl Zeiss 16×, послойная разгрузка глубокой дермы и финальная лазерная полировка рельефа.",beforeImg:"./assets/cases/real10_before.jpg",afterImg:"./assets/cases/real10_after.jpg",metrics:[{label:"Анестезия",value:"Местная · 45 мин"},{label:"Шовный материал",value:"Мононить 9–0"},{label:"Заметность",value:"Снижена на ~90%"}],blueprintNote:"Глубокие инвертированные микрошвы полностью снимают растягивающую нагрузку с эпидермиса"}],G=[{id:"gal-1",image:"./assets/cases/real_surgical_loupes.jpg",tag:"Микрохирургия",title:"Бинокулярная оптика и микроинструмент",caption:"Ежедневная рабочая укладка для послойного сопоставления тканей без натяжения кожи."},{id:"gal-2",image:"./assets/cases/real_or_lights.jpg",tag:"Операционный блок",title:"Бестеневой свет и наркозный мониторинг",caption:"Операционные АО «ИПХиК» оснащены ламинарными потоками и контролем глубины сна BIS."},{id:"gal-3",image:"./assets/cases/real_ultrasonic_unit.jpg",tag:"Атравматичность",title:"Ультразвуковая хирургическая консоль",caption:"Точная коагуляция сосудов снижает синяки и сокращает период раннего отёка."},{id:"gal-4",image:"./assets/cases/real_ward_room.jpg",tag:"Стационар ИПХиК",title:"Спокойная палата пробуждения",caption:"Круглосуточное наблюдение дежурной бригады и личные обходы Ларисы Адильевны."},{id:"gal-5",image:"./assets/cases/gallery_suture_precision.jpg",tag:"Шов 9–0",title:"Ювелирная точность прокола",caption:"Нить тоньше человеческого волоса снимается на 5–7 сутки, не оставляя поперечных следов."},{id:"gal-6",image:"./assets/moodboard-face.jpg",tag:"Эстетический ориентир",title:"Живая мимика и естественность",caption:"Работа строится вокруг индивидуальных черт пациентки без шаблонных лиц."}];function K(i){const e=document.getElementById("results-filter-mount"),a=document.getElementById("results-sliders-mount"),t=document.getElementById("visual-stream-mount"),s=document.getElementById("image-lightbox"),n=document.getElementById("lightbox-content-slot"),u=document.getElementById("lightbox-caption"),l=document.getElementById("lightbox-close");if(!a)return;const g=document.getElementById("results-more-mount"),y=["real-01","real-02","real-06"];let d="all",p=!1,o="carousel";const c=[{id:"all",label:"Все результаты (10)"},{id:"eyes",label:"Веки и взгляд (3)"},{id:"face",label:"SMAS, шея и подбородок (2)"},{id:"breast",label:"Грудь: объём и подтяжка (2)"},{id:"body",label:"Живот, диастаз и талия (2)"},{id:"recon",label:"Шрамы и микрохирургия (1)"}];function m(v,r){!s||!n||(n.innerHTML=`<img src="${v}" alt="${r||"Просмотр"}" class="lb-single-img" />`,u&&(u.textContent=r||""),s.classList.add("open"),s.setAttribute("aria-hidden","false"))}function f(v,r,$){!s||!n||(n.innerHTML=`
      <div class="lb-pair-wrap">
        <div class="lb-pair-col">
          <span class="ba-corner-badge ba-badge-before" style="position:static; display:inline-block; margin-bottom:6px;">ДО ОПЕРАЦИИ</span>
          <img src="${v}" alt="До" />
        </div>
        <div class="lb-pair-col">
          <span class="ba-corner-badge ba-badge-after" style="position:static; display:inline-block; margin-bottom:6px;">ПОСЛЕ</span>
          <img src="${r}" alt="После" />
        </div>
      </div>
    `,u&&(u.textContent=$||""),s.classList.add("open"),s.setAttribute("aria-hidden","false"))}function x(){s&&(s.classList.remove("open"),s.setAttribute("aria-hidden","true"))}l?.addEventListener("click",x),s?.addEventListener("click",v=>{v.target===s&&x()});function S(v,r){const $=v.querySelector(".ba-diptych-view"),E=v.querySelector(".ba-stage"),_=v.querySelectorAll("[data-view-mode]"),P=v.querySelector("[data-zoom-pair]");_.forEach(L=>{L.addEventListener("click",()=>{const I=L.dataset.viewMode;_.forEach(H=>H.classList.toggle("active",H===L)),I==="curtain"?($.style.display="none",E.style.display="block"):($.style.display="grid",E.style.display="none")})}),$?.addEventListener("click",()=>{f(r.beforeImg,r.afterImg,`${r.patientMeta} — ${r.title}`)}),P?.addEventListener("click",L=>{L.stopPropagation(),f(r.beforeImg,r.afterImg,`${r.patientMeta} — ${r.title}`)});const F=v.querySelector(".ba-before-layer"),U=v.querySelector(".ba-divider-line"),Y=v.querySelector(".ba-handle-knob");let j=!1;function R(L){const I=Math.max(4,Math.min(96,L));F.style.clipPath=`inset(0 ${100-I}% 0 0)`,U.style.left=`${I}%`,Y.style.left=`${I}%`}function D(L){const I=E.getBoundingClientRect();R((L-I.left)/I.width*100)}E?.addEventListener("pointerdown",L=>{L.target.closest("button")||(j=!0,E.setPointerCapture?.(L.pointerId),D(L.clientX))}),E?.addEventListener("pointermove",L=>{j&&D(L.clientX)});const N=()=>{j=!1};E?.addEventListener("pointerup",N),E?.addEventListener("pointercancel",N),R(50)}function w(){if(!g)return;const v=T.length-y.length;g.innerHTML=p?'<button type="button" class="btn-outline results-more-btn" id="results-collapse-btn">Свернуть до 3 историй ↑</button>':`<button type="button" class="btn-outline results-more-btn" id="results-expand-btn">Показать ещё ${v} историй ↓</button>`,g.querySelector("#results-expand-btn")?.addEventListener("click",()=>{p=!0,b()}),g.querySelector("#results-collapse-btn")?.addEventListener("click",()=>{p=!1,d="all",b(),document.getElementById("results")?.scrollIntoView({behavior:"smooth",block:"start"})})}function b(){e&&(e.style.display=p?"":"none",e.innerHTML=c.map(r=>`
          <button type="button" class="results-filter-pill ${r.id===d?"active":""}" data-f="${r.id}">
            ${r.label}
          </button>
        `).join(""),e.querySelectorAll(".results-filter-pill").forEach(r=>{r.addEventListener("click",()=>{d=r.dataset.f,b()})}));let v;p?d==="all"?v=T:v=T.filter(r=>r.category===d):v=y.map(r=>T.find($=>$.id===r)).filter(Boolean),w(),a.innerHTML=v.map(r=>`
        <article class="ba-card" data-case-id="${r.id}">
          <div class="ba-card-top">
            <div>
              <span class="mono-tag" style="display:block;">${r.code} · ${r.categoryLabel}</span>
              <span style="font-size:0.78rem; color:var(--ink-secondary); font-weight:500;">${r.patientMeta}</span>
            </div>
            <span class="ba-timeframe-chip">${r.timeframe}</span>
          </div>

          <!-- MODE A (DEFAULT): SIDE-BY-SIDE CLINICAL DIPTYCH — Instant Unmistakable Difference! -->
          <div class="ba-diptych-view" role="button" tabindex="0" aria-label="Увеличить сравнение До и После">
            <div class="ba-diptych-half">
              <img src="${r.beforeImg}" alt="До — ${r.title}" loading="lazy" />
              <span class="ba-corner-badge ba-badge-before">ДО</span>
            </div>
            <div class="ba-diptych-half">
              <img src="${r.afterImg}" alt="После — ${r.title}" loading="lazy" />
              <span class="ba-corner-badge ba-badge-after">ПОСЛЕ</span>
            </div>
          </div>

          <!-- MODE B: INTERACTIVE TOUCH SPLIT-CURTAIN -->
          <div class="ba-stage" style="display:none;">
            <img src="${r.afterImg}" alt="После — ${r.title}" class="ba-img ba-after-img" loading="lazy" />
            <div class="ba-before-layer">
              <img src="${r.beforeImg}" alt="До — ${r.title}" class="ba-img ba-before-img" loading="lazy" />
            </div>
            <span class="ba-corner-badge ba-badge-before">ДО</span>
            <span class="ba-corner-badge ba-badge-after">ПОСЛЕ</span>
            <div class="ba-divider-line"></div>
            <div class="ba-handle-knob" aria-hidden="true">‹ ›</div>
          </div>

          <!-- Ergonomic Mode Bar under Photos -->
          <div class="ba-quick-bar">
            <div class="ba-split-presets" role="group" aria-label="Формат сравнения">
              <button type="button" class="ba-mini-btn active" data-view-mode="diptych">▥ Рядом До / После</button>
              <button type="button" class="ba-mini-btn" data-view-mode="curtain">◐ Шторка</button>
            </div>
            <button type="button" class="ba-vector-btn" data-zoom-pair>
              ⤢ Крупно
            </button>
          </div>

          <div class="ba-card-body">
            <h3 class="ba-title">${r.title}</h3>
            <p class="ba-request">${r.request}</p>
            <p class="ba-solution"><strong>Протокол ИПХиК:</strong> ${r.solution}</p>

            <div class="ba-anat-note">
              <span>⌖ Анатомический акцент:</span> ${r.blueprintNote}
            </div>

            <div class="ba-metrics-strip">
              ${r.metrics.map($=>`
                <div class="ba-metric-item">
                  <small>${$.label}</small>
                  <strong>${$.value}</strong>
                </div>
              `).join("")}
            </div>

            <button type="button" class="btn-outline ba-consult-cta" data-book-case="${r.title}">
              Разобрать аналогичный случай на приёме →
            </button>
          </div>
        </article>
      `).join(""),a.querySelectorAll(".ba-card").forEach(r=>{const $=v.find(E=>E.id===r.dataset.caseId);$&&S(r,$)}),a.querySelectorAll("[data-book-case]").forEach(r=>{r.addEventListener("click",()=>{i&&i(r.dataset.bookCase)})})}function h(){if(!t)return;const v=document.getElementById("gallery-view-toggle");t.className=o==="grid"?"visual-stream-grid mode-grid":"visual-stream-grid mode-carousel",t.innerHTML=G.map(r=>`
        <figure class="stream-card" data-stream-src="${r.image}" data-stream-cap="${r.title} — ${r.caption}">
          <div class="stream-img-wrap">
            <img src="${r.image}" alt="${r.title}" loading="lazy" />
            <span class="stream-tag">${r.tag}</span>
          </div>
          <figcaption class="stream-caption">
            <strong>${r.title}</strong>
            <span>${r.caption}</span>
          </figcaption>
        </figure>
      `).join(""),t.querySelectorAll(".stream-card").forEach(r=>{r.addEventListener("click",()=>{m(r.dataset.streamSrc,r.dataset.streamCap)})}),v&&!v.dataset.bound&&(v.dataset.bound="1",v.addEventListener("click",()=>{o=o==="carousel"?"grid":"carousel",v.textContent=o==="carousel"?"Показать плиткой":"Режим свайп-ленты",h()}))}b(),h()}const C=[{id:"axis-form",stepLabel:"Шаг 1 из 4 · Характер линий",question:"Какой характер линий вам ближе в лице и силуэте?",hint:"Мы сверяем эстетические ориентиры заранее, чтобы на консультации говорить на одном визуальном языке.",options:[{id:"tectonic",title:"Чёткая опора и скульптурность",subtitle:"Собранный угол молодости, очерченные скулы, отсутствие пастозности",tag:"Чёткий каркас",image:"./assets/plate-tectonic.jpg"},{id:"fluid",title:"Мягкая пластика и плавность",subtitle:"Деликатная наполненность, плавные переходы света и мягкие черты",tag:"Мягкий контур",image:"./assets/plate-marble.png"}]},{id:"axis-visibility",stepLabel:"Шаг 2 из 4 · Степень перемен",question:"Какой результат в зеркале вы считаете идеальным?",hint:"Главный ориентир против страха выглядеть «сделанной».",options:[{id:"whisper",title:"Незаметное вмешательство",subtitle:"«Будто хорошо отдохнула в отпуске — никто не догадается о работе хирурга»",tag:"Естественность",image:"./assets/plate-sensory.jpg"},{id:"editorial",title:"Выразительное преображение",subtitle:"Заметное улучшение пропорций и силуэта с благородным акцентом",tag:"Выразительность",image:"./assets/plate-atelier.png"}]},{id:"axis-priority",stepLabel:"Шаг 3 из 4 · Что важнее на приёме",question:"Что даёт вам больше уверенности и спокойствия?",hint:"Подстроим формат очной консультации в ИПХиК под ваш запрос.",options:[{id:"optics",title:"Разбор анатомии и скрытых швов",subtitle:"Понять механику слоёв, где будет спрятан доступ и за счёт чего держится форма",tag:"Анатомия и точность",image:"./assets/cases/real_surgical_loupes.jpg"},{id:"care",title:"Спокойный план восстановления",subtitle:"Пошагово пройти каждый день реабилитации, стационар и связь с врачом 24/7",tag:"Комфорт и забота",image:"./assets/cases/real_ward_room.jpg"}]}],z=[{id:"periorbita",code:"Направление 01",title:"Веки и открытый взгляд",desc:"Нависшее верхнее веко, грыжи и мешки под глазами, уставший взгляд",recommendedMethod:"Жиросохраняющая / трансконъюнктивальная блефаропластика с микрошвом 9–0",consultDuration:"Очный осмотр в ИПХиК (45 мин) + разбор референсов и тонуса век",rehabTimeline:[{stage:"48 часов",dayLabel:"Сутки 1–2 · Покой дома",tissue:"Умеренный отёк век, тонкие телесные микрополоски в складке, выраженной боли нет.",social:"Домашний режим, прохладные компрессы, отдых без зрительной нагрузки.",doctorAction:"Прямая связь с Ларисой Адильевной 24/7."},{stage:"День 3",dayLabel:"День 3 · Осмотр №1",tissue:"Отёк начинает плавно спадать, синячки светлеют.",social:"Прогулки в солнцезащитных очках, спокойные дела дома.",doctorAction:"Первый контрольный осмотр в ИПХиК на Ольховской, 27."},{stage:"День 7",dayLabel:"День 6–7 · Снятие нитей",tissue:"Снимается тончайшая нить; остаётся лишь едва заметная розовая ниточка в глубине складки.",social:"Возвращение в офис и за руль; через пару дней можно наносить лёгкий макияж.",doctorAction:"Осмотр №2: деликатное снятие шва под бинокулярной оптикой."},{stage:"1 месяц",dayLabel:"1 месяц · Свежий родной взгляд",tissue:"Уходит основная микроотёчность, взгляд ясный и естественный.",social:"Полный возврат к спорту, бане и перелётам.",doctorAction:"Осмотр №3: фотопротокол динамики."},{stage:"6 месяцев",dayLabel:"6 месяцев · Финал",tissue:"Линия в складке полностью сливается с кожей даже при закрытых глазах.",social:"Стойкий результат на 8–12 лет.",doctorAction:"Плановый контрольный осмотр."}]},{id:"smas",code:"Направление 02",title:"Овал лица, брыли и шея",desc:"Опущение нижней трети лица, второй подбородок, неэффективность нитей и аппаратов",recommendedMethod:"Глубокий SMAS-лифтинг + платизмопластика (ультразвуковой диссектор Harmonic HD)",consultDuration:"Очный осмотр (60 мин) + оценка связочного аппарата и прежних филлеров/нитей",rehabTimeline:[{stage:"48 часов",dayLabel:"Сутки 1–2 · Палата ИПХиК",tissue:"Спокойное наблюдение в стационаре, мягкая поддерживающая повязка.",social:"Отдых в одноместной/комфортной палате под контролем врача.",doctorAction:"Ежедневные перевязки лично Ларисой Адильевной."},{stage:"День 7",dayLabel:"День 7 · Спад основного отёка",tissue:"Швы аккуратно спрятаны в естественных изгибах ушной раковины.",social:"Работа из дома, прогулки; распущенные волосы полностью закрывают зону.",doctorAction:"Осмотр №2: поэтапное снятие передних микрошвов."},{stage:"14 дней",dayLabel:"День 12–16 · Выход в люди",tissue:"Очерченный угол шеи и челюсти без натянутых уголков губ.",social:"Возвращение к встречам, офису и привычному графику.",doctorAction:"Снятие оставшихся скрытых узелков за ухом."},{stage:"3 месяца",dayLabel:"2–3 месяца · Живая мимика",tissue:"Полное восстановление чувствительности и мягкости тканей.",social:"Спорт, поездки, никаких ограничений.",doctorAction:"Контрольные осмотры в 1 и 3 месяца."},{stage:"6 месяцев",dayLabel:"6 месяцев · Итоговый контур",tissue:"Естественное омоложение на 10–12 лет.",social:"Долгосрочный стабильный результат.",doctorAction:"Финальный контрольный визит."}]},{id:"breast",code:"Направление 03",title:"Грудь: объём или подтяжка",desc:"Восстановление после кормления, увеличение через подмышку без шрамов на груди или подтяжка",recommendedMethod:"Эндоскопическая трансаксиллярная маммопластика / ремоделирующая мастопексия",consultDuration:"Очный осмотр (60 мин) + подбор анатомических параметров и примерка сайзеров",rehabTimeline:[{stage:"24 часа",dayLabel:"1 сутки · Стационар ИПХиК",tissue:"Ощущение умеренного напряжения грудных мышц как после спортзала.",social:"Сутки в палате, вечером уже можно вставать и ходить.",doctorAction:"Выписка в анатомическом компрессионном бра."},{stage:"День 7",dayLabel:"День 5–7 · Лёгкий график",tissue:"При доступе через подмышку на самой груди нет ни одного шва и пластыря.",social:"Офисная работа без подъёма тяжестей и резких махов руками.",doctorAction:"Осмотр в клинике: контроль симметрии и посадки."},{stage:"1 месяц",dayLabel:"1 месяц · Мягкий склон",tissue:"Мышца расслабляется, грудь становится мягкой и естественной.",social:"Переход на бельё без косточек, кардио на нижнюю часть тела.",doctorAction:"Осмотр №3 и расширение активности."},{stage:"6 месяцев",dayLabel:"3–6 месяцев · Полная свобода",tissue:"Окончательная естественная форма и незаметная линия в складке подмышки.",social:"Открытые платья, купальники, полноценный спорт.",doctorAction:"Плановые осмотры в 3 и 6 месяцев."}]},{id:"body",code:"Направление 04",title:"Талия, живот и диастаз",desc:"Выпирающий живот и кожная складка после родов, бока и жировые ловушки (VASER)",recommendedMethod:"Абдоминопластика с ушиванием диастаза / липоскульптура VASER",consultDuration:"Очный осмотр (60 мин) + оценка мышечного корсета и тургора кожи",rehabTimeline:[{stage:"Сутки 1–3",dayLabel:"Сутки 1–3 · Наблюдение в ИПХиК",tissue:"Защита ушитого мышечного корсета в удобном положении кровати.",social:"Спокойный отдых под присмотром медсестёр и врача.",doctorAction:"Ежедневный обход Ларисы Адильевной."},{stage:"2 недели",dayLabel:"Неделя 2 · Восстановление дома",tissue:"Уже виден новый изгиб талии, ношение мягкого послеоперационного бандажа.",social:"Удалённая работа, спокойные прогулки.",doctorAction:"Контроль тонкого шва в зоне бикини и контура пупка."},{stage:"1 месяц",dayLabel:"3–4 недели · Привычный ритм",tissue:"Прямая осанка, уходит основная отёчность.",social:"Возвращение за руль и к делам в городе.",doctorAction:"Осмотр в 1 месяц, подбор силиконового ухода за линией шва."},{stage:"3–6 мес",dayLabel:"3–6 месяцев · Плоский пресс",tissue:"Крепкая передняя брюшная стенка без вечернего выпирания.",social:"Фитнес, бассейн, открытый купальник.",doctorAction:"Контрольные встречи в 3 и 6 месяцев."}]},{id:"scars",code:"Направление 05",title:"Шрамы и реконструкция",desc:"Заметный рубец после прежней операции/травмы или деликатная реконструкция",recommendedMethod:"Микрохирургическое иссечение с разгрузкой дермы (нить 9–0) + лазерная шлифовка",consultDuration:"Очный осмотр (45 мин) + оценка натяжения тканей вокруг рубца",rehabTimeline:[{stage:"День 1",dayLabel:"День процедуры · Без госпитализации",tissue:"При локальном рубце — местная анестезия 40–50 минут, аккуратная защитная полоска.",social:"Возвращение домой сразу после процедуры.",doctorAction:"Памятка по уходу и прямая связь с хирургом."},{stage:"День 7",dayLabel:"День 5–7 · Снятие нитей",tissue:"Ровная тончайшая линия вместо широкого или втянутого рубца.",social:"Обычный ритм жизни с защитой от солнца (SPF 50).",doctorAction:"Снятие поверхностных микронитей под увеличением."},{stage:"1–6 мес",dayLabel:"1–6 месяцев · Созревание и полировка",tissue:"Линия бледнеет и сравнивается по текстуре со здоровой кожей.",social:"При показаниях — мягкая шлифовка CO₂ для идеального слияния.",doctorAction:"Контроль созревания ткани до финального результата."}]}];function Z(i,e){const a=i["axis-form"]||"tectonic",t=i["axis-visibility"]||"whisper",s=i["axis-priority"]||"optics",n=z.find(c=>c.id===e)||z[0],u={"tectonic-whisper":"Тихая структура · Естественный каркас","tectonic-editorial":"Скульптурная чёткость · Выверенный контур","fluid-whisper":"Мягкая пластика · Незаметное касание","fluid-editorial":"Гармоничный объём · Плавные линии"},l=`${a}-${t}`,g=u[l]||"Индивидуальный эстетический профиль",d=`LB-${100+(a==="tectonic"?312:548)+(t==="whisper"?127:264)+(s==="optics"?41:83)+n.code.charCodeAt(n.code.length-1)}`;return{protocolId:d,archetype:g,matchScore:t==="whisper"?"98%":"96%",zone:n,visionNote:t==="whisper"?"Приоритет — максимально бережный результат без следов пластики («свежее родное лицо и силуэт»).":"Приоритет — выразительное улучшение пропорций и контуров с сохранением анатомической гармонии.",priorityNote:s==="optics"?"На приёме подробно разберём анатомию слоёв и расположение скрытых микрошвов.":"На приёме составим спокойный пошаговый план подготовки, стационара и восстановления по дням.",summaryForDoctor:`Код ${d} | ${g} | Зона: ${n.title}`}}function W(i,e){const a=document.getElementById("calibrator-mount");if(!a)return;const t={stepIndex:0,selections:{},zoneId:null,rehabIndex:0,passport:null};function s(){const n=C.length+1,u=t.stepIndex>=n?100:Math.round((t.stepIndex+1)/n*100);if(t.stepIndex<C.length){const d=C[t.stepIndex];a.innerHTML=`
        <div class="calibrator-shell">
          <div class="calibrator-topbar">
            <div>
              <span class="mono-tag">${d.stepLabel}</span>
            </div>
            <div style="display:flex; align-items:center; gap:14px;">
              ${t.stepIndex>0?'<button type="button" class="btn-outline" id="cal-prev-btn" style="padding:6px 12px; font-size:0.74rem;">← Назад</button>':""}
              <div class="calibrator-progress-track">
                <div class="calibrator-progress-fill" style="width:${u}%"></div>
              </div>
            </div>
          </div>

          <div class="calibrator-body">
            <h3 class="calibrator-question">${d.question}</h3>
            <p class="calibrator-hint">${d.hint}</p>

            <div class="plate-pair-grid">
              ${d.options.map((o,c)=>`
                <button type="button" class="plate-choice-card ${t.selections[d.id]===o.id?"selected":""}" data-opt-id="${o.id}">
                  <div class="plate-img-wrap">
                    <img src="${o.image}" alt="${o.title}" loading="lazy" />
                    <span class="plate-tag-pill">${o.tag}</span>
                    <span class="plate-key-hint">Вариант 0${c+1}</span>
                  </div>
                  <div class="plate-content">
                    <div class="plate-title">${o.title}</div>
                    <p class="plate-sub">${o.subtitle}</p>
                  </div>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      `,a.querySelectorAll(".plate-choice-card").forEach(o=>{o.addEventListener("click",()=>{t.selections[d.id]=o.dataset.optId,t.stepIndex+=1,s()})});const p=a.querySelector("#cal-prev-btn");p&&p.addEventListener("click",()=>{t.stepIndex=Math.max(0,t.stepIndex-1),s()});return}if(t.stepIndex===C.length){a.innerHTML=`
        <div class="calibrator-shell">
          <div class="calibrator-topbar">
            <span class="mono-tag">ШАГ 04 ИЗ 04 · АНАТОМИЧЕСКИЙ ВЕКТОР</span>
            <div style="display:flex; align-items:center; gap:14px;">
              <button type="button" class="btn-outline" id="cal-prev-btn" style="padding:6px 12px; font-size:0.74rem;">← Назад</button>
              <div class="calibrator-progress-track">
                <div class="calibrator-progress-fill" style="width:92%"></div>
              </div>
            </div>
          </div>

          <div class="calibrator-body">
            <h3 class="calibrator-question">Какую зону вы планируете обсудить на консультации в первую очередь?</h3>
            <p class="calibrator-hint">Система сформирует персональный Эстетический паспорт и интерактивный календарь восстановления именно под вашу задачу.</p>

            <div class="zone-selector-grid">
              ${z.map(d=>`
                <button type="button" class="zone-option-btn" data-zone-id="${d.id}">
                  <span class="zone-code">${d.code}</span>
                  <div class="zone-title">${d.title}</div>
                  <p class="zone-desc">${d.desc}</p>
                </button>
              `).join("")}
            </div>
          </div>
        </div>
      `,a.querySelectorAll(".zone-option-btn").forEach(d=>{d.addEventListener("click",()=>{t.zoneId=d.dataset.zoneId,t.rehabIndex=0,t.passport=Z(t.selections,t.zoneId),t.stepIndex+=1,i&&i(t.passport),s()})}),a.querySelector("#cal-prev-btn")?.addEventListener("click",()=>{t.stepIndex-=1,s()});return}const l=t.passport,g=l.zone.rehabTimeline,y=g[t.rehabIndex]||g[0];a.innerHTML=`
      <div class="calibrator-shell">
        <div class="calibrator-topbar">
          <span class="mono-tag">ЭСТЕТИЧЕСКИЙ ПРОТОКОЛ СФОРМИРОВАН · POWERED BY ЭВРИТЕХ</span>
          <button type="button" class="btn-outline" id="cal-reset-btn" style="padding:6px 12px; font-size:0.74rem;">Пройти калибровку заново</button>
        </div>

        <div class="calibrator-body">
          <div class="passport-result-grid">
            <!-- Left: Aesthetic Dossier -->
            <div class="passport-dossier-card">
              <div class="passport-header-row">
                <span class="protocol-id-chip">КОД ДОСЬЕ: ${l.protocolId}</span>
                <span class="match-badge">Синхронизация видения: ${l.matchScore}</span>
              </div>

              <div class="mono-tag" style="margin-bottom:4px;">Ваш эстетический профиль</div>
              <h3 class="passport-archetype-title">${l.archetype}</h3>

              <div class="passport-row">
                <div class="passport-label">Приоритетная анатомическая зона</div>
                <div class="passport-val"><strong>${l.zone.title}</strong> — ${l.zone.recommendedMethod}</div>
              </div>

              <div class="passport-row">
                <div class="passport-label">Вектор эстетического почерка</div>
                <div class="passport-val">${l.visionNote}</div>
              </div>

              <div class="passport-row">
                <div class="passport-label">Регламент очной встречи в ИПХиК</div>
                <div class="passport-val">${l.zone.consultDuration}. ${l.priorityNote}</div>
              </div>

              <div class="passport-actions">
                <button type="button" class="btn-bronze" id="passport-book-btn">
                  Записаться с этим Паспортом →
                </button>
                <button type="button" class="btn-outline" id="passport-copy-btn">
                  Скопировать код для врача
                </button>
              </div>
            </div>

            <!-- Right: Interactive Rehab Slider -->
            <div class="rehab-interactive-box">
              <div class="mono-tag">Интерактивный прогноз восстановления</div>
              <h4 class="serif-heading" style="font-size:1.55rem; margin-top:4px;">
                Календарь реабилитации: ${l.zone.title.toLowerCase()}
              </h4>
              <p style="font-size:0.82rem; color:var(--ink-secondary); margin-top:4px;">
                Передвигайте шкалу, чтобы увидеть реальное состояние тканей, социальной активности и график 5 контрольных осмотров Ларисы Биячуевой.
              </p>

              <div class="rehab-stage-pills">
                ${g.map((d,p)=>`
                  <button type="button" class="rehab-pill-btn ${p===t.rehabIndex?"active":""}" data-r-idx="${p}">
                    ${d.stage}
                  </button>
                `).join("")}
              </div>

              <input
                type="range"
                class="rehab-slider"
                id="rehab-range-input"
                min="0"
                max="${g.length-1}"
                step="1"
                value="${t.rehabIndex}"
                aria-label="Этап реабилитации"
              />

              <div class="rehab-detail-card">
                <div class="rehab-day-heading">${y.dayLabel}</div>
                <p class="rehab-point"><strong>Ткани и ощущения:</strong> ${y.tissue}</p>
                <p class="rehab-point"><strong>Социальный ритм:</strong> ${y.social}</p>
                <p class="rehab-point" style="margin-bottom:0;"><strong>Контроль хирурга:</strong> ${y.doctorAction}</p>
              </div>
            </div>
          </div>
        </div>
      </div>
    `,a.querySelectorAll(".rehab-pill-btn").forEach(d=>{d.addEventListener("click",()=>{t.rehabIndex=Number(d.dataset.rIdx),s()})}),a.querySelector("#rehab-range-input")?.addEventListener("input",d=>{t.rehabIndex=Number(d.target.value),s()}),a.querySelector("#cal-reset-btn")?.addEventListener("click",()=>{t.stepIndex=0,t.selections={},t.zoneId=null,s()}),a.querySelector("#passport-book-btn")?.addEventListener("click",()=>{e&&e(t.passport)}),a.querySelector("#passport-copy-btn")?.addEventListener("click",async d=>{const p=d.currentTarget;try{await navigator.clipboard.writeText(t.passport.summaryForDoctor),p.textContent="✓ Скопировано в буфер",setTimeout(()=>{p.textContent="Скопировать код для врача"},2200)}catch{p.textContent=t.passport.protocolId}})}s()}function J(i){const e=document.getElementById("proc-tabs-mount"),a=document.getElementById("proc-panel-mount");if(!e||!a)return;let t=M[0].id;function s(){const n=M.find(u=>u.id===t)||M[0];e.innerHTML=M.map(u=>`
        <button type="button" class="proc-tab-btn ${u.id===t?"active":""}" data-cat-id="${u.id}">
          <span class="tab-code">${u.code}</span>
          <div class="tab-name">${u.title}</div>
        </button>
      `).join(""),a.innerHTML=`
      <div class="proc-panel-grid">
        <div class="proc-meta-box">
          <span class="mono-tag">${n.code}</span>
          <h3 class="serif-heading" style="font-size:1.45rem; margin:6px 0 10px;">${n.title}</h3>
          <p style="font-size:0.94rem; color:var(--ink-secondary); line-height:1.54;">
            ${n.subtitle}
          </p>

          <div class="proc-specs-list">
            <div class="proc-spec-row">
              <span>Уровень работы</span>
              <strong>${n.layerFocus}</strong>
            </div>
            <div class="proc-spec-row">
              <span>Анестезия</span>
              <strong>${n.anesthesia}</strong>
            </div>
            <div class="proc-spec-row">
              <span>Восстановление</span>
              <strong>${n.leadTime}</strong>
            </div>
            <div class="proc-spec-row">
              <span>Клиника</span>
              <strong>АО «ИПХиК» (Ольховская, 27)</strong>
            </div>
          </div>

          <button type="button" class="btn-primary" id="proc-consult-btn" style="margin-top:20px; width:100%; justify-content:center; min-height:48px;">
            Обсудить на консультации →
          </button>
        </div>

        <div class="proc-items-stack">
          ${n.procedures.map(u=>`
            <article class="proc-item-card">
              <div class="proc-item-top">
                <h4 class="proc-item-name">${u.name}</h4>
                <span class="proc-item-tag">${u.tag}</span>
              </div>
              <p class="proc-item-summary">${u.summary}</p>
              <div class="proc-item-footer">
                <span>⏱ ${u.rehab}</span>
                <span>5 контрольных осмотров</span>
              </div>
            </article>
          `).join("")}
        </div>
      </div>
    `,e.querySelectorAll(".proc-tab-btn").forEach(u=>{u.addEventListener("click",()=>{t=u.dataset.catId,s()})}),a.querySelector("#proc-consult-btn")?.addEventListener("click",()=>{i&&i(n.title)})}s()}const k=[{id:"sim-01",step:"Ситуация 1 из 5",badge:"45 лет · Периорбитальная зона",title:"Кожная складка верхнего века лежит на ресницах + стойкие утренние мешки снизу",story:"Пациентка дважды вводила филлер в носослёзную борозду, чтобы замаскировать мешки, но по утрам отёки стали ещё заметнее, а тени сверху утяжеляют взгляд.",options:[{id:"a",tag:"Косметология",label:"Добавить плотный филлер в скулы и курс липолитиков под глаза",isCorrect:!1,verdictTitle:"Неверно — филлер здесь усилит отёк",explanation:"При истинных грыжах и избытке кожи гиалуроновый гель притягивает воду и утяжеляет малярную зону. Здесь анатомически показана бережная блефаропластика (55 минут) с перераспределением жировых пакетов."},{id:"b",tag:"Хирургия",label:"Щадящая блефаропластика без агрессивного удаления жира",isCorrect:!0,verdictTitle:"Точно в цель · Хирургическое показание",explanation:"Когда ослаблена орбитальная перегородка и есть реальный избыток кожи века, одна 55-минутная операция закрывает вопрос на 10 лет без хронических отёков от филлеров."}]},{id:"sim-02",step:"Ситуация 2 из 5",badge:"31 год · Первые морщинки и тонус",title:"Мелкая мимическая сетка у внешних уголков глаз и залом в межбровье при улыбке",story:"Девушка 31 года пришла к хирургу с просьбой «сделать верхнюю блефаропластику заранее», хотя нависания кожи над веком и жировых грыж у неё нет.",options:[{id:"a",tag:"Косметология",label:"Отказать в операции: мягкая ботулинотерапия и уход за качеством дермы у косметолога",isCorrect:!0,verdictTitle:"Абсолютно верно · Операция здесь противопоказана!",explanation:"Честный хирург обязан отговорить от скальпеля, когда нет избытка тканей. Удаление кожи в 31 год при мимических «гусиных лапках» сделает глаз запавшим — это 100% задача деликатной косметологии."},{id:"b",tag:"Хирургия",label:"Выполнить профилактическую верхнюю блефаропластику",isCorrect:!1,verdictTitle:"Ошибка — скальпель не лечит мимические морщинки",explanation:"Хирургия убирает избыток ткани, но не выключает активную мимику круговой мышцы глаза. Раннее иссечение кожи лишь обеднит веко. Здесь грамотно справится врач-косметолог."}]},{id:"sim-03",step:"Ситуация 3 из 5",badge:"53 года · Овал лица и шея",title:"Выраженные брыли, провисание под подбородком и тяжи на шее после 3 лет нитей",story:"Пациентка ставила рассасывающиеся нити каждые 8–10 месяцев. Эффекта хватает всё меньше, а под кожей уже ощущается плотный фиброз.",options:[{id:"a",tag:"Косметология",label:"Поставить усиленный комплект нитей + филлеры в углы нижней челюсти",isCorrect:!1,verdictTitle:"Ловушка — лицо станет тяжёлым и квадратным",explanation:"При гравитационном опущении мышечного слоя (SMAS) добавление геля в челюсть лишь утяжеляет низ лица, а новые нити множат внутренние рубцы."},{id:"b",tag:"Хирургия",label:"Глубокий SMAS-лифтинг и платизмопластика шеи без натяжения кожи",isCorrect:!0,verdictTitle:"Верно · Задача глубокого каркаса",explanation:"Подъём самого слоя SMAS и сшивание краёв платизмы возвращают чёткий угол молодости на 10–12 лет при абсолютно живой естественной мимике."}]},{id:"sim-04",step:"Ситуация 4 из 5",badge:"35 лет · Текстура и тон кожи",title:"Чёткий подтянутый овал лица, но беспокоят пигментные пятна, сосуды и пористая кожа",story:"После активного солнца кожа потеряла сияние, появилась мелкая сосудистая сетка и неровный рельеф, но связки лица держат форму отлично.",options:[{id:"a",tag:"Косметология",label:"Фототерапия (BBL/IPL), работа с ретинолом и качеством эпидермиса у косметолога",isCorrect:!0,verdictTitle:"В точку · Хирург здесь не нужен!",explanation:"Скальпель перемещает ткани в пространстве, но никогда не улучшает поры, пигмент и микрососуды. Идеальный результат в таком случае даст именно курс аппаратной и уходовой косметологии."},{id:"b",tag:"Хирургия",label:"Эндоскопический лифтинг средней трети для «разглаживания пор»",isCorrect:!1,verdictTitle:"Неверно — лифтинг не меняет качество кожи",explanation:"Натягивать ткани ради сглаживания пор или пятен бессмысленно и вредно. Каждый метод должен работать строго на своём этаже тканей."}]},{id:"sim-05",step:"Ситуация 5 из 5",badge:"36 лет · Живот после двух родов",title:"При стройном весе 54 кг живот к вечеру округляется валиком (диастаз 4,5 см)",story:"Пациентка год тренируется и правильно питается, жировой прослойки почти нет, но прямые мышцы разошлись по средней линии, а вокруг пупка — дряблая складка.",options:[{id:"a",tag:"Косметология",label:"Курс ферментных липолитиков и аппаратного массажа на живот",isCorrect:!1,verdictTitle:"Бесполезно при расхождении мышц",explanation:"Сухожильный апоневроз белой линии живота растянут механически — ни один укол или массаж не сведёт разошедшиеся мышцы обратно."},{id:"b",tag:"Хирургия",label:"Реконструкция диастаза (внутренний корсет) и деликатная пластика кожи",isCorrect:!0,verdictTitle:"Верно · Анатомическое восстановление корсета",explanation:"Хирургическое ушивание диастаза возвращает талии и передней брюшной стенке естественную опору, которую невозможно накачать прессом."}]}];function Q(i){const e=document.getElementById("simulator-mount");if(!e)return;const a={idx:0,score:0,pickedId:null,finished:!1};function t(){if(a.finished){const l=a.score===5?"5 из 5 · Безупречный клинический баланс":a.score>=3?`${a.score} из 5 · Здравый взгляд на показания`:`${a.score} из 5 · Полезная калибровка ориентиров`;e.innerHTML=`
        <div class="sim-clean-card">
          <div class="sim-clean-top">
            <span class="sim-step-badge">Разбор завершён</span>
            <span class="sim-score-pill">Точность: ${a.score}/${k.length}</span>
          </div>

          <div class="sim-finish-body">
            <h3 class="sim-finish-title">${l}</h3>
            <p class="sim-finish-text">
              Главный принцип Ларисы Биячуевой: <strong>не оперировать там, где справится косметолог, и не мучить ткани уколами там, где нужна часовая микрохирургия.</strong> На очной встрече врач всегда честно скажет, пора ли в операционную или достаточно грамотного ухода.
            </p>

            <div class="sim-finish-actions">
              <button type="button" class="btn-bronze" id="sim-book-btn">
                Записаться на честный очный разбор →
              </button>
              <button type="button" class="sim-ghost-btn" id="sim-restart-btn">
                Пройти ещё раз
              </button>
            </div>
          </div>
        </div>
      `,e.querySelector("#sim-restart-btn")?.addEventListener("click",()=>{a.idx=0,a.score=0,a.pickedId=null,a.finished=!1,t()}),e.querySelector("#sim-book-btn")?.addEventListener("click",()=>{i&&i(`Очный разбор показаний (симулятор ${a.score}/5)`)});return}const s=k[a.idx],n=s.options.find(l=>l.id===a.pickedId),u=k.map((l,g)=>`<span class="sim-dot ${g<a.idx?"done":g===a.idx?"current":""}"></span>`).join("");e.innerHTML=`
      <div class="sim-clean-card">
        <div class="sim-clean-top">
          <div class="sim-dots-row">
            <span class="sim-step-badge">${s.step}</span>
            <div class="sim-dots" aria-hidden="true">${u}</div>
          </div>
          <span class="sim-age-chip">${s.badge}</span>
        </div>

        <div class="sim-clean-body">
          <h3 class="sim-clean-title">${s.title}</h3>
          <p class="sim-clean-story">${s.story}</p>

          <div class="sim-choices-grid">
            ${s.options.map(l=>{let g="";return n&&(l.isCorrect?g="is-correct":l.id===n.id?g="is-wrong":g="is-dimmed"),`
                  <button
                    type="button"
                    class="sim-choice-btn ${g}"
                    data-opt-id="${l.id}"
                    ${n?"disabled":""}
                  >
                    <span class="sim-choice-tag ${l.tag==="Косметология"?"tag-cosm":"tag-surg"}">${l.tag}</span>
                    <span class="sim-choice-text">${l.label}</span>
                  </button>
                `}).join("")}
          </div>

          ${n?`
            <div class="sim-verdict-box ${n.isCorrect?"verdict-ok":"verdict-warn"}">
              <div class="sim-verdict-head">
                ${n.isCorrect?"✓ ":"✕ "}${n.verdictTitle}
              </div>
              <p class="sim-verdict-text">${n.explanation}</p>
              <button type="button" class="btn-bronze sim-next-cta" id="sim-next-btn">
                ${a.idx+1<k.length?"Следующая ситуация →":"Посмотреть итог →"}
              </button>
            </div>
          `:""}
        </div>
      </div>
    `,e.querySelectorAll(".sim-choice-btn").forEach(l=>{l.addEventListener("click",()=>{if(a.pickedId)return;a.pickedId=l.dataset.optId,s.options.find(y=>y.id===a.pickedId)?.isCorrect&&(a.score+=1),t()})}),e.querySelector("#sim-next-btn")?.addEventListener("click",()=>{a.idx+1<k.length?(a.idx+=1,a.pickedId=null):a.finished=!0,t()})}t()}function ee(){const i=document.getElementById("booking-modal"),e=document.getElementById("booking-sheet-window"),a=document.getElementById("modal-close-btn"),t=document.getElementById("modal-passport-slot"),s=document.getElementById("priority-booking-form"),n=document.getElementById("booking-success-box"),u=document.getElementById("booking-priority-check"),l=document.getElementById("booking-submit-btn");let g="",y="Telegram";const d=document.querySelectorAll("[data-channel-pick]");d.forEach(b=>{b.addEventListener("click",()=>{y=b.dataset.channelPick,d.forEach(h=>h.classList.toggle("active",h===b))})});function p(){l&&(l.textContent=u?.checked?"Записаться · Приоритет 10 000 ₽ →":"Записаться на консультацию →")}u?.addEventListener("change",p);function o(b=null,h=!1){!i||!e||(e.style.transform="",e.style.transition="",n.style.display="none",s.style.display="block",u&&(u.checked=!!h,p()),b&&typeof b=="object"&&b.protocolId?(g=`${b.zone.title} (${b.protocolId} · ${b.archetype})`,t.innerHTML=`
        <div class="attached-passport-banner">
          ✓ Прикреплён ваш профиль <strong>${b.protocolId}</strong> (${b.zone.title})
        </div>
      `):typeof b=="string"&&b.trim()?(g=b.trim(),t.innerHTML=`
        <div class="attached-passport-banner">
          Тема: <strong>${g}</strong>
        </div>
      `):(g="",t.innerHTML=""),i.classList.add("open"),i.setAttribute("aria-hidden","false"),document.body.style.overflow="hidden")}function c(){!i||!e||(e.style.transform="",i.classList.remove("open"),i.setAttribute("aria-hidden","true"),document.body.style.overflow="")}a?.addEventListener("click",c),i?.addEventListener("click",b=>{b.target===i&&c()}),document.addEventListener("keydown",b=>{b.key==="Escape"&&c()});let m=0,f=0,x=!1,S=0;e?.addEventListener("touchstart",b=>{!b.target.closest(".sheet-drag-zone")&&e.scrollTop>2||(m=b.touches[0].clientY,f=0,S=Date.now(),x=!0)},{passive:!0}),e?.addEventListener("touchmove",b=>{if(!x)return;const h=b.touches[0].clientY-m;h>0?(b.cancelable&&b.preventDefault(),f=h,e.style.transition="none",e.style.transform=`translateY(${h}px)`):(x=!1,e.style.transform="")},{passive:!1});const w=()=>{if(!x)return;x=!1;const b=Math.max(1,Date.now()-S),h=f/b;e.style.transition="transform 0.28s cubic-bezier(0.32, 0.72, 0, 1)",f>88||f>36&&h>.55?(e.style.transform="translateY(105%)",setTimeout(c,220)):e.style.transform="translateY(0)",f=0};return e?.addEventListener("touchend",w),e?.addEventListener("touchcancel",w),s?.addEventListener("submit",b=>{b.preventDefault();const h=document.getElementById("booking-name").value.trim(),v=document.getElementById("booking-phone").value.trim(),r=!!u?.checked,$=["Запись на консультацию к д-ру Л. А. Биячуевой (ИПХиК)",`Имя: ${h}`,`Телефон: ${v} (${y})`,r?"Формат: ★ ПРИОРИТЕТНАЯ ЗАПИСЬ (10 000 ₽ — расширенные окна + подача авто туда и обратно, Москва/МО)":"Формат: Стандартная очная консультация",g?`Ориентир: ${g}`:null].filter(Boolean).join(`
`),E=encodeURIComponent($);s.style.display="none",n.style.display="block",n.innerHTML=`
      <div class="attached-passport-banner" style="margin-top:0;">
        <strong>✓ Заявка сформирована</strong><br/>
        ${r?"Координатор предложит приоритетные окна и уточнит адрес подачи автомобиля по Москве / МО.":"Координатор свяжется с вами в выбранном канале и подберёт дату приёма на ул. Ольховская, 27."}
      </div>
      <div style="display:flex; flex-direction:column; gap:10px; margin-top:14px;">
        <a href="https://wa.me/74957750102?text=${E}" target="_blank" rel="noopener noreferrer" class="btn-bronze" style="justify-content:center;">
          Отправить в 1 касание (WhatsApp) →
        </a>
        <a href="tel:${A.phoneRaw}" class="btn-outline" style="justify-content:center;">
          Позвонить в клинику: ${A.phone}
        </a>
      </div>
    `}),{open:o,close:c}}const O="heuristics.art_surgery.review.v1",B=[{id:"top",label:"1. Первый экран и позиционирование"},{id:"results",label:"2. Результаты До и После (диптихи и шторка)"},{id:"doctor",label:"3. О враче, регалии и операционная ИПХиК"},{id:"prepare",label:"4. Калибратор ожиданий и Триаж показаний"},{id:"appointment",label:"5. Шторка и форма записи на приём"}];function te(){try{const i=localStorage.getItem(O);if(!i)return{items:[],edits:{},verdicts:{},pros:"",cons:""};const e=JSON.parse(i);return{items:Array.isArray(e.items)?e.items:[],edits:e.edits&&typeof e.edits=="object"?e.edits:{},verdicts:e.verdicts&&typeof e.verdicts=="object"?e.verdicts:{},pros:e.pros||"",cons:e.cons||""}}catch{return{items:[],edits:{},verdicts:{},pros:"",cons:""}}}function q(i){try{localStorage.setItem(O,JSON.stringify(i))}catch{}}function se(){let i=te(),e=!1,t=new URLSearchParams(window.location.search).get("review")==="1"||window.location.hash==="#review";const s="h1, h2, h3, p, .stat-label, .cred-title, .cred-detail, .ba-title, .ba-request, .ba-solution";function n(){document.querySelectorAll(s).forEach((p,o)=>{if(p.closest("#larisa-site-review-root"))return;const c=`txt_${o}`;p.dataset.rvKey=c,p.dataset.rvOrig||(p.dataset.rvOrig=p.textContent.trim()),i.edits[c]&&i.edits[c].after&&(p.textContent=i.edits[c].after)})}setTimeout(n,350);const u=document.createElement("style");u.textContent=`
    .lrv-fab {
      position: fixed;
      right: 16px;
      bottom: 78px;
      z-index: 9980;
      padding: 9px 15px;
      border-radius: 999px;
      border: 1px solid rgba(12, 54, 158, 0.35);
      background: #fffdf9;
      color: #0c369e;
      font-family: system-ui, -apple-system, sans-serif;
      font-size: 12.5px;
      font-weight: 600;
      box-shadow: 0 8px 24px rgba(18, 17, 15, 0.14);
      cursor: pointer;
    }
    .lrv-drawer {
      position: fixed;
      top: 0;
      right: 0;
      bottom: 0;
      width: 368px;
      max-width: 94vw;
      z-index: 9990;
      background: #fcfbf8;
      border-left: 1px solid rgba(30,28,25,0.14);
      box-shadow: -12px 0 36px rgba(0,0,0,0.14);
      display: flex;
      flex-direction: column;
      font-family: system-ui, -apple-system, sans-serif;
      color: #1e1c19;
    }
    .lrv-drawer[hidden] { display: none !important; }
    body.lrv-inline-edit [data-rv-key] {
      outline: 1.5px dashed rgba(12, 54, 158, 0.45);
      outline-offset: 3px;
      cursor: text;
    }
    body.lrv-inline-edit [data-rv-key]:focus {
      outline: 2px solid #0c369e;
      background: rgba(12, 54, 158, 0.05);
    }
  `,document.head.appendChild(u);const l=document.createElement("div");l.id="larisa-site-review-root",document.body.appendChild(l);function g(p){e=p,document.body.classList.toggle("lrv-inline-edit",p),n(),document.querySelectorAll("[data-rv-key]").forEach(o=>{p?(o.setAttribute("contenteditable","true"),o.dataset.rvBound||(o.dataset.rvBound="1",o.addEventListener("blur",()=>{const c=o.dataset.rvKey,m=o.dataset.rvOrig||"",f=o.textContent.trim();f&&f!==m&&(i.edits[c]={before:m,after:f,updatedAt:Date.now()},q(i),d())}))):o.removeAttribute("contenteditable")})}function y(){const p=Object.values(i.edits),o=["# Рецензия и правки по сайту Art Surgery · Д-р Л. А. Биячуева",`- Дата: ${new Date().toLocaleString("ru-RU")}`,`- Заметок: ${i.items.length} · Прямых правок текста на странице: ${p.length}`,""];i.pros.trim()&&o.push(`## 👍 Общие плюсы
${i.pros.trim()}
`),i.cons.trim()&&o.push(`## ⚠️ Общие минусы / пожелания
${i.cons.trim()}
`);const c=B.filter(m=>i.verdicts[m.id]);return c.length&&(o.push("## Оценка блоков сайта"),c.forEach(m=>o.push(`- **${m.label}**: ${i.verdicts[m.id]}`)),o.push("")),p.length&&(o.push("## ✎ Текстовые правки («Было → Стало»)"),p.forEach((m,f)=>{o.push(`${f+1}. **Было:** «${m.before}»
   **Стало:** «${m.after}»`)}),o.push("")),i.items.length&&(o.push("## 💬 Комментарии (Плюсы и Минусы)"),i.items.forEach((m,f)=>{o.push(`${f+1}. [${m.kind==="plus"?"👍 Плюс":"⚠️ Минус"} · ${m.sec}] ${m.text}`)})),o.join(`
`)}function d(){const p=i.items.length+Object.keys(i.edits).length;l.innerHTML=`
      <button type="button" class="lrv-fab" id="lrv-open-btn" ${t?'style="display:none"':""}>
        ✎ Рецензия Ларисы${p?` (${p})`:""}
      </button>
      <aside class="lrv-drawer" ${t?"":"hidden"}>
        <div style="padding:12px 14px; background:#f3efe6; border-bottom:1px solid rgba(30,28,25,0.12); display:flex; justify-content:space-between; align-items:center;">
          <div>
            <div style="font-size:10px; font-weight:700; letter-spacing:0.06em; color:#0c369e;">РЕЖИМ РЕДАКТОРА · ART SURGERY</div>
            <div style="font-size:16px; font-weight:600;">Плюсы, минусы и правки (${p})</div>
          </div>
          <button type="button" id="lrv-close-btn" style="width:28px;height:28px;border-radius:50%;border:1px solid rgba(0,0,0,0.15);background:#fff;cursor:pointer;">✕</button>
        </div>

        <div style="flex:1; overflow-y:auto; padding:12px 14px; display:flex; flex-direction:column; gap:12px; font-size:12.5px;">
          <button type="button" id="lrv-toggle-inline" style="padding:9px 12px; border-radius:8px; border:1.5px solid #0c369e; background:${e?"#0c369e":"#fff"}; color:${e?"#fff":"#0c369e"}; font-weight:600; cursor:pointer;">
            ${e?"✓ Режим правки текста на странице ВКЛЮЧЁН (кликните любой абзац)":"✎ Править любой текст прямо на сайте"}
          </button>

          <div style="background:#fff; border:1px solid rgba(0,0,0,0.12); border-radius:9px; padding:10px; display:flex; flex-direction:column; gap:8px;">
            <div style="font-weight:600;">Добавить 👍 плюс или ⚠️ замечание к разделу:</div>
            <select id="lrv-sec" style="padding:6px 8px; border-radius:6px; border:1px solid rgba(0,0,0,0.18);">
              ${B.map(o=>`<option value="${o.label}">${o.label}</option>`).join("")}
            </select>
            <textarea id="lrv-note" rows="3" placeholder="Напишите, что нравится или что скорректировать…" style="padding:8px; border-radius:6px; border:1px solid rgba(0,0,0,0.18); font-family:inherit; font-size:12.5px;"></textarea>
            <div style="display:grid; grid-template-columns:1fr 1fr; gap:6px;">
              <button type="button" data-add-kind="plus" style="padding:7px; border-radius:7px; border:none; background:#157347; color:#fff; font-weight:600; cursor:pointer;">👍 Добавить в плюсы</button>
              <button type="button" data-add-kind="minus" style="padding:7px; border-radius:7px; border:none; background:#b45309; color:#fff; font-weight:600; cursor:pointer;">⚠️ Добавить замечание</button>
            </div>
          </div>

          <div style="background:#fff; border:1px solid rgba(0,0,0,0.12); border-radius:9px; padding:10px; display:flex; flex-direction:column; gap:6px;">
            <div style="font-weight:600;">Быстрая оценка блоков:</div>
            ${B.map(o=>{const c=i.verdicts[o.id]||"";return`
                <div style="display:flex; justify-content:space-between; align-items:center; gap:6px; padding:4px 0; border-bottom:1px solid rgba(0,0,0,0.06);">
                  <a href="#${o.id}" style="color:#1e1c19; text-decoration:none; font-size:11.8px;">${o.label}</a>
                  <div style="display:flex; gap:3px; flex-shrink:0;">
                    <button type="button" data-vsec="${o.id}" data-vval="✓ Ок" style="padding:2px 6px; border-radius:5px; border:1px solid rgba(0,0,0,0.15); background:${c==="✓ Ок"?"#157347":"#fff"}; color:${c==="✓ Ок"?"#fff":"#444"}; font-size:10.5px; cursor:pointer;">✓ Ок</button>
                    <button type="button" data-vsec="${o.id}" data-vval="✎ Правки" style="padding:2px 6px; border-radius:5px; border:1px solid rgba(0,0,0,0.15); background:${c==="✎ Правки"?"#b45309":"#fff"}; color:${c==="✎ Правки"?"#fff":"#444"}; font-size:10.5px; cursor:pointer;">✎ Правки</button>
                  </div>
                </div>
              `}).join("")}
          </div>

          ${Object.keys(i.edits).length?`
            <div style="font-size:11.5px;">
              <strong>Прямые правки текста (${Object.keys(i.edits).length}):</strong>
              ${Object.entries(i.edits).map(([o,c])=>`
                <div style="margin-top:5px; padding:7px; background:#fff; border-left:3px solid #0c369e; border-radius:5px;">
                  <div style="color:#777; text-decoration:line-through;">«${c.before.slice(0,90)}»</div>
                  <div>«${c.after.slice(0,120)}»</div>
                </div>
              `).join("")}
            </div>
          `:""}

          ${i.items.map((o,c)=>`
            <div style="padding:8px 10px; background:#fff; border:1px solid rgba(0,0,0,0.1); border-left:3px solid ${o.kind==="plus"?"#157347":"#b45309"}; border-radius:7px;">
              <div style="display:flex; justify-content:space-between; font-size:11px; color:#666;">
                <strong>${o.kind==="plus"?"👍 Плюс":"⚠️ Минус"} · ${o.sec}</strong>
                <button type="button" data-del-idx="${c}" style="border:none; background:none; cursor:pointer;">✕</button>
              </div>
              <div style="margin-top:3px;">${o.text}</div>
            </div>
          `).join("")}
        </div>

        <div style="padding:10px 14px; border-top:1px solid rgba(0,0,0,0.12); background:#f3efe6; display:grid; grid-template-columns:1.3fr 1fr; gap:6px;">
          <button type="button" id="lrv-copy-md" style="padding:9px; border-radius:8px; border:none; background:#0c369e; color:#fff; font-weight:600; font-size:12px; cursor:pointer;">📋 Скопировать в Telegram</button>
          <button type="button" id="lrv-dl-md" style="padding:9px; border-radius:8px; border:1px solid rgba(0,0,0,0.2); background:#fff; font-weight:600; font-size:12px; cursor:pointer;">⬇ Скачать .md</button>
        </div>
      </aside>
    `,l.querySelector("#lrv-open-btn")?.addEventListener("click",()=>{t=!0,d()}),l.querySelector("#lrv-close-btn")?.addEventListener("click",()=>{t=!1,g(!1),d()}),l.querySelector("#lrv-toggle-inline")?.addEventListener("click",()=>{g(!e),d()}),l.querySelectorAll("[data-add-kind]").forEach(o=>{o.addEventListener("click",()=>{const c=l.querySelector("#lrv-note")?.value?.trim(),m=l.querySelector("#lrv-sec")?.value||B[0].label;c&&(i.items.unshift({kind:o.dataset.addKind,sec:m,text:c,at:Date.now()}),q(i),d())})}),l.querySelectorAll("[data-vsec]").forEach(o=>{o.addEventListener("click",()=>{const c=o.dataset.vsec,m=o.dataset.vval;i.verdicts[c]=i.verdicts[c]===m?"":m,q(i),d()})}),l.querySelectorAll("[data-del-idx]").forEach(o=>{o.addEventListener("click",()=>{i.items.splice(Number(o.dataset.delIdx),1),q(i),d()})}),l.querySelector("#lrv-copy-md")?.addEventListener("click",async o=>{const c=y();try{await navigator.clipboard.writeText(c),o.target.textContent="✓ Скопировано!",setTimeout(()=>d(),1800)}catch{}}),l.querySelector("#lrv-dl-md")?.addEventListener("click",()=>{const o=y(),c=new Blob([o],{type:"text/markdown;charset=utf-8"}),m=URL.createObjectURL(c),f=document.createElement("a");f.href=m,f.download="рецензия-сайт-биячуева.md",f.click(),URL.revokeObjectURL(m)})}d()}function ae(){const i=document.getElementById("hero-stats-mount");i&&(i.innerHTML=A.stats.map(s=>`
      <div class="stat-cell">
        <div class="stat-code">${s.code}</div>
        <div class="stat-value">${s.value}</div>
        <div class="stat-label">${s.label}</div>
      </div>
    `).join(""));const e=document.getElementById("credentials-mount");e&&(e.innerHTML=A.credentials.map(s=>`
      <div class="credential-item">
        <div class="cred-year">${s.year}</div>
        <div>
          <div class="cred-title">${s.title}</div>
          <div class="cred-detail">${s.detail}</div>
        </div>
      </div>
    `).join(""));const a=document.getElementById("equipment-mount");a&&(a.innerHTML=A.equipment.map(s=>`
      <div class="equip-card">
        <div class="equip-spec">${s.spec}</div>
        <div class="equip-name">${s.name}</div>
        <p class="equip-purpose">${s.purpose}</p>
      </div>
    `).join(""));const t=document.getElementById("science-mount");t&&(t.innerHTML=V.map(s=>`
      <article class="science-card">
        <div>
          <div class="sci-meta">
            <span>${s.journal} · ${s.year}</span>
            <span class="sci-badge">${s.tag}</span>
          </div>
          <h3 class="sci-title" style="margin-top:10px;">${s.title}</h3>
        </div>
        <p class="sci-note">
          <strong>Комментарий врача:</strong> ${s.doctorNote}
        </p>
      </article>
    `).join(""))}function ie(){const i=document.querySelectorAll("[data-dock-sec]");if(!i.length||!("IntersectionObserver"in window))return;const e=new IntersectionObserver(a=>{a.forEach(t=>{if(t.isIntersecting){const s=t.target.id;i.forEach(n=>{n.classList.toggle("active",n.dataset.dockSec===s)})}})},{rootMargin:"-32% 0px -50% 0px",threshold:.05});["results","prepare"].forEach(a=>{const t=document.getElementById(a);t&&e.observe(t)})}function oe(){const i=document.querySelectorAll("[data-prep-open]"),e=document.querySelectorAll("[data-prep-panel]");if(!i.length)return;function a(t){const s=[...i].find(n=>n.dataset.prepOpen===t)?.classList.contains("active");if(i.forEach(n=>{const u=!s&&n.dataset.prepOpen===t;n.classList.toggle("active",u),n.setAttribute("aria-expanded",u?"true":"false")}),e.forEach(n=>{n.hidden=s||n.dataset.prepPanel!==t}),!s){const n=document.querySelector(`[data-prep-panel="${t}"]`);setTimeout(()=>n?.scrollIntoView({behavior:"smooth",block:"start"}),60)}}i.forEach(t=>t.addEventListener("click",()=>a(t.dataset.prepOpen)))}document.addEventListener("DOMContentLoaded",()=>{ae(),X(),ie(),oe();let i=null;const e=ee();K(a=>{e.open(i||a,!1)}),W(a=>{i=a;const t=document.getElementById("header-book-btn");t&&(t.textContent=`Запись · ${a.protocolId}`);const s=document.getElementById("mobile-dock-book-label");s&&(s.textContent=a.protocolId)},a=>{e.open(a,!1)}),J(a=>{e.open(i||a,!1)}),Q(a=>{e.open(i||a,!1)}),document.querySelectorAll("[data-open-booking]").forEach(a=>{a.addEventListener("click",()=>{e.open(i,!1)})}),document.querySelectorAll("[data-open-priority-booking]").forEach(a=>{a.addEventListener("click",()=>{e.open(i,!0)})}),se()});
