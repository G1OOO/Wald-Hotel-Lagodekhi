// Ensure Document Title
document.title = "Document";

// Full Multilingual Room Dataset
const roomsData = [
    {
        id: "standard-double",
        score: "9.5",
        size: "25 m²",
        name: {
            en: "Standard Double Room",
            ka: "სტანდარტული ორადგილიანი ოთახი",
            ru: "Стандартный двухместный номер",
            de: "Standard-Doppelzimmer",
            he: "חדר זוגי סטנדרטי"
        },
        beds: {
            en: "1 full bed",
            ka: "1 ორადგილიანი საწოლი",
            ru: "1 двуспальная кровать",
            de: "1 Doppelbett",
            he: "מיטה זוגית אחת"
        },
        description: {
            en: "Providing free toiletries and bathrobes, this double room includes a private bathroom with a walk-in shower, a bath, and a hairdryer. Features a terrace with mountain views.",
            ka: "ოთახში არის უფასო ჰიგიენური საშუალებები და ხალათები, კერძო აბაზანა საშხაპით, აბაზანითა და თმის საშრობით. აქვს ტერასა მთის ხედით.",
            ru: "Номер с бесплатными туалетно-косметическими принадлежностями, халатами и собственной ванной комнатой с душем, ванной и феном. Есть терраса с видом на горы.",
            de: "Kostenlose Pflegeprodukte und Bademäntel. Eigenes Bad mit begehbarer Dusche, Badewanne und Haartrockner. Terrasse mit Bergblick.",
            he: "כולל מוצרי טיפוח וחלוקי רחצה חינם, חדר רחצה פרטי עם מקלחת, אמבטיה ומייבש שיער. כולל מרפסת עם נוף להרים."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Toilet", "Slippers", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ტუალეტი", "ჩუსტები", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Туалет", "Тапочки", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "WC", "Hausschuhe", "Haartrockner"],
            he: ["אמבטיה", "מוצרי טיפוח חינם", "מקלחת", "חלוק רחצה", "שירותים", "נעלי בית", "מייבש שיער"]
        },
        facilities: {
            en: ["Desk", "Flat-screen TV", "Wake-up service", "Outdoor furniture", "Barbecue", "Refrigerator", "Tea/Coffee maker", "Mosquito net"],
            ka: ["სამუშაო მაგიდა", "ტელევიზორი", "მაღვიძარა მომსახურება", "ეზოს ავეჯი", "ბარბექიუ", "მაცივარი", "ჩაი/ყავის აპარატი", "მწერებისგან დამცავი ბადე"],
            ru: ["Рабочий стол", "Телевизор", "Услуга «будильник»", "Садовая мебель", "Барбекю", "Холодильник", "Чайник/Кофеварка", "Москитная сетка"],
            de: ["Schreibtisch", "Flachbild-TV", "Weckdienst", "Outdoor-Möbel", "Grill", "Kühlschrank", "Kaffee-/Teezubereiter", "Fliegengitter"],
            he: ["שולחן כתיבה", "טלוויזיה במסך שטוח", "שירות יקיצה", "ריהוט גן", "ציוד למנגל", "מקרר", "ערכת תה/קפה", "רשת נגד יתושים"]
        }
    },
    {
        id: "superior-double",
        score: "9.5",
        size: "23 m²",
        name: {
            en: "Superior Double Room",
            ka: "სუპერიორ ორადგილიანი ოთახი",
            ru: "Номер Superior с 1 кроватью",
            de: "Superior-Doppelzimmer",
            he: "חדר זוגי סופריור"
        },
        beds: {
            en: "1 king bed",
            ka: "1 დიდი საწოლი (King)",
            ru: "1 большая кровать King-size",
            de: "1 Kingsize-Bett",
            he: "מיטת קינג סייז אחת"
        },
        description: {
            en: "This double room features a pool with a view. Includes a private bathroom with walk-in shower and bath, flat-screen TV, and tea/coffee maker.",
            ka: "ამ ოთახს აქვს აუზი ხედით. მოიცავს კერძო აბაზანას საშხაპით, ტელევიზორსა და ჩაის/ყავის აპარატს.",
            ru: "Номер с бассейном с видом. Включает собственную ванную комнату с душем и ванной, телевизор и чайник.",
            de: "Dieses Doppelzimmer bietet einen Pool mit Aussicht, ein eigenes Bad mit Dusche und Badewanne, Flachbild-TV sowie Tee-/Kaffeezubereiter.",
            he: "חדר זוגי הכולל בריכה עם נוף, חדר רחצה פרטי עם מקלחת ואמבטיה, טלוויזיה במסך שטוח וערכת תה/קפה."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Slippers", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ჩუსტები", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Тапочки", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Hausschuhe", "Haartrockner"],
            he: ["אמבטיה", "מוצרי טיפוח חינם", "מקלחת", "חלוק רחצה", "נעלי בית", "מייבש שיער"]
        },
        facilities: {
            en: ["Desk", "Extra long beds", "Outdoor furniture", "Barbecue", "Refrigerator", "Mosquito net"],
            ka: ["სამუშაო მაგიდა", "გრძელი საწოლები", "ეზოს ავეჯი", "ბარბექიუ", "მაცივარი", "მწერებისგან დამცავი ბადე"],
            ru: ["Рабочий стол", "Удлиненные кровати", "Садовая мебель", "Барбекю", "Холодильник", "Москитная сетка"],
            de: ["Schreibtisch", "Überlange Betten", "Outdoor-Möbel", "Grill", "Kühlschrank", "Fliegengitter"],
            he: ["שולחן כתיבה", "מיטות ארוכות במיוחד", "ריהוט גן", "ציוד למנגל", "מקרר", "רשת נגד יתושים"]
        }
    },
    {
        id: "superior-twin",
        score: "9.5",
        size: "23 m²",
        name: {
            en: "Superior Twin Room",
            ka: "სუპერიორ ორადგილიანი ოთახი (ცალკე საწოლებით)",
            ru: "Номер Superior с 2 отдельными кроватями",
            de: "Superior-Zweibettzimmer",
            he: "חדר סופრიור טווין"
        },
        beds: {
            en: "2 twin beds",
            ka: "2 ცალკეული საწოლი",
            ru: "2 односпальные кровати",
            de: "2 Einzelbetten",
            he: "2 מיטות יחיד"
        },
        description: {
            en: "Features a pool with a view, private bathroom with walk-in shower and bath, flat-screen TV, seating area, and wardrobe.",
            ka: "აუზი ხედით, კერძო აბაზანა საშხაპით, ტელევიზორი, დასასვენებელი კუთხე და კარადები.",
            ru: "Номер с бассейном с видом, ванной комнатой с душем, телевизором, гостиным уголком и шкафом.",
            de: "Pool mit Aussicht, eigenes Badezimmer mit Dusche und Badewanne, Flachbild-TV, Sitzbereich und Kleiderschrank.",
            he: "בריכה עם נוף, חדר רחצה פרטי עם מקלחת ואמבטיה, טלוויזיה במסך שטוח, פינת ישיבה וארון."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Slippers", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ჩუსტები", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Тапочки", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Hausschuhe", "Haartrockner"],
            he: ["אמבטיה", "מוצრი טיפוח חינם", "מקלחת", "חלוק רחצה", "נעלי בית", "מייבש שיער"]
        },
        facilities: {
            en: ["Desk", "Extra long beds", "Outdoor furniture", "Tea/Coffee maker", "Barbecue", "Mosquito net"],
            ka: ["სამუშაო მაგიდა", "გრძელი საწოლები", "ეზოს ავეჯი", "ჩაი/ყავის აპარატი", "ბარბექიუ", "მწერებისგან დამცავი ბადე"],
            ru: ["Рабочий стол", "Удлиненные кровати", "Садовая мебель", "Чайник/Кофеварка", "Барбекю", "Москитная сетка"],
            de: ["Schreibtisch", "Überlange Betten", "Outdoor-Möbel", "Kaffee-/Teezubereiter", "Grill", "Fliegengitter"],
            he: ["שולחן כתיבה", "מיטות ארוכות במיוחד", "ריהוט גן", "ערכת תה/קפה", "ציוד למנגל", "רשת נגד יתושים"]
        }
    },
    {
        id: "junior-suite",
        score: "9.5",
        size: "25 m²",
        name: {
            en: "Junior Suite",
            ka: "ჯუნიორ ლუქსი",
            ru: "Люкс Полулюкс",
            de: "Junior Suite",
            he: "ג'וניור סוויטה"
        },
        beds: {
            en: "1 full bed",
            ka: "1 ორადგილიანი საწოლი",
            ru: "1 двуспальная кровать",
            de: "1 Doppelbett",
            he: "מיטה זוגית אחת"
        },
        description: {
            en: "This suite's standout feature is the hot tub. Features 1 bedroom, terrace with mountain views, flat-screen TV, and tea/coffee maker.",
            ka: "ლუქსის მთავარი ღირსებაა ჯაკუზი. მოიცავს 1 საძინებელს, ტერასას მთის ხედით, ტელევიზორს და ჩაის/ყავის აპარატს.",
            ru: "Главная особенность люкса — гидромассажная ванна. Включает 1 спальню, террасу с видом на горы и чайник.",
            de: "Das Highlights dieser Suite ist der Whirlpool. Bietet 1 Schlafzimmer, eine Terrasse mit Bergblick und TV.",
            he: "המאפיין הבולט של סוויטה זו הוא הג'קוזי. כוללת חדר שינה אחד, מרפסת עם נוף להרים וערכת תה/קפה."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Bidet", "Spa tub", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ბიდე", "ჯაკუზი", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Биде", "Джакузи", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Bidet", "Whirlpool", "Haartrockner"],
            he: ["אמבטיה", "מוצრი טיפוח חינם", "מקלחת", "חלוק רחצה", "בידה", "ג'קוזי", "מייבש שיער"]
        },
        facilities: {
            en: ["Hot tub", "Desk", "Wake-up service", "Outdoor furniture", "Barbecue", "Refrigerator"],
            ka: ["ჯაკუზი", "სამუშაო მაგიდა", "მაღვიძარა მომსახურება", "ეზოს ავეჯი", "ბარბექიუ", "მაცივარი"],
            ru: ["Джакузи", "Рабочий стол", "Услуга «будильник»", "Садовая мебель", "Барбекю", "Холодильник"],
            de: ["Whirlpool", "Schreibtisch", "Weckdienst", "Outdoor-Möbel", "Grill", "Kühlschrank"],
            he: ["ג'קוזי", "שולחן כתיבה", "שירות יקיצה", "ריהוט גן", "ציוד למנגל", "מקרר"]
        }
    },
    {
        id: "superior-triple",
        score: "9.5",
        size: "27 m²",
        name: {
            en: "Superior Triple Room",
            ka: "სუპერიორ სამადგილიანი ოთახი",
            ru: "Трехместный номер Superior",
            de: "Superior-Dreibettzimmer",
            he: "חדר טריפל סופრიור"
        },
        beds: {
            en: "3 twin beds",
            ka: "3 ცალკეული საწოლი",
            ru: "3 односпальные кровати",
            de: "3 Einzelbetten",
            he: "3 מיטות יחיד"
        },
        description: {
            en: "Includes private bathroom with walk-in shower, bath, and hairdryer. Offers flat-screen TV, tea and coffee maker, seating area, and garden views.",
            ka: "მოიცავს კერძო აბაზანას საშხაპით, აბაზანითა და ფენით. აქვს ტელევიზორი, ჩაის/ყავის აპარატი და ბაღის ხედი.",
            ru: "Собственная ванная комната с душем и феном. Телевизор, чайник/кофеварка и вид на сад.",
            de: "Eigenes Bad mit Dusche, Badewanne und Föhn. Bietet Flachbild-TV, Tee-/Kaffeezubereiter und Gartenblick.",
            he: "חדר רחצה פרטי עם מקלחת, אמבטיה ומייבש שיער. טלוויזיה, ערכת תה/קפה, פינת ישיבה ונוף לגינה."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Slippers", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ჩუსტები", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Тапочки", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Hausschuhe", "Haartrockner"],
            he: ["אמבטיה", "מוצრი טיפוח חינם", "מקלחת", "חלוק רחצה", "נעלי בית", "מייבש שיער"]
        },
        facilities: {
            en: ["Desk", "Extra long beds", "Ironing facilities", "Barbecue", "Refrigerator"],
            ka: ["სამუშაო მაგიდა", "გრძელი საწოლები", "უთო", "ბარბექიუ", "მაცივარი"],
            ru: ["Рабочий стол", "Удлиненные кровати", "Гладильные принадлежности", "Барбекю", "Холодильник"],
            de: ["Schreibtisch", "Überlange Betten", "Bügelmöglichkeiten", "Grill", "Kühlschrank"],
            he: ["שולחן כתיבה", "מיטות ארוכות במיוחד", "ציוד גיהוץ", "ציוד למנגל", "מקרר"]
        }
    },
    {
        id: "superior-suite",
        score: "9.5",
        size: "35 m²",
        name: {
            en: "Superior Suite",
            ka: "სუპერიორ ლუქსი",
            ru: "Люкс Superior",
            de: "Superior Suite",
            he: "סוויטת סופრიור"
        },
        beds: {
            en: "1 king bed + 2 sofa beds",
            ka: "1 დიდი საწოლი + 2 გასაშლელი დივანი",
            ru: "1 кровать King-size + 2 диван-кровати",
            de: "1 Kingsize-Bett + 2 Schlafsofas",
            he: "מיטת קינג סייז + 2 ספות נפתחות"
        },
        description: {
            en: "Features a pool with a view, hot tub, and spa bath. Includes 1 living room, 1 separate bedroom, and 1 bathroom. Terrace with garden views.",
            ka: "აუზი ხედით, ჯაკუზი და სპა აბაზანა. მოიცავს 1 მისაღებ ოთახს, 1 ცალკე საძინებელს და 1 აბაზანას. ტერასა ბაღის ხედით.",
            ru: "Бассейн с видом, джакузи и спа-ванна. Включает 1 гостиную, 1 отдельную спальню и 1 ванную комнату. Терраса с видом на сад.",
            de: "Bietet Pool mit Aussicht, Whirlpool und Wellnessbad. Enthält 1 Wohnzimmer, 1 separates Schlafzimmer und 1 Bad.",
            he: "בריכה עם נוף, ג'קוזי ואמבט ספא. כוללת סלון אחד, חדר שינה נפרד וחדר רחצה. מרפסת עם נוף לגינה."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Bidet", "Spa tub", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ბიდე", "ჯაკუზი", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Биде", "Джакузи", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Bidet", "Whirlpool", "Haartrockner"],
            he: ["אמבטיה", "מוצრი טיפוח חינם", "מקלחת", "חלוק רחצה", "בידה", "ג'קוזי", "מייבש שיער"]
        },
        facilities: {
            en: ["Hot tub", "Sofa bed", "Extra long beds", "Outdoor furniture", "Barbecue"],
            ka: ["ჯაკუზი", "გასაშლელი დივანი", "გრძელი საწოლები", "ეზოს ავეჯი", "ბარბექიუ"],
            ru: ["Джакузи", "Диван-кровать", "Удлиненные кровати", "Садовая мебель", "Барбекю"],
            de: ["Whirlpool", "Schlafsofa", "Überlange Betten", "Outdoor-Möbel", "Grill"],
            he: ["ג'קוזי", "ספה נפתחת", "מיטות ארוכות במיוחד", "ריהוט גן", "ציוד למנגל"]
        }
    },
    {
        id: "deluxe-family",
        score: "9.5",
        size: "40 m²",
        name: {
            en: "Deluxe Family Suite",
            ka: "დელუქს საოჯახო ლუქსი",
            ru: "Семейный люкс Deluxe",
            de: "Deluxe Familien-Suite",
            he: "סוויטת דלוקס משפחתית"
        },
        beds: {
            en: "2 twin beds + 1 king bed + 1 sofa bed",
            ka: "2 ცალკეული საწოლი + 1 დიდი საწოლი + 1 დივანი",
            ru: "2 односпальные + 1 King-size + 1 диван-кровать",
            de: "2 Einzelbetten + 1 Kingsize-Bett + 1 Schlafsofa",
            he: "2 מיטות יחיד + מיטת קינג סייז + ספה נפתחת"
        },
        description: {
            en: "Generous family room featuring a pool with a view and hot tub. Bathroom with walk-in shower, bath, and bidet. Terrace with garden views.",
            ka: "ფართო საოჯახო ოთახი აუზითა და ჯაკუზით. აბაზანა საშხაპით, აბაზანითა და ბიდეთი. ტერასა ბაღის ხედით.",
            ru: "Просторный семейный номер с бассейном и джакузи. Ванная комната с душем, ванной и биде. Терраса с видом на сад.",
            de: "Großzügiges Familienzimmer mit Poolblick und Whirlpool. Bad mit Dusche, Wanne und Bidet. Terrasse mit Gartenblick.",
            he: "חדר משפחתי מרווח הכולל בריכה עם נוף וג'קוזי. חדר רחצה עם מקלחת, אמבטיה ובידה. מרפסת עם נוף לגינה."
        },
        bathroom: {
            en: ["Bath", "Free toiletries", "Shower", "Bathrobe", "Bidet", "Spa tub", "Hairdryer"],
            ka: ["აბაზანა", "უფასო ჰიგიენური საშუალებები", "საშხაპე", "ხალათი", "ბიდე", "ჯაკუზი", "ფენი"],
            ru: ["Ванна", "Бесплатные принадлежности", "Душ", "Халат", "Тапочки", "Фен"],
            de: ["Badewanne", "Kostenlose Pflegeprodukte", "Dusche", "Bademantel", "Bidet", "Whirlpool", "Haartrockner"],
            he: ["אמבטיה", "מוצრი טיפוח חינם", "מקלחת", "חלוק רחצה", "בידה", "ג'קוזי", "מייבש שיער"]
        },
        facilities: {
            en: ["Hot tub", "Sofa bed", "Extra long beds", "Outdoor furniture", "Barbecue", "Refrigerator"],
            ka: ["ჯაკუზი", "გასაშლელი დივანი", "გრძელი საწოლები", "ეზოს ავეჯი", "ბარბექიუ", "მაცივარი"],
            ru: ["Джакузи", "Диван-кровать", "Удлиненные кровати", "Садовая мебель", "Барбекю", "Холодильник"],
            de: ["Whirlpool", "Schlafsofa", "Überlange Betten", "Outdoor-Möbel", "Grill", "Kühlschrank"],
            he: ["ג'קוזי", "ספה נפתחת", "מיטות ארוכות במיוחד", "ריהוט גן", "ציוד למנגל", "מקרר"]
        }
    }
];

