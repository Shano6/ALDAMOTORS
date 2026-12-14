/* ALDAMOTORS — battery finder: SAMPLE fitment data (v1, Dec 2026).
   This is NOT a verified catalog. Every row was written from general knowledge
   and must be checked against real stock / manufacturer data before launch.

   One row = one car generation (and engine, where it changes the battery).
     make, model     Latin names, as customers type them
     gen             generation code shown to the customer
     from, to        model years (to: null = still made)
     engine          optional, e.g. "ჰიბრიდი", "დიზელი"
     size            case standard: EN (L2…L6, LB) or JIS/US group (D23, B24, 24F, 51R…)
     dims            length × width × height, mm
     ah              [min, max] capacity that fits
     en              minimum cold-cranking current, A (EN)
     plus            "R" = plus on the right, "L" = plus on the left
                     (looking at the battery with the terminals nearest to you)
     tech            "STD" standard / SFB, "EFB" or "AGM"
     conf            "typ"   = typical fitment, fairly confident
                     "guess" = a guess, must be checked (shown to customers as such)
     note            optional Georgian note shown under the result
*/
window.ALDA_FITMENT = [
  // ---------- Toyota ----------
  {make:"Toyota", model:"Camry", gen:"XV40", from:2006, to:2011, size:"24F", dims:"273×173×229", ah:[65,75], en:600, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"Camry", gen:"XV50", from:2012, to:2017, size:"24F", dims:"273×173×229", ah:[65,75], en:600, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"Camry", gen:"XV50", from:2012, to:2017, engine:"ჰიბრიდი", size:"S46B24", dims:"238×129×227", ah:[45,45], en:330, plus:"R", tech:"AGM", conf:"guess", note:"ჰიბრიდის 12V დამხმარე აკუმულატორი საბარგულშია. საჭიროა AGM, რადგან სალონშია."},
  {make:"Toyota", model:"Camry", gen:"XV70", from:2018, to:null, size:"L3 (H6)", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},
  {make:"Toyota", model:"Corolla", gen:"E140/E150", from:2007, to:2013, size:"D23 (35)", dims:"230×173×225", ah:[55,65], en:500, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"Corolla", gen:"E170", from:2014, to:2019, size:"D23 (35)", dims:"230×173×225", ah:[55,65], en:500, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"Corolla", gen:"E210", from:2019, to:null, size:"L2 (H5)", dims:"242×175×190", ah:[60,62], en:540, plus:"R", tech:"STD", conf:"guess"},
  {make:"Toyota", model:"RAV4", gen:"XA30", from:2006, to:2012, size:"24F", dims:"273×173×229", ah:[65,75], en:600, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"RAV4", gen:"XA40", from:2013, to:2018, size:"24F", dims:"273×173×229", ah:[65,75], en:600, plus:"R", tech:"STD", conf:"typ"},
  {make:"Toyota", model:"RAV4", gen:"XA50", from:2019, to:null, size:"L3 (H6)", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"AGM", conf:"guess"},
  {make:"Toyota", model:"Prius", gen:"XW20", from:2004, to:2009, engine:"ჰიბრიდი", size:"S34B20", dims:"197×129×203", ah:[35,40], en:280, plus:"R", tech:"AGM", conf:"guess", note:"12V დამხმარე აკუმულატორი საბარგულშია. საჭიროა AGM."},
  {make:"Toyota", model:"Prius", gen:"XW30", from:2009, to:2015, engine:"ჰიბრიდი", size:"S46B24", dims:"238×129×227", ah:[45,45], en:330, plus:"R", tech:"AGM", conf:"typ", note:"12V დამხმარე აკუმულატორი საბარგულშია. საჭიროა AGM."},
  {make:"Toyota", model:"Prius", gen:"XW50", from:2016, to:2022, engine:"ჰიბრიდი", size:"LN1", dims:"207×175×190", ah:[45,50], en:400, plus:"R", tech:"AGM", conf:"guess", note:"12V დამხმარე აკუმულატორი. საჭიროა AGM."},
  {make:"Toyota", model:"Land Cruiser Prado", gen:"J150", from:2009, to:2023, size:"D31", dims:"306×173×225", ah:[80,95], en:750, plus:"R", tech:"STD", conf:"guess", note:"დიზელის ვერსიას ზოგჯერ ორი აკუმულატორი აქვს."},

  // ---------- Lexus ----------
  {make:"Lexus", model:"RX", gen:"AL10", from:2009, to:2015, size:"24F", dims:"273×173×229", ah:[70,75], en:650, plus:"R", tech:"STD", conf:"guess"},
  {make:"Lexus", model:"RX", gen:"AL20", from:2016, to:2022, size:"L4 (H7)", dims:"315×175×190", ah:[80,80], en:800, plus:"R", tech:"AGM", conf:"guess"},

  // ---------- Mercedes-Benz ----------
  {make:"Mercedes-Benz", model:"C-Class", gen:"W204", from:2007, to:2014, size:"L4", dims:"315×175×190", ah:[74,80], en:750, plus:"R", tech:"AGM", conf:"typ", note:"Start-Stop-იან ვერსიას აუცილებლად AGM სჭირდება."},
  {make:"Mercedes-Benz", model:"C-Class", gen:"W205", from:2014, to:2021, size:"L4", dims:"315×175×190", ah:[80,80], en:800, plus:"R", tech:"AGM", conf:"guess", note:"მთავარი აკუმულატორი საბარგულშია."},
  {make:"Mercedes-Benz", model:"E-Class", gen:"W211", from:2002, to:2009, size:"L5", dims:"353×175×190", ah:[95,100], en:830, plus:"R", tech:"STD", conf:"typ", note:"აკუმულატორი საბარგულშია."},
  {make:"Mercedes-Benz", model:"E-Class", gen:"W212", from:2009, to:2016, size:"L5", dims:"353×175×190", ah:[80,95], en:850, plus:"R", tech:"AGM", conf:"typ"},
  {make:"Mercedes-Benz", model:"E-Class", gen:"W213", from:2016, to:2023, size:"L5", dims:"353×175×190", ah:[92,95], en:850, plus:"R", tech:"AGM", conf:"guess"},
  {make:"Mercedes-Benz", model:"ML / GLE", gen:"W164", from:2005, to:2011, size:"L5", dims:"353×175×190", ah:[95,100], en:830, plus:"R", tech:"STD", conf:"guess"},

  // ---------- BMW ----------
  {make:"BMW", model:"3 Series", gen:"E90", from:2005, to:2012, size:"L4 / L5", dims:"315×175×190", ah:[80,90], en:800, plus:"R", tech:"AGM", conf:"typ", note:"საბარგულშია. ახალი აკუმულატორი მანქანაში უნდა „დარეგისტრირდეს“ (კოდირება)."},
  {make:"BMW", model:"3 Series", gen:"F30", from:2012, to:2019, size:"L5", dims:"353×175×190", ah:[80,90], en:800, plus:"R", tech:"AGM", conf:"typ", note:"ახალი აკუმულატორი მანქანაში უნდა „დარეგისტრირდეს“ (კოდირება)."},
  {make:"BMW", model:"5 Series", gen:"E60", from:2003, to:2010, size:"L5", dims:"353×175×190", ah:[90,90], en:800, plus:"R", tech:"AGM", conf:"typ", note:"ახალი აკუმულატორი მანქანაში უნდა „დარეგისტრირდეს“ (კოდირება)."},
  {make:"BMW", model:"5 Series", gen:"F10", from:2010, to:2017, size:"L5 / L6", dims:"353×175×190", ah:[90,105], en:850, plus:"R", tech:"AGM", conf:"typ", note:"ახალი აკუმულატორი მანქანაში უნდა „დარეგისტრირდეს“ (კოდირება)."},
  {make:"BMW", model:"X5", gen:"E70", from:2007, to:2013, size:"L5", dims:"353×175×190", ah:[90,95], en:850, plus:"R", tech:"AGM", conf:"guess"},

  // ---------- Volkswagen ----------
  {make:"Volkswagen", model:"Golf", gen:"Mk6", from:2008, to:2012, size:"L2", dims:"242×175×190", ah:[60,62], en:540, plus:"R", tech:"STD", conf:"typ"},
  {make:"Volkswagen", model:"Golf", gen:"Mk7", from:2012, to:2020, size:"L2 / L3", dims:"242×175×190", ah:[60,70], en:640, plus:"R", tech:"EFB", conf:"typ", note:"Start-Stop-ს EFB ან AGM სჭირდება."},
  {make:"Volkswagen", model:"Jetta", gen:"Mk6", from:2011, to:2018, size:"L2 (H5)", dims:"242×175×190", ah:[60,62], en:540, plus:"R", tech:"STD", conf:"typ"},
  {make:"Volkswagen", model:"Passat", gen:"B6", from:2005, to:2010, size:"L3", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"typ"},
  {make:"Volkswagen", model:"Passat", gen:"NMS (აშშ)", from:2012, to:2019, size:"L3 (H6)", dims:"278×175×190", ah:[70,72], en:680, plus:"R", tech:"STD", conf:"guess"},

  // ---------- Hyundai / Kia ----------
  {make:"Hyundai", model:"Elantra", gen:"MD", from:2011, to:2016, size:"L2", dims:"242×175×190", ah:[60,62], en:540, plus:"R", tech:"STD", conf:"guess"},
  {make:"Hyundai", model:"Sonata", gen:"YF", from:2010, to:2014, size:"L3", dims:"278×175×190", ah:[68,74], en:640, plus:"R", tech:"STD", conf:"guess"},
  {make:"Hyundai", model:"Sonata", gen:"LF", from:2015, to:2019, size:"L3", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},
  {make:"Hyundai", model:"Tucson", gen:"TL", from:2015, to:2020, size:"L3", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},
  {make:"Kia", model:"Optima", gen:"TF", from:2011, to:2015, size:"L3", dims:"278×175×190", ah:[68,74], en:640, plus:"R", tech:"STD", conf:"guess"},
  {make:"Kia", model:"Sportage", gen:"QL", from:2016, to:2021, size:"L3", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},

  // ---------- Honda ----------
  {make:"Honda", model:"Fit / Jazz", gen:"GE", from:2008, to:2014, size:"B24 (51R)", dims:"238×129×227", ah:[40,45], en:360, plus:"R", tech:"STD", conf:"typ", note:"იაპონური (მარჯვენასაჭიანი) ვერსიისთვისაც იგივეა, მაგრამ შეამოწმე ძველი აკუმულატორი."},
  {make:"Honda", model:"Fit / Jazz", gen:"GK", from:2014, to:2020, size:"B24 (51R)", dims:"238×129×227", ah:[40,45], en:360, plus:"R", tech:"STD", conf:"guess"},
  {make:"Honda", model:"Civic", gen:"FD/FA", from:2006, to:2011, size:"B24 (51R)", dims:"238×129×227", ah:[45,45], en:400, plus:"R", tech:"STD", conf:"typ"},
  {make:"Honda", model:"CR-V", gen:"RE", from:2007, to:2011, size:"D23 (35)", dims:"230×173×225", ah:[55,65], en:500, plus:"R", tech:"STD", conf:"guess"},

  // ---------- Subaru ----------
  {make:"Subaru", model:"Forester", gen:"SJ", from:2013, to:2018, size:"D23 (35)", dims:"230×173×225", ah:[55,60], en:500, plus:"R", tech:"STD", conf:"typ"},
  {make:"Subaru", model:"Outback", gen:"BS", from:2015, to:2019, size:"D23 (35)", dims:"230×173×225", ah:[55,65], en:520, plus:"R", tech:"STD", conf:"guess"},

  // ---------- Ford / Chevrolet / Opel ----------
  {make:"Ford", model:"Fusion", gen:"2-ე თაობა", from:2013, to:2020, size:"L3 (H6)", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"typ", note:"Start-Stop-იან ვერსიას AGM სჭირდება."},
  {make:"Ford", model:"Escape", gen:"3-ე თაობა", from:2013, to:2019, size:"L3 (H6)", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},
  {make:"Chevrolet", model:"Cruze", gen:"J300", from:2011, to:2016, size:"L3 (H6)", dims:"278×175×190", ah:[70,70], en:640, plus:"R", tech:"STD", conf:"typ"},
  {make:"Chevrolet", model:"Malibu", gen:"8-ე თაობა", from:2013, to:2016, size:"L3 (H6)", dims:"278×175×190", ah:[70,74], en:680, plus:"R", tech:"STD", conf:"guess"},
  {make:"Opel", model:"Astra", gen:"J", from:2009, to:2015, size:"L2 / L3", dims:"242×175×190", ah:[60,70], en:600, plus:"R", tech:"STD", conf:"typ"},

  // ---------- Mitsubishi / Lada ----------
  {make:"Mitsubishi", model:"Outlander", gen:"3-ე თაობა", from:2012, to:2021, size:"D23", dims:"230×173×225", ah:[60,65], en:520, plus:"L", tech:"STD", conf:"guess"},
  {make:"Lada", model:"2107", gen:"", from:1982, to:2012, size:"L2", dims:"242×175×190", ah:[55,62], en:480, plus:"R", tech:"STD", conf:"typ"},
  {make:"Lada", model:"Niva 4x4", gen:"", from:1977, to:null, size:"L2", dims:"242×175×190", ah:[55,62], en:480, plus:"R", tech:"STD", conf:"typ"}
];

/* Which brands to suggest for a result. SAMPLE, based only on the ranges
   the site lists today. Replace with the real stock list. */
window.ALDA_BRANDS = [
  {name:"VARTA",     tech:["STD","AGM"], ah:[40,60]},
  {name:"Povver",    tech:["STD","EFB"], ah:[44,75]},
  {name:"Mutlu",     tech:["STD"],       ah:[75,75]},
  {name:"EuroKraft", tech:["STD"],       ah:[40,100]},
  {name:"Energizer", tech:["AGM"],       ah:[70,70]},
  {name:"Maxibat",   tech:["STD"],       ah:[100,100]},
  {name:"Nord Star", tech:["STD"],       ah:[100,100]},
  {name:"American",  tech:["STD"],       ah:[100,100]}
];
