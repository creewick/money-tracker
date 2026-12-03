import type { BuiltinCategoryId } from './BuiltinCategoryId';

export const MERCHANT_RULES: readonly (readonly [RegExp, BuiltinCategoryId])[] = [
  [/wolt|glovo|dodo|yandex\.?eda|яндекс ?еда|chocofood|pizza|пицц/, 'delivery'],
  [
    /lavka|лавка|magnum|small|galmart|супермаркет|market|маркет|grocery|ritey?l|ритейл|ryadom|рядом|airba ?fresh|airbafresh|дарксто|darkstore|7-11|7-eleven|seven ?eleven|cu central|familymart|family mart|lotus/,
    'groceries',
  ],
  [
    /uniqlo|\bzara\b|h&m|bershka|lc ?waikiki|crocs|adidas|nike|puma|reserved|mango|massimo|pull ?& ?bear|stradivarius|спортмастер|sportmaster|decathlon|new ?balance/,
    'clothes',
  ],
  [
    /xiaomi|samsung|apple store|ispace|technodom|технодом|sulpak|mechta|alser|a-case|dns|белый ветер/,
    'electronics',
  ],
  [
    /beauty|бьюти|салон|barber|барбер|nail|маникюр|cosmetic|косметик|золотое яблоко|goldapple|gold apple|летуаль|letu|sephora/,
    'beauty',
  ],
  [
    /медицин|medic|медикал|клиник|clinic|стомат|dental|лор-|лаборатор|\blab\b|invitro|olymp|apteka|аптек|pharm|фарм|\bfarm|спортзал|fitness|фитнес|gym/,
    'health',
  ],
  [
    /hotel|отель|hostel|хостел|booking|airbnb|trip\.com|aviasales|air ?astana|fly ?arystan|scat|темiр жолы|темир жолы|railway|airport|аэропорт|travel/,
    'travel',
  ],
  [
    /алсеко|квитанц|коммунал|жкх|водоканал|энергосбыт|\bкск\b|\bоси\b|askona|аскона|ikea|икеа|dream home|леруа|leroy/,
    'home',
  ],
  [
    /apple\.com|notion|spotify|netflix|youtube|telegram|anthropic|openai|chatgpt|google|icloud|adobe|figma|github|patreon|istock|microsoft|dropbox|canva|yandex ?plus|kcell|beeline|tele2|activ|altel|almaplus|kazakhtelecom/,
    'subscriptions',
  ],
  [/steam|nintendo|playstation|xbox|epic games|eneba|g2a|gog\.com|battle\.net|blizzard/, 'games'],
  [
    /kinopark|cinema|kino|кино|ticketon|sxodim|disney|концерт|театр|theatre|museum|музей|shymbulak|шымбулак|аквапарк|bowling|karaoke/,
    'entertainment',
  ],
  [
    /kofe|coffee|кофе|cafe|кафе|restaurant|ресторан|burger|kfc|popeyes|starbucks|mcdonald|макдоналдс|hardee|\bpaul\b|bakery|пекарн|кулинар|cheesecake|куликовск|kulikovsk|sushi|суши|ramen|рамен|чайхан|bistro|бистро|(^|\s)бар(\s|$)|\bbar\b|\bpub\b|паб/,
    'cafe',
  ],
  [
    /yandex\.?go|яндекс ?go|uber|bolt|indriver|indrive|taxi|такси|onay|avtobus|автобус|metro|метро|parking|паркинг|qazaq oil|helios|sinooil|азс/,
    'transport',
  ],
  [
    /ozon|wildberries|kaspi magazin|lamoda|aliexpress|temu|shein|pinduoduo|etsy|miniso|tezstore|meloman|marwin|flip\.kz/,
    'shopping',
  ],
  [/fix ?price|бытов|хозтовар/, 'household'],
  [/фонд|благотвор|charity|donat/, 'charity'],
  [/цвет|flower|gift|подар/, 'gifts'],
];