// UI Text Translations
const translations = {
    ka: {
        hotelName: "ვალდ ჰოტელ",
        hotelLocation: "ლაგოდეხი",
        heroTitle: "იპოვეთ თქვენი იდეალური ოთახი",
        heroSubtitle: "განიცადეთ კომფორტი, ფუფუნება და ბუნება ლაგოდეხში.",
        availableAcc: "ხელმისაწვდომი ნომრები",
        reserveTitle: "დაჯავშნეთ ოთახი",
        selectRoom: "აირჩიეთ ოთახი *",
        chooseRoomPlaceholder: "-- აირჩიეთ ოთახი --",
        checkIn: "შესვლის თარიღი *",
        checkOut: "გასვლის თარიღი *",
        guestCount: "სტუმრების რაოდენობა *",
        bookingFor: "ვისთვის არის ეს ჯავშანი? *",
        myself: "ჩემთვის",
        someoneElse: "სხვისთვის",
        guestName: "სტუმრის სრული სახელი *",
        guestNamePlaceholder: "შეიყვანეთ ძირითადი სტუმრის სახელი",
        fullName: "თქვენი სრული სახელი *",
        email: "ელ. ფოსტა *",
        phone: "ტელეფონის ნომერი *",
        country: "ქვეყანა *",
        countryPlaceholder: "მაგ. საქართველო",
        requests: "სპეციალური მოთხოვნები",
        requestsPlaceholder: "დამატებითი მოთხოვნები, მოსვლის დრო და ა.შ.",
        btnComplete: "ჯავშნის დასრულება",
        btnBook: "ამ ოთახის დაჯავშნა",
        btnDetails: "დეტალების ნახვა",
        bathroomTitle: "თქვენს პირად აბაზანაში:",
        facilitiesTitle: "ოთახის პირობები:",
        submitting: "იგზავნება...",
        msgSuccess: "ჯავშანი წარმატებით გაიგზავნა!",
        msgError: "შეცდომა! ჯავშნის გაგზავნა ვერ მოხერხდა."
    },
    en: {
        hotelName: "WALD HOTEL",
        hotelLocation: "LAGODEKHI",
        heroTitle: "Find Your Perfect Stay",
        heroSubtitle: "Experience comfort, luxury, and nature in Lagodekhi.",
        availableAcc: "Available Accommodations",
        reserveTitle: "Reserve Your Room",
        selectRoom: "Select Room *",
        chooseRoomPlaceholder: "-- Choose a Room --",
        checkIn: "Check-in Date *",
        checkOut: "Check-out Date *",
        guestCount: "Number of Guests *",
        bookingFor: "Who is this reservation for? *",
        myself: "Myself",
        someoneElse: "Someone else",
        guestName: "Guest Full Name *",
        guestNamePlaceholder: "Enter primary guest's full name",
        fullName: "Your Full Name *",
        email: "Email Address *",
        phone: "Phone Number *",
        country: "Country *",
        countryPlaceholder: "e.g., Georgia",
        requests: "Special Requests",
        requestsPlaceholder: "Any special requirements, arrival time, etc.",
        btnComplete: "Complete Reservation",
        btnBook: "Book This Room",
        btnDetails: "View Details",
        bathroomTitle: "In your private bathroom:",
        facilitiesTitle: "Room Facilities:",
        submitting: "Submitting...",
        msgSuccess: "Reservation sent successfully!",
        msgError: "Failed to submit reservation. Please try again."
    },
    ru: {
        hotelName: "ВАЛЬД ОТЕЛЬ",
        hotelLocation: "ЛАГОДЕХИ",
        heroTitle: "Найдите идеальный номер",
        heroSubtitle: "Испытайте комфорт, роскошь и природу в Лагодехи.",
        availableAcc: "Доступные номера",
        reserveTitle: "Забронировать номер",
        selectRoom: "Выберите номер *",
        chooseRoomPlaceholder: "-- Выберите номер --",
        checkIn: "Дата заезда *",
        checkOut: "Дата выезда *",
        guestCount: "Количество гостей *",
        bookingFor: "Для кого бронирование? *",
        myself: "Для себя",
        someoneElse: "Для другого человека",
        guestName: "Полное имя гостя *",
        guestNamePlaceholder: "Введите имя основного гостя",
        fullName: "Ваше полное имя *",
        email: "Электронная почта *",
        phone: "Номер телефона *",
        country: "Страна *",
        countryPlaceholder: "например, Грузия",
        requests: "Особые пожелания",
        requestsPlaceholder: "Дополнительные пожелания, время прибытия и т.д.",
        btnComplete: "Завершить бронирование",
        btnBook: "Забронировать номер",
        btnDetails: "Подробнее",
        bathroomTitle: "В вашей ванной комнате:",
        facilitiesTitle: "Удобства в номере:",
        submitting: "Отправка...",
        msgSuccess: "Бронирование успешно отправлено!",
        msgError: "Ошибка! Не удалось отправить бронирование."
    },
    de: {
        hotelName: "WALD HOTEL",
        hotelLocation: "LAGODEKHI",
        heroTitle: "Finden Sie Ihren perfekten Aufenthalt",
        heroSubtitle: "Erleben Sie Komfort, Luxus und Natur in Lagodekhi.",
        availableAcc: "Verfügbare Unterkünfte",
        reserveTitle: "Buchen Sie Ihr Zimmer",
        selectRoom: "Zimmer auswählen *",
        chooseRoomPlaceholder: "-- Zimmer wählen --",
        checkIn: "Anreisedatum *",
        checkOut: "Abreisedatum *",
        guestCount: "Anzahl der Gäste *",
        bookingFor: "Für wen ist diese Reservierung? *",
        myself: "Für mich",
        someoneElse: "Für jemand anderen",
        guestName: "Vollständiger Name des Gastes *",
        guestNamePlaceholder: "Name des Hauptgastes eingeben",
        fullName: "Ihr vollständiger Name *",
        email: "E-Mail-Adresse *",
        phone: "Telefonnummer *",
        country: "Land *",
        countryPlaceholder: "z. B. Deutschland",
        requests: "Besondere Wünsche",
        requestsPlaceholder: "Anforderungen, Ankunftszeit usw.",
        btnComplete: "Reservierung abschließen",
        btnBook: "Dieses Zimmer buchen",
        btnDetails: "Details anzeigen",
        bathroomTitle: "In Ihrem eigenen Badezimmer:",
        facilitiesTitle: "Zimmerausstattung:",
        submitting: "Wird gesendet...",
        msgSuccess: "Reservierung erfolgreich gesendet!",
        msgError: "Fehler! Reservierung konnte nicht gesendet werden."
    },
    he: {
        hotelName: "מלון ואלד",
        hotelLocation: "לאגודחי",
        heroTitle: "מצאו את השהייה המושלמת עבורכם",
        heroSubtitle: "חוויית נוחות, יוקרה וטבע בלאגודחי.",
        availableAcc: "חדרים זמינים",
        reserveTitle: "הזמינו חדר",
        selectRoom: "בחירת חדר *",
        chooseRoomPlaceholder: "-- בחרו חדר --",
        checkIn: "תאריך הגעה *",
        checkOut: "תאריך עזיבה *",
        guestCount: "מספר אורחים *",
        bookingFor: "עבור מי ההזמנה? *",
        myself: "עבורי",
        someoneElse: "עבור מישהו אחר",
        guestName: "שם מלא של האורח *",
        guestNamePlaceholder: "הזינו את שמו המלא של האורח הראשי",
        fullName: "השם המלא שלך *",
        email: "כתובת דוא\"ל *",
        phone: "מספר טלפון *",
        country: "מדינה *",
        countryPlaceholder: "למשל: ישראל",
        requests: "בקשות מיוחדות",
        requestsPlaceholder: "דרישות מיוחדות, זמן הגעה משוער וכו'",
        btnComplete: "השלמת ההזמנה",
        btnBook: "הזמנת חדר זה",
        btnDetails: "צפייה בפרטים",
        bathroomTitle: "בחדר הרחצה הפרטי שלך:",
        facilitiesTitle: "מתקני החדר:",
        submitting: "שולח...",
        msgSuccess: "ההזמנה נשלחה בהצלחה!",
        msgError: "שגיאה! שליחת ההזמנה נכשלה."
    }
};

