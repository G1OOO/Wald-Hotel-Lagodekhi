const navToggle = document.getElementById('nav-toggle');
const navMenu = document.getElementById('nav-menu');
const navLinks = document.querySelectorAll('.nav-link');
const toggleIcon = navToggle.querySelector('i');

navToggle.addEventListener('click', () => {
    navMenu.classList.toggle('active');
    document.body.classList.toggle('menu-open');
    
    if (navMenu.classList.contains('active')) {
        toggleIcon.classList.remove('fa-bars');
        toggleIcon.classList.add('fa-xmark');
        navToggle.style.transform = 'rotate(90deg)';
    } else {
        toggleIcon.classList.remove('fa-xmark');
        toggleIcon.classList.add('fa-bars');
        navToggle.style.transform = 'rotate(0deg)';
    }
});

navLinks.forEach(link => {
    link.addEventListener('click', () => {
        navMenu.classList.remove('active');
        document.body.classList.remove('menu-open');
        toggleIcon.classList.remove('fa-xmark');
        toggleIcon.classList.add('fa-bars');
        navToggle.style.transform = 'rotate(0deg)';
    });
});

const header = document.getElementById('header');
const sections = document.querySelectorAll('section');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }

    let current = '';
    sections.forEach(section => {
        const sectionTop = section.offsetTop;
        const sectionHeight = section.clientHeight;
        if (window.scrollY >= (sectionTop - 200)) {
            current = section.getAttribute('id');
        }
    });

    navLinks.forEach(link => {
        link.classList.remove('active');
        if (link.getAttribute('href').includes(current)) {
            link.classList.add('active');
        }
    });
});

const revealElements = document.querySelectorAll('.reveal');

const revealOnScroll = () => {
    for (let i = 0; i < revealElements.length; i++) {
        let windowHeight = window.innerHeight;
        let elementTop = revealElements[i].getBoundingClientRect().top;
        let elementVisible = 100;

        if (elementTop < windowHeight - elementVisible) {
            revealElements[i].classList.add('active');
        }
    }
};

window.addEventListener('scroll', revealOnScroll);
revealOnScroll();

let slideIndex = 0;
const slides = document.querySelectorAll('.testimonial-slide');
const dots = document.querySelectorAll('.dot');

function showSlides() {
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slideIndex++;
    if (slideIndex > slides.length) { slideIndex = 1; }
    
    slides[slideIndex - 1].classList.add('active');
    dots[slideIndex - 1].classList.add('active');
    
    setTimeout(showSlides, 6000);
}

function currentSlide(n) {
    slideIndex = n;
    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));
    
    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');
}

setTimeout(showSlides, 6000);