let currentLang = "en";

// SVG Icon Definitions
const icons = {
    size: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>`,
    bed: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/><path d="M6 8v9"/></svg>`,
    bath: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 6 6.5 3.5a1.5 1.5 0 0 0-2.12 0 1.5 1.5 0 0 0 0 2.12L7 8"/><path d="M2 12h20"/><path d="M4 12v5a2 2 0 0 0 2 2h12a2 2 0 0 0 2-2v-5"/><path d="M6 19v2"/><path d="M18 19v2"/></svg>`,
    room: `<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="4" y="2" width="16" height="20" rx="2"/><path d="M12 12h.01"/></svg>`,
    check: `<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="#2b4c3f" stroke-width="2.5" stroke-linecap="round" stroke-linejoin="round"><polyline points="20 6 9 17 4 12"/></svg>`
};

// DOM Elements
const roomsContainer = document.getElementById("roomsContainer");
const roomSelect = document.getElementById("roomSelect");
const reservationForm = document.getElementById("reservationForm");
const bookingForRadios = document.querySelectorAll('input[name="bookingFor"]');
const otherGuestGroup = document.getElementById("otherGuestGroup");
const guestNameInput = document.getElementById("guestName");
const modal = document.getElementById("detailsModal");
const closeModal = document.getElementById("closeModal");
const modalTitle = document.getElementById("modalTitle");
const modalBody = document.getElementById("modalBody");

// Language Switcher Dropdown Elements
const languageSwitcher = document.getElementById("languageSwitcher");
const currentLangText = document.getElementById("currentLang");
const langOptions = document.querySelectorAll(".lang-option");

// Render Room Cards
function renderRooms() {
    const t = translations[currentLang];
    if (!roomsContainer) return;

    roomsContainer.innerHTML = roomsData.map(room => {
        const roomName = room.name[currentLang] || room.name.ka;
        const roomBeds = room.beds[currentLang] || room.beds.ka;
        const roomDesc = room.description[currentLang] || room.description.ka;

        return `
            <div class="room-card">
                <div class="room-image-placeholder">
                    Image Placeholder (${roomName})
                </div>
                <div class="room-details">
                    <div class="room-header">
                        <h3 class="room-title">${roomName}</h3>
                    </div>
                    <div class="room-specs">
                        <span style="display: inline-flex; align-items: center; gap: 6px;">${icons.size} ${room.size}</span>
                        <span style="display: inline-flex; align-items: center; gap: 6px;">${icons.bed} ${roomBeds}</span>
                    </div>
                    <p class="room-desc">${roomDesc}</p>
                    <div class="room-actions">
                        <button class="btn btn-primary" onclick="selectRoomForBooking('${room.id}')">${t.btnBook}</button>
                        <button class="btn btn-outline" onclick="openDetailsModal('${room.id}')">${t.btnDetails}</button>
                    </div>
                </div>
            </div>
        `;
    }).join('');
}