const translations = {
    en: {
        "nav-home": "Home",
        "nav-about": "About",
        "nav-rooms": "Rooms",
        "nav-restaurant": "Restaurant",
        "nav-amenities": "Amenities",
        "nav-gallery": "Gallery",
        "nav-location": "Location",
        "nav-contact": "Contact",
        "hero-title": "Experience Comfort in the Heart of Lagodekhi",
        "hero-desc": "Modern accommodation, authentic Georgian hospitality, and unforgettable dining surrounded by pristine nature.",
        "btn-book": "Book Your Stay",
        "btn-view-rest": "View Restaurant",
        "about-subtitle": "Welcome to Sanctuary",
        "about-title": "Where Nature Meets Premium Comfort",
        "about-p1": "Nestled beautifully near the famous gates of Lagodekhi National Park, Wald Hotel Lagodekhi offers a unique 3-star boutique experience tailored for those seeking serenity, crisp mountain air, and unmatched local hospitality.",
        "about-p2": "Our meticulously designed rooms provide a tranquil escape after a day of exploring spectacular waterfalls and forest trails. Complete your experience at our premier signature restaurant, featuring premium local wines and handcrafted authentic dishes.",
        "btn-plan": "Plan Your Visit",
        "rooms-subtitle": "Accommodations",
        "rooms-title": "Rooms & Suites",
        "room-std-title": "Standard Double Room",
        "room-std-price": "from 315 ₾ / night",
        "room-deluxe-title": "Deluxe Forest Suite",
        "room-deluxe-price": "from 420 ₾ / night",
        "feat-wifi": "Free Wi-Fi",
        "feat-ac": "Air Conditioning",
        "feat-bath": "Private Bathroom",
        "feat-beds": "Comfortable Beds",
        "feat-views": "Scenic Views",
        "feat-king": "Premium King Bed",
        "feat-balcony": "Panoramic Balcony",
        "btn-book-now": "Book Now",
        "rest-subtitle": "Gastronomy",
        "rest-title": "The Forest Restaurant",
        "menu-title": "Featured Menu",
        "dish1-name": "Royal Lobiani",
        "dish1-desc": "Traditional wood-fired bean-stuffed bread infused with Kakhetian spices.",
        "dish2-name": "Classic Shkmeruli",
        "dish2-desc": "Crispy golden chicken swimming in a rich, bubbling garlic and cream sauce.",
        "dish3-name": "Chashushuli Pot",
        "dish3-desc": "Slow-simmered veal stew in rich, spicy tomato savory base.",
        "amen-subtitle": "Our Services",
        "amen-title": "Hotel Amenities",
        "amen1": "Free Parking",
        "amen2": "Free Wi-Fi",
        "amen3": "Fine Restaurant",
        "amen4": "Room Service",
        "amen5": "Family Rooms",
        "amen6": "Air Conditioning",
        "amen7": "24/7 Reception",
        "amen8": "Outdoor Seating",
        "gallery-subtitle": "Visual Journey",
        "gallery-title": "Captured Moments",
        "cat-ext": "Property Exterior",
        "cat-acc": "Accommodations",
        "cat-nat": "Nature Reserves",
        "cat-gas": "Gastronomy",
        "cat-exp": "Exploration",
        "img-name1": "Hotel Exterior",
        "img-name2": "Premium King Linens",
        "img-name3": "Lagodekhi Highlands",
        "img-name4": "Traditional Dinner Platter",
        "img-name5": "Forest Balcony Suite",
        "img-name6": "Morning Breakfast Buffet",
        "img-name7": "National Reserve Trails",
        "img-name8": "Evening Courtyard Glow",
        "rev-subtitle": "Guest Satisfaction",
        "rev-count": "Based on 313 verified property reviews",
        "quote1": "\"An absolute gem in Lagodekhi! The views of the greenery from our premium window were majestic, and the restaurant serves the best authentic Lobiani I have ever tasted in Georgia.\"",
        "quote2": "\"Wonderful 3-star service that punches well above its weight. Clean rooms, perfectly working AC, and exactly a 5-minute approach to the National Park paths.\"",
        "quote3": "\"Hospitality at Wald Hotel is pristine. Friendly 24-hour reception staff helped us book mountain routes seamlessly. Highly recommended!\"",
        "loc-subtitle": "Exploration Hub",
        "loc-title": "Perfectly Positioned",
        "loc-address": "197 Vashlovani Street, Lagodekhi, Georgia",
        "high1-title": "Close to Lagodekhi National Park",
        "high1-desc": "Step straight from the property lobby onto beautiful wilderness reserve trails.",
        "high2-title": "Beautiful Natural Surroundings",
        "high2-desc": "Enclosed by dynamic native forests, serene rivers, and crisp mountain fresh air.",
        "high3-title": "Easy Access for Visitors",
        "high3-desc": "Convenient roadside arrival infrastructure with plenty of secure parking space available.",
        "con-subtitle": "Reservations & Inquiries",
        "con-title": "Get In Touch",
        "con-lead": "Have questions about your upcoming stay or planning a visit to the national park? Reach out directly to our front desk team.",
        "lbl-call": "Call Front Desk",
        "lbl-email": "Email Reservations",
        "lbl-address": "Our Address",
        "val-address": "197 Vashlovani Street, Lagodekhi",
        "pol-title": "Stay Policies",
        "pol-subtitle": "Important information for checking in at Wald Hotel.",
        "checkin-title": "Check-in Window",
        "checkin-desc": "From 14:00 onwards. Early arrivals can store luggage securely at reception.",
        "checkout-title": "Check-out Deadline",
        "checkout-desc": "Until 12:00. Please coordinate with reception if a late checkout is needed.",
        "reception-badge": "Our reception desk is operational 24 hours a day, 7 days a week.",
        "footer-desc": "Experience the perfect balance of serene forest wilderness and premium boutique hotel comfort in beautiful Lagodekhi, Georgia.",
        "foot-header1": "Quick Links",
        "foot-header2": "Explore"
    },
    ka: {
        "nav-home": "მთავარი",
        "nav-about": "ჩვენ შესახებ",
        "nav-rooms": "ნომრები",
        "nav-restaurant": "რესტორანი",
        "nav-amenities": "სერვისები",
        "nav-gallery": "გალერეა",
        "nav-location": "მდებარეობა",
        "nav-contact": "კონტაქტი",
        "hero-title": "აღმოაჩინეთ კომფორტი ლაგოდეხის გულში",
        "hero-desc": "თანამედროვე განთავსება, ავთენტური ქართული სტუმართმოყვარეობა და დაუვიწყარი სამზარეულო ხელუხლებელი ბუნების გარემოცვაში.",
        "btn-book": "დაჯავშნე ნომერი",
        "btn-view-rest": "იხილეთ მენიუ",
        "about-subtitle": "კეთილი იყოს თქვენი მობრძანება",
        "about-title": "სადაც ბუნება და პრემიუმ კომფორტი ხვდება ერთმანეთს",
        "about-p1": "ლაგოდეხის ეროვნული პარკის ცნობილ შესასვლელთან ახლოს მდებარე 'Wald Hotel Lagodekhi' გთავაზობთ უნიკალურ 3-ვარსკვლავიან ბუტიკ-გამოცდილებას მათთვის, ვინც ეძებს სიმშვიდეს, მთის სუფთა ჰაერსა და გამორჩეულ ადგილობრივ სტუმართმოყვარეობას.",
        "about-p2": "ჩვენი დეტალურად დაპროექტებული ნომრები იდეალურ დასასვენებელ გარემოს ქმნის ჩანჩქერებისა და ტყის ბილიკების შესწავლის შემდეგ. სრულყავით თქვენი დასვენება ჩვენს საფირმო რესტორანში, სადაც დაგხვდებათ საუკეთესო ადგილობრივი ღვინო და ტრადიციული კერძები.",
        "btn-plan": "დაგეგმეთ ვიზიტი",
        "rooms-subtitle": "განთავსება",
        "rooms-title": "ნომრები და ლუქსები",
        "room-std-title": "სტანდარტული ორადგილიანი ნომერი",
        "room-std-price": "315 ₾ -დან / ღამე",
        "room-deluxe-title": "დელუქს ტყის ლუქსი",
        "room-deluxe-price": "420 ₾ -დან / ღამე",
        "feat-wifi": "უფასო Wi-Fi",
        "feat-ac": "კონდიცირება",
        "feat-bath": "საკუთარი აბაზანა",
        "feat-beds": "კომფორტული საწოლები",
        "feat-views": "ულამაზესი ხედები",
        "feat-king": "პრემიუმ King საწოლი",
        "feat-balcony": "პანორამული აივანი",
        "btn-book-now": "დაჯავშნა",
        "rest-subtitle": "გასტრონომია",
        "rest-title": "რესტორანი 'The Forest'",
        "menu-title": "გამორჩეული მენიუ",
        "dish1-name": "სამეფო ლობიანი",
        "dish1-desc": "ტრადიციული, შეშის ღუმელში გამომცხვარი ლობიანი კახური სუნელებით.",
        "dish2-name": "კლასიკური შქმერული",
        "dish2-desc": "კეცზე შემწვარი წიწილა ნივრიან-ნაღებიან არომატულ სოუსში.",
        "dish3-name": "ხბოს ჩაშუშული",
        "dish3-desc": "ნელ ცეცხლზე მომზადებული ხბოს ხორცი ცხარე პომიდვრის სოუსში.",
        "amen-subtitle": "ჩვენი სერვისები",
        "amen-title": "სასტუმროს პირობები",
        "amen1": "უფასო პარკინგი",
        "amen2": "უფასო Wi-Fi",
        "amen3": "საუკეთესო რესტორანი",
        "amen4": "ნომერში მომსახურება",
        "amen5": "საოჯახო ნომრები",
        "amen6": "კონდიცირება",
        "amen7": "24/7 მისაღები",
        "amen8": "გარე დასასვენებელი სივრცე",
        "gallery-subtitle": "ვიზუალური მოგზაურობა",
        "gallery-title": "დაფიქსირებული მომენტები",
        "cat-ext": "ექსტერიერი",
        "cat-acc": "ნომრები",
        "cat-nat": "ბუნების ნაკრძალი",
        "cat-gas": "გასტრონომია",
        "cat-exp": "აღმოჩენები",
        "img-name1": "მყუდრო მოსასვენებელი ზონა",
        "img-name2": "პრემიუმ კლასის თეთრეული",
        "img-name3": "ლაგოდეხის ალპური ზონა",
        "img-name4": "ტრადიციული ქართული სუფრა",
        "img-name5": "ლუქსი ტყის ხედით",
        "img-name6": "საუზმის ბუფეტი",
        "img-name7": "ეროვნული პარკის ბილიკები",
        "img-name8": "საღამოს შიდა ეზო",
        "rev-subtitle": "სტუმრების კმაყოფილება",
        "rev-count": "ეფუძნება 313 გადამოწმებულ შეფასებას",
        "quote1": "\"ნამდვილი აღმოჩენაა ლაგოდეხში! ჩვენი პრემიუმ ფანჯრიდან გადაშლილი ხედები საოცარი იყო, რესტორანში კი ყველაზე გემრიელი და ავთენტური ლობიანი მივირთვით, რაც კი ოდესმე მიგვიღია.\"",
        "quote2": "\"შესანიშნავი 3-ვარსკვლავიანი მომსახურება, რომელიც მოლოდინს აჭარბებს. სუფთა ოთახები, იდეალურად მომუშავე კონდიციონერი და ეროვნულ პარკთან ზუსტად 5 წუთის სავალი ბილიკი.\"",
        "quote3": "\"სტუმართმოყვარეობა Wald Hotel-ში უმაღლეს დონეზეა. 24-საათიანი მისაღების მეგობრული პერსონალი დაგვეხმარა მთის მარშრუტების მარტივად დაგეგმვაში. რეკომენდირებულია!\"",
        "loc-subtitle": "ლოკაცია",
        "loc-title": "იდეალური მდებარეობა",
        "loc-address": "ვაშლოვანის ქუჩა 197, ლაგოდეხი, საქართველო",
        "high1-title": "ლაგოდეხის ეროვნულ პარკთან ახლოს",
        "high1-desc": "გადმოდით სასტუმროს მისაღებიდან პირდაპირ ნაკრძალის ულამაზეს ბილიკებზე.",
        "high2-title": "ულამაზესი ბუნებრივი გარემო",
        "high2-desc": "გარშემორტყმული ადგილობრივი ტყეებით, სუფთა მდინარეებითა და მთის სუფთა ჰაერით.",
        "high3-title": "მარტივი მისასვლელი სტუმრებისთვის",
        "high3-desc": "მოსახერხებელი საგზაო ინფრასტრუქტურა და დაცული, ფართო საპარკინგე სივრცე.",
        "con-subtitle": "ჯავშნები და კითხვები",
        "con-title": "დაგვიკავშირდით",
        "con-lead": "გაქვთ კითხვები ვიზიტთან დაკავშირებით ან გეგმავთ ეროვნული პარკის მონახულებას? დაუკავშირდით პირდაპირ ჩვენს მისაღებს.",
        "lbl-call": "სატელეფონო კავშირი",
        "lbl-email": "ელ-ფოსტით ჯავშნები",
        "lbl-address": "ჩვენი მისამართი",
        "val-address": "ვაშლოვანის ქუჩა 197, ლაგოდეხი",
        "pol-title": "სასტუმროს წესები",
        "pol-subtitle": "მნიშვნელოვანი ინფორმაცია Wald Hotel-ში რეგისტრაციისთვის.",
        "checkin-title": "რეგისტრაციის დრო (Check-in)",
        "checkin-desc": "14:00 საათიდან. ადრეული მოსვლის შემთხვევაში შესაძლებელია ბარგის უსაფრთხოდ შენახვა.",
        "checkout-title": "გასვლის დრო (Check-out)",
        "checkout-desc": "12:00 საათამდე. დაგვიანებით გასვლის საჭიროებისას გთხოვთ შეათანხმოთ მისაღებთან.",
        "reception-badge": "ჩვენი მისაღები მაგიდა მუშაობს 24 საათის განმავლობაში, კვირაში 7 დღე.",
        "footer-desc": "აღმოაჩინეთ ტყის ხელუხლებელი ბუნებისა და პრემიუმ ბუტიკ-სასტუმროს კომფორტის სრულყოფილი ბალანსი ულამაზეს ლაგოდეხში.",
        "foot-header1": "სწრაფი ბმულები",
        "foot-header2": "აღმოაჩინე"
    },
    de: {
        "nav-home": "Startseite",
        "nav-about": "Über uns",
        "nav-rooms": "Zimmer",
        "nav-restaurant": "Restaurant",
        "nav-amenities": "Ausstattung",
        "nav-gallery": "Galerie",
        "nav-location": "Lage",
        "nav-contact": "Kontakt",
        "hero-title": "Erleben Sie Komfort im Herzen von Lagodechi",
        "hero-desc": "Moderne Unterkünfte, authentische georgische Gastfreundschaft und unvergessliche Kulinarik inmitten unberührter Natur.",
        "btn-book": "Aufenthalt buchen",
        "btn-view-rest": "Restaurant ansehen",
        "about-subtitle": "Willkommen im Refugium",
        "about-title": "Wo Natur auf Premium-Komfort trifft",
        "about-p1": "Wunderschön nahe den berühmten Toren des Lagodechi-Nationalparks gelegen, bietet das Wald Hotel Lagodechi ein einzigartiges 3-Sterne-Boutique-Erlebnis für alle, die Ruhe, klare Bergluft und unvergleichliche lokale Gastfreundschaft suchen.",
        "about-p2": "Unsere sorgfältig gestalteten Zimmer bieten einen friedlichen Rückzugsort nach einem Tag voller Entdeckungen an spektakulären Wasserfällen und Waldwegen. Runden Sie Ihr Erlebnis in unserem erstklassigen Restaurant ab, das erlesene lokale Weine und handgemachte authentische Gerichte serviert.",
        "btn-plan": "Besuch planen",
        "rooms-subtitle": "Unterkünfte",
        "rooms-title": "Zimmer & Suiten",
        "room-std-title": "Standard-Doppelzimmer",
        "room-std-price": "ab 315 ₾ / Nacht",
        "room-deluxe-title": "Deluxe Wald-Suite",
        "room-deluxe-price": "ab 420 ₾ / Nacht",
        "feat-wifi": "Kostenloses WLAN",
        "feat-ac": "Klimaanlage",
        "feat-bath": "Eigenes Badezimmer",
        "feat-beds": "Bequeme Betten",
        "feat-views": "Malerische Aussicht",
        "feat-king": "Premium-Kingsize-Bett",
        "feat-balcony": "Panoramabalkon",
        "btn-book-now": "Jetzt buchen",
        "rest-subtitle": "Gastronomie",
        "rest-title": "Das Wald-Restaurant",
        "menu-title": "Spezialitäten des Hauses",
        "dish1-name": "Königliches Lobiani",
        "dish1-desc": "Traditionelles, im Holzofen gebackenes Fladenbrot, gefüllt mit Bohnen und kachetischen Gewürzen.",
        "dish2-name": "Klassisches Schkmeruli",
        "dish2-desc": "Knuspriges, goldenes Hähnchen in einer cremigen, brodelnden Knoblauch-Sahnensauce.",
        "dish3-name": "Tschaschuschuli-Topf",
        "dish3-desc": "Langsam geschmortes Kalbfleisch in einer herzhaften, würzigen Tomatensauce.",
        "amen-subtitle": "Unsere Services",
        "amen-title": "Hotelausstattung",
        "amen1": "Gratis Parkplatz",
        "amen2": "Gratis WLAN",
        "amen3": "Feines Restaurant",
        "amen4": "Zimmerservice",
        "amen5": "Familienzimmer",
        "amen6": "Klimaanlage",
        "amen7": "24/7 Rezeption",
        "amen8": "Außensitzplätze",
        "gallery-subtitle": "Visuelle Reise",
        "gallery-title": "Eingefangene Momente",
        "cat-ext": "Außenansicht",
        "cat-acc": "Unterkünfte",
        "cat-nat": "Naturschutzgebiete",
        "cat-gas": "Gastronomie",
        "cat-exp": "Erkundung",
        "img-name1": "Ruhiger Loungebereich",
        "img-name2": "Premium-Kingsize-Bettwäsche",
        "img-name3": "Lagodechi-Hochland",
        "img-name4": "Traditionelle Abendplatte",
        "img-name5": "Wald-Balkonsuite",
        "img-name6": "Frühstücksbuffet am Morgen",
        "img-name7": "Wege im Naturschutzgebiet",
        "img-name8": "Abendlicher Innenhof-Glanz",
        "rev-subtitle": "Gästestimmen",
        "rev-count": "Basierend auf 313 verifizierten Hotelbewertungen",
        "quote1": "\"Ein absolutes Juwel in Lagodechi! Der Blick ins Grüne aus unserem Premium-Fenster war majestätisch, und das Restaurant serviert das beste authentische Lobiani, das ich je in Georgien gegessen habe.\"",
        "quote2": "\"Wunderbarer 3-Sterne-Service, der alle Erwartungen übertrifft. Saubere Zimmer, perfekt funktionierende Klimaanlage und genau 5 Minuten Fußweg zu den Pfaden des Nationalparks.\"",
        "quote3": "\"Die Gastfreundschaft im Wald Hotel ist makellos. Das freundliche Personal an der 24-Stunden-Rezeption hat uns geholfen, Bergrouten nahtlos zu buchen. Sehr zu empfehlen!\"",
        "loc-subtitle": "Zentraler Ausgangspunkt",
        "loc-title": "Perfekt gelegen",
        "loc-address": "Waschlowani-Straße 197, Lagodechi, Georgien",
        "high1-title": "Nahe am Lagodechi-Nationalpark",
        "high1-desc": "Treten Sie direkt aus der Hotellobby auf die wunderschönen Wanderwege des Naturschutzgebietes.",
        "high2-title": "Wunderschöne Naturerlebnisse",
        "high2-desc": "Umgeben von dynamischen Wäldern, klaren Flüssen und frischer, sauberer Bergluft.",
        "high3-title": "Bequeme Anreise für Besucher",
        "high3-desc": "Gute Straßenanbindung und eine hervorragende Infrastruktur mit sicheren Parkplätzen vor Ort.",
        "con-subtitle": "Reservierungen & Anfragen",
        "con-title": "Kontaktieren Sie uns",
        "con-lead": "Haben Sie Fragen zu Ihrem Aufenthalt oder planen Sie einen Ausflug in den Nationalpark? Unser Rezeptionsteam ist gerne für Sie da.",
        "lbl-call": "Rezeption anrufen",
        "lbl-email": "E-Mail an Reservierung",
        "lbl-address": "Unsere Adresse",
        "val-address": "Waschlowani-Straße 197, Lagodechi",
        "pol-title": "Hotelrichtlinien",
        "pol-subtitle": "Wichtige Informationen für Ihren Check-in im Wald Hotel.",
        "checkin-title": "Check-in Zeitraum",
        "checkin-desc": "Ab 14:00 Uhr. Bei früherer Anreise kann Ihr Gepäck sicher an der Rezeption verwahrt werden.",
        "checkout-title": "Check-out Frist",
        "checkout-desc": "Bis 12:00 Uhr. Bitte sprechen Sie sich mit der Rezeption ab, falls Sie einen späten Check-out wünschen.",
        "reception-badge": "Unsere Hotelrezeption ist 24 Stunden am Tag und 7 Tage die Woche für Sie besetzt.",
        "footer-desc": "Erleben Sie die perfekte Balance aus unberührter Waldwildnis und dem Premium-Komfort eines Boutique-Hotels im wunderschönen Lagodechi, Georgien.",
        "foot-header1": "Schnelllinks",
        "foot-header2": "Entdecken"
    },
    ru: {
        "nav-home": "Главная",
        "nav-about": "О нас",
        "nav-rooms": "Номера",
        "nav-restaurant": "Ресторан",
        "nav-amenities": "Услуги",
        "nav-gallery": "Галерея",
        "nav-location": "Локация",
        "nav-contact": "Контакты",
        "hero-title": "Ощутите комфорт в самом сердце Лагодехи",
        "hero-desc": "Современные номера, подлинное грузинское гостеприимство и незабываемая кухня в окружении первозданной природы.",
        "btn-book": "Забронировать проживание",
        "btn-view-rest": "Посмотреть ресторан",
        "about-subtitle": "Добро пожаловать в оазис",
        "about-title": "Где природа встречается с премиум-комфортом",
        "about-p1": "Расположенный у знаменитых ворот Национального парка Лагодехи, отель Wald Hotel Lagodekhi предлагает уникальный 3-звездочный бутик-отдых для тех, кто ищет уединение, чистый горный воздух и непревзойденное местное гостеприимство.",
        "about-p2": "Наши тщательно спроектированные номера станут идеальным местом для отдыха после дня, проведенного у живописных водопадов и лесных троп. Дополните свой отдых в нашем фирменном ресторане, где вам предложат премиальные местные вина и аутентичные блюда ручной работы.",
        "btn-plan": "Спланировать визит",
        "rooms-subtitle": "Размещение",
        "rooms-title": "Номера и люксы",
        "room-std-title": "Стандартный двухместный номер",
        "room-std-price": "от 315 ₾ / ночь",
        "room-deluxe-title": "Делюкс люкс с видом на лес",
        "room-deluxe-price": "от 420 ₾ / ночь",
        "feat-wifi": "Бесплатный Wi-Fi",
        "feat-ac": "Кондиционер",
        "feat-bath": "Собственная ванная комната",
        "feat-beds": "Удобные кровати",
        "feat-views": "Живописные виды",
        "feat-king": "Премиум кровать King-size",
        "feat-balcony": "Панорамный балкон",
        "btn-book-now": "Забронировать",
        "rest-subtitle": "Гастрономия",
        "rest-title": "Ресторан 'The Forest'",
        "menu-title": "Фирменное меню",
        "dish1-name": "Королевский Лобиани",
        "dish1-desc": "Традиционная лепешка с фасолью, запеченная в дровяной печи с кахетинскими специями.",
        "dish2-name": "Классический Шкмерули",
        "dish2-desc": "Хрустящая цыпочка в нежном, кипящем сливочно-чесночном соусе на кеци.",
        "dish3-name": "Чашушули в котелке",
        "dish3-desc": "Томленая телятина со специями в густом, пряном томатном соусе.",
        "amen-subtitle": "Наши услуги",
        "amen-title": "Удобства в отеле",
        "amen1": "Бесплатная парковка",
        "amen2": "Бесплатный Wi-Fi",
        "amen3": "Изысканный ресторан",
        "amen4": "Обслуживание номеров",
        "amen5": "Семейные номера",
        "amen6": "Кондиционирование",
        "amen7": "Ресепшен 24/7",
        "amen8": "Терраса на воздухе",
        "gallery-subtitle": "Визуальное путешествие",
        "gallery-title": "Пойманые мгновения",
        "cat-ext": "Экстерьер",
        "cat-acc": "Размещение",
        "cat-nat": "Заповедные зоны",
        "cat-gas": "Гастрономия",
        "cat-exp": "Исследования",
        "img-name1": "Уютная лаунж-зона",
        "img-name2": "Премиальное постельное белье",
        "img-name3": "Высокогорье Лагодехи",
        "img-name4": "Традиционное грузинское застолье",
        "img-name5": "Лесной люкс с балконом",
        "img-name6": "Утренний завтрак 'шведский стол'",
        "img-name7": "Тропы национального парка",
        "img-name8": "Вечернее сияние внутреннего двора",
        "rev-subtitle": "Отзывы гостей",
        "rev-count": "На основе 313 проверенных отзывов об отеле",
        "quote1": "\"Настоящая жемчужина в Лагодехи! Виды на зелень из нашего панорамного окна были величественными, а в ресторане подают самый лучший и сочный лобиани, который я когда-либо пробовала в Грузии.\"",
        "quote2": "\"Прекрасный 3-звездочный сервис, который превосходит ожидания. Чистые номера, отлично работающий кондиционер и ровно 5 минут ходьбы до тропинок Национального парка.\"",
        "quote3": "\"Гостеприимство в Wald Hotel безупречно. Дружелюбный персонал круглосуточной стойки регистрации помог нам без проблем спланировать горные маршруты. Очень рекомендую!\"",
        "loc-subtitle": "Центр приключений",
        "loc-title": "Идеальное расположение",
        "loc-address": "Улица Вашловани 197, Лагодехи, Грузия",
        "high1-title": "Рядом с Национальным парком Лагодехи",
        "high1-desc": "Выходите из лобби отеля прямо на живописные заповедные тропы.",
        "high2-title": "Потрясающее природное окружение",
        "high2-desc": "В окружении густых лесов, чистых рек и свежего горного воздуха.",
        "high3-title": "Удобный подъезд для гостей",
        "high3-desc": "Удобная дорожная инфраструктура и охраняемая просторная парковка на территории.",
        "con-subtitle": "Бронирование и вопросы",
        "con-title": "Связаться с нами",
        "con-lead": "Есть вопросы о предстоящем визите или планируете экскурсию в национальный парк? Свяжитесь напрямую с нашей стойкой регистрации.",
        "lbl-call": "Позвонить на ресепшен",
        "lbl-email": "Написать в отдел бронирования",
        "lbl-address": "Наш адрес",
        "val-address": "Улица Вашловани 197, Лагодехи",
        "pol-title": "Правила проживания",
        "pol-subtitle": "Важная информация для регистрации в отеле Wald Hotel.",
        "checkin-title": "Время заезда",
        "checkin-desc": "С 14:00. При раннем приезде вы можете бесплатно оставить багаж на стойке регистрации.",
        "checkout-title": "Время выезда",
        "checkout-desc": "До 12:00. Пожалуйста, согласуйте с ресепшеном, если вам необходим поздний выезд.",
        "reception-badge": "Наша стойка регистрации работает круглосуточно, 7 дней в неделю.",
        "footer-desc": "Ощутите идеальный баланс первозданной лесной природы и премиального комфорта бутик-отеля в прекрасном Лагодехи, Грузия.",
        "foot-header1": "Быстрые ссылки",
        "foot-header2": "Исследовать"
    }
};

const langOpts = document.querySelectorAll('.lang-opt');
const langLabel = document.querySelector('.lang-selected span');

function changeLanguage(lang) {
    langLabel.textContent = lang.toUpperCase();
    document.documentElement.setAttribute('lang', lang);
    
    const translateElements = document.querySelectorAll('[data-translate]');
    
    translateElements.forEach(element => {
        const key = element.getAttribute('data-translate');
        if (translations[lang] && translations[lang][key]) {
            element.textContent = translations[lang][key];
        }
    });
    
    langOpts.forEach(opt => {
        if (opt.getAttribute('data-lang') === lang) {
            opt.classList.add('active');
        } else {
            opt.classList.remove('active');
        }
    });
}

langOpts.forEach(opt => {
    opt.addEventListener('click', (e) => {
        e.preventDefault();
        const selectedLang = opt.getAttribute('data-lang');
        changeLanguage(selectedLang);
    });
});