// Select room and scroll to form
function selectRoomForBooking(roomId) {
    if (roomSelect) {
        roomSelect.value = roomId;
    }
    if (reservationForm) {
        reservationForm.scrollIntoView({ behavior: 'smooth' });
    }
}

// Toggle "Someone else" input field
bookingForRadios.forEach(radio => {
    radio.addEventListener('change', (e) => {
        if (e.target.value === 'someone_else') {
            otherGuestGroup.classList.remove('hidden');
            guestNameInput.setAttribute('required', 'true');
        } else {
            otherGuestGroup.classList.add('hidden');
            guestNameInput.removeAttribute('required');
            guestNameInput.value = '';
        }
    });
});

// Modal Logic
function openDetailsModal(roomId) {
    const room = roomsData.find(r => r.id === roomId);
    if (!room) return;

    const t = translations[currentLang];
    const roomName = room.name[currentLang] || room.name.ka;
    const roomBeds = room.beds[currentLang] || room.beds.ka;
    const roomDesc = room.description[currentLang] || room.description.ka;
    const roomBathroom = room.bathroom[currentLang] || room.bathroom.ka;
    const roomFacilities = room.facilities[currentLang] || room.facilities.ka;

    modalTitle.textContent = roomName;
    modalBody.innerHTML = `
        <div style="display: flex; gap: 20px; margin-bottom: 16px; color: var(--text-muted); font-size: 0.95rem; font-weight: 500;">
            <span style="display: flex; align-items: center; gap: 6px;">${icons.size} <strong>${room.size}</strong></span>
            <span style="display: flex; align-items: center; gap: 6px;">${icons.bed} <strong>${roomBeds}</strong></span>
        </div>

        <p style="margin-bottom: 20px; line-height: 1.6;">${roomDesc}</p>
        
        <h4 style="display: flex; align-items: center; gap: 8px; margin-top: 20px; color: var(--primary-color); font-size: 1.05rem;">
            ${icons.bath} ${t.bathroomTitle}
        </h4>
        <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 8px; margin-top: 10px;">
            ${roomBathroom.map(item => `
                <li style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                    ${icons.check} ${item}
                </li>
            `).join('')}
        </ul>
        
        <h4 style="display: flex; align-items: center; gap: 8px; margin-top: 24px; color: var(--primary-color); font-size: 1.05rem;">
            ${icons.room} ${t.facilitiesTitle}
        </h4>
        <ul style="list-style: none; padding-left: 0; display: grid; grid-template-columns: repeat(auto-fill, minmax(180px, 1fr)); gap: 8px; margin-top: 10px;">
            ${roomFacilities.map(item => `
                <li style="display: flex; align-items: center; gap: 8px; font-size: 0.9rem;">
                    ${icons.check} ${item}
                </li>
            `).join('')}
        </ul>
    `;
    
    modal.classList.add('active');
}

if (closeModal) {
    closeModal.addEventListener('click', () => modal.classList.remove('active'));
}
window.addEventListener('click', (e) => {
    if (e.target === modal) modal.classList.remove('active');
});

// Update Interface Language
function updateInterfaceLanguage(lang) {
    currentLang = lang;
    const t = translations[lang] || translations.ka;

    document.documentElement.lang = lang;
    document.documentElement.dir = (lang === "he") ? "rtl" : "ltr";

    // Header Logo & Hero Text
    const brandName = document.querySelector('.brand-name');
    const brandLoc = document.querySelector('.brand-location');
    if (brandName) brandName.textContent = t.hotelName;
    if (brandLoc) brandLoc.textContent = t.hotelLocation;

    const heroTitle = document.querySelector('.hero-header h1');
    const heroSubtitle = document.querySelector('.hero-header p');
    if (heroTitle) heroTitle.textContent = t.heroTitle;
    if (heroSubtitle) heroSubtitle.textContent = t.heroSubtitle;

    // Section Titles
    const availableAcc = document.querySelector('.rooms-section h2');
    const reserveTitle = document.querySelector('.booking-section h2, .booking-card h2');
    if (availableAcc) availableAcc.textContent = t.availableAcc;
    if (reserveTitle) reserveTitle.textContent = t.reserveTitle;

    // Form Field Labels
    const setLabel = (selector, text) => {
        const el = document.querySelector(selector);
        if (el) el.textContent = text;
    };

    setLabel('label[for="roomSelect"]', t.selectRoom);
    setLabel('label[for="checkIn"]', t.checkIn);
    setLabel('label[for="checkOut"]', t.checkOut);
    setLabel('label[for="guestCount"]', t.guestCount);

    const bookingForLabel = document.getElementById("bookingForLabel") || document.querySelector('.booking-card .form-group:nth-of-type(4) label');
    if (bookingForLabel) bookingForLabel.textContent = t.bookingFor;

    const textMyself = document.getElementById("textMyself");
    const textSomeoneElse = document.getElementById("textSomeoneElse");
    if (textMyself) textMyself.textContent = t.myself;
    if (textSomeoneElse) textSomeoneElse.textContent = t.someoneElse;

    setLabel('label[for="guestName"]', t.guestName);
    setLabel('label[for="fullName"]', t.fullName);
    setLabel('label[for="email"]', t.email);
    setLabel('label[for="phone"]', t.phone);
    setLabel('label[for="country"]', t.country);
    setLabel('label[for="requests"]', t.requests);

    // Placeholders & Submit Button
    if (guestNameInput) guestNameInput.placeholder = t.guestNamePlaceholder;
    const countryInput = document.getElementById("country");
    const requestsInput = document.getElementById("requests");
    if (countryInput) countryInput.placeholder = t.countryPlaceholder;
    if (requestsInput) requestsInput.placeholder = t.requestsPlaceholder;

    const submitBtn = reservationForm ? reservationForm.querySelector('button[type="submit"]') : null;
    if (submitBtn) submitBtn.textContent = t.btnComplete;

    // Synchronize Custom Language Switcher Dropdown
    if (currentLangText) {
        currentLangText.textContent = lang.toUpperCase();
    }

    langOptions.forEach(option => {
        if (option.getAttribute('data-value') === lang) {
            option.classList.add('active');
        } else {
            option.classList.remove('active');
        }
    });

    // Room Select Options Sync
    if (roomSelect) {
        const selectedValue = roomSelect.value;
        roomSelect.innerHTML = `<option value="" disabled ${!selectedValue ? 'selected' : ''}>${t.chooseRoomPlaceholder}</option>` + 
            roomsData.map(room => {
                const name = room.name[currentLang] || room.name.ka;
                return `<option value="${room.id}" ${selectedValue === room.id ? 'selected' : ''}>${name} (${room.size})</option>`;
            }).join('');
    }

    // Re-render Room Cards
    renderRooms();
}

// Custom Language Switcher Event Listeners
if (languageSwitcher) {
    // Toggle dropdown
    languageSwitcher.addEventListener('click', (e) => {
        e.stopPropagation();
        languageSwitcher.classList.toggle('active');
    });

    // Option selection
    langOptions.forEach(option => {
        option.addEventListener('click', (e) => {
            e.stopPropagation();
            const selectedLang = option.getAttribute('data-value');
            updateInterfaceLanguage(selectedLang);
            languageSwitcher.classList.remove('active');
        });
    });

    // Close dropdown on outside click
    document.addEventListener('click', () => {
        languageSwitcher.classList.remove('active');
    });
}

// Form Submission via Worker Endpoint
if (reservationForm) {
    reservationForm.addEventListener('submit', async (e) => {
        e.preventDefault();

        const submitBtn = reservationForm.querySelector('button[type="submit"]');
        const originalBtnText = submitBtn ? submitBtn.textContent : '';
        const t = translations[currentLang];

        const payload = {
            roomId: roomSelect ? roomSelect.value : '',
            checkIn: document.getElementById('checkIn').value,
            checkOut: document.getElementById('checkOut').value,
            guests: document.getElementById('guestCount').value,
            bookingFor: document.querySelector('input[name="bookingFor"]:checked').value,
            guestName: guestNameInput ? (guestNameInput.value || 'N/A (Self)') : 'N/A (Self)',
            bookerName: document.getElementById('fullName').value,
            email: document.getElementById('email').value,
            phone: document.getElementById('phone').value,
            country: document.getElementById('country').value,
            requests: document.getElementById('requests').value,
            language: currentLang,
            submittedAt: new Date().toISOString()
        };

        try {
            if (submitBtn) {
                submitBtn.disabled = true;
                submitBtn.textContent = t.submitting;
            }

            const response = await fetch('https://form-api.gg-tandashvili.workers.dev', {
                method: 'POST',
                headers: {
                    'Content-Type': 'application/json'
                },
                body: JSON.stringify(payload)
            });

            if (!response.ok) {
                throw new Error(`Server status: ${response.status}`);
            }

            alert(t.msgSuccess);
            reservationForm.reset();
            if (otherGuestGroup) otherGuestGroup.classList.add('hidden');

        } catch (error) {
            console.error('Error submitting form:', error);
            alert(t.msgError);
        } finally {
            if (submitBtn) {
                submitBtn.disabled = false;
                submitBtn.textContent = originalBtnText;
            }
        }
    });
}

// Initialize default language to English
document.addEventListener('DOMContentLoaded', () => {
    updateInterfaceLanguage('en');
});