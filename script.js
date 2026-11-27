// ============================================
// MAZACHOC - FUNCIONES PRINCIPALES
// ============================================

const prices = {
   individual: 25,
   box3: 70,
   box6: 145
};

const exchangeRates = {
   MXN: 1,
   USD: 0.056,
   EUR: 0.049
};

const productNames = {
   individual: "Presentación individual",
   box3: "Caja de 3 piezas",
   box6: "Caja de 6 piezas"
};

const translations = {
   es: {
      tagline: "Tradición mexicana, un toque de chocolate",
      help: "¿Necesitas ayuda?",
      home: "Inicio",
      about: "Nosotros",
      products: "Productos",
      export: "Exportación",
      creators: "Creadores",
      contact: "Contacto",
      heroEyebrow: "EL SABOR DE MÉXICO",
      heroTitle: 'Un clásico mexicano,<br><em>ahora con chocolate.</em>',
      heroText: "Descubre una nueva forma de disfrutar el tradicional mazapán de cacahuate, combinado con el delicioso sabor del chocolate.",
      discover: "Descubrir productos",
      heroNote: "Hecho para disfrutar cada momento",
      benefitOne: "Inspiración mexicana",
      benefitTwo: "Dos sabores especiales",
      benefitThree: "Presentaciones para compartir",
      welcomeTitle: "Un detalle que conquista el paladar",
      welcomeText: "La tradición mexicana encuentra un nuevo estilo en cada presentación.",
      knowUs: "Conoce nuestra historia →",
      back: "← Volver al inicio",
      essence: "NUESTRA ESENCIA",
      aboutTitle: "Conoce nuestra marca",
      aboutIntro: "Una propuesta que une tradición, sabor y creatividad.",
      storyTitle: "Una tradición con un nuevo toque",
      storyText: "Mazachoc nace de la idea de darle un giro especial al tradicional mazapán de cacahuate, presentándolo en forma de flor de cuatro pétalos y acompañado de una deliciosa cubierta de chocolate.",
      mission: "Misión",
      missionText: "Ofrecer un dulce mexicano de calidad que combine tradición y creatividad, llevando su sabor a nuevos mercados nacionales e internacionales.",
      vision: "Visión",
      visionText: "Convertirnos en una marca reconocida por compartir el sabor de México a través de productos únicos, llegando a clientes en México y España.",
      values: "Nuestros valores",
      valuesText: "Calidad, creatividad, compromiso y pasión por compartir una experiencia dulce inspirada en México.",
      selection: "NUESTRA SELECCIÓN",
      productTitle: "Productos Mazachoc",
      productIntro: "Elige tu presentación y disfruta tu sabor favorito.",
      currencyLabel: "Mostrar precios en:",
      flavorNote: "Elige entre chocolate con leche o chocolate blanco.",
      forYou: "PARA DISFRUTAR",
      individual: "Presentación individual",
      individualDesc: "Una pequeña delicia para cualquier momento.",
      share: "PARA COMPARTIR",
      box3: "Caja de 3 piezas",
      box3Desc: "Tres momentos dulces en una sola caja.",
      special: "UNA EXPERIENCIA ESPECIAL",
      box6: "Caja de 6 piezas",
      box6Desc: "Una presentación ideal para compartir.",
      favorite: "FAVORITO",
      chooseFlavor: "Elige tu sabor",
      intense: "Cacahuate Intenso",
      soft: "Cacahuate Suave",
      addCart: "Agregar al carrito",
      yourSelection: "TU SELECCIÓN",
      yourCart: "Tu carrito",
      total: "Total",
      checkout: "Continuar con la compra",
      emptyCart: "Tu carrito está vacío.",
      added: "¡Producto agregado al carrito!",
      worldFlavor: "SABOR SIN FRONTERAS",
      exportTitle: "De México para el mundo",
      exportIntro: "Compartimos una propuesta mexicana con clientes nacionales e internacionales.",
      ourRoute: "NUESTRA RUTA",
      exportBannerText: "Una propuesta mexicana que busca llegar a nuevos paladares.",
      origin: "Origen",
      destination: "Destino",
      delivery: "Entrega",
      shippingText: "El tiempo y costo de envío internacional están pendientes de confirmación.",
      creatorEyebrow: "EL EQUIPO MAZACHOC",
      creatorsTitle: "Nuestros creadores",
      creatorsIntro: "Con creatividad, dedicación y trabajo en equipo, damos vida a Mazachoc.",
      hereForYou: "ESTAMOS PARA TI",
      contactTitle: "Contacto",
      contactIntro: "Gracias por conocer Mazachoc. Nos encantará saber de ti.",
      contactMessage: "Un gusto compartir nuestro sabor contigo.",
      backProducts: "← Volver a productos",
      yourOrder: "TU PEDIDO",
      finishPurchase: "Finalizar compra",
      checkoutIntro: "Completa tus datos para finalizar tu pedido de demostración.",
      deliveryData: "Datos de entrega",
      fullName: "Nombre completo",
      email: "Correo electrónico",
      country: "País",
      paymentMethod: "Método de pago",
      card: "Tarjeta",
      bank: "Transferencia bancaria",
      demoNote: "Demostración escolar: no se realizan cobros reales ni se procesan datos bancarios.",
      confirmPurchase: "Confirmar compra",
      summary: "RESUMEN",
      assistant: "Asistente virtual",
      chatWelcome: "¡Hola! Estoy aquí para ayudarte. Pregúntame sobre nuestros productos.",
      chatFootnote: "Asistente virtual de Mazachoc",
      myCart: "Mi carrito",
      footerText: "Hecho con dedicación e inspiración mexicana.",
      successTitle: "¡Compra realizada!",
      successText: "Tu compra de demostración se realizó correctamente.",
      successDemo: "Recuerda: esta es una compra simulada para fines escolares.",
      accept: "Aceptar",
      deliveryTomorrow: "Tu pedido llegaría el:",
      choosePayment: "Selecciona un método de pago.",
      completeData: "Completa tu nombre, correo y país.",
      invalidEmail: "Escribe un correo electrónico válido.",
      noProducts: "Agrega algún producto antes de continuar.",
      cardDemo: "Tarjeta de demostración. No se realizará ningún cobro.",
      bankDemo: "Estos datos son completamente ficticios y no permiten realizar transferencias.",
      paypalDemo: "Pago de demostración con PayPal. No se abrirá ninguna cuenta ni se realizará un cobro.",
      bizumDemo: "Pago de demostración con Bizum. No se realizará ningún cobro.",
      cardNumber: "Número de tarjeta (solo demostración)",
      cardHolder: "Titular de la tarjeta",
      expiry: "Vencimiento",
      cvv: "CVV",
      fakeBank: "DATOS BANCARIOS FICTICIOS",
      fakeHolder: "Titular",
      fakeAccount: "Cuenta",
      fakeClabe: "CLABE",
      fakeReference: "Referencia",
      copyBank: "Copiar datos ficticios",
      copied: "Datos copiados.",
      cardPlaceholder: "0000 0000 0000 0000",
      demoCardHolder: "NOMBRE DE DEMOSTRACIÓN",
      demoExpiry: "MM/AA",
      demoCvv: "000",
      remove: "Eliminar",
      quantity: "Cantidad",
      greeting: "¡Hola! Soy el asistente de Mazachoc. ¿Qué te gustaría saber?",
      botProduct: "Mazachoc es una propuesta mexicana que combina el tradicional mazapán de cacahuate con una cubierta de chocolate. Tiene una forma especial de flor de cuatro pétalos.",
      botFlavors: "Tenemos dos sabores: Cacahuate Intenso, con chocolate con leche, y Cacahuate Suave, con chocolate blanco.",
      botPrices: "La presentación individual cuesta $25 MXN, la caja de 3 cuesta $70 MXN y la caja de 6 cuesta $145 MXN.",
      botShipping: "En esta demostración se muestra una entrega al día siguiente. Los tiempos y costos de envío internacional están pendientes de confirmación.",
      botPayments: "Puedes seleccionar tarjeta, transferencia bancaria, PayPal o Bizum. Todos son métodos de demostración, sin cobros reales.",
      botOrigin: "Mazachoc es una marca mexicana con origen en Ciudad Juárez, Chihuahua. El destino de exportación considerado es España.",
      botBuy: "Para comprar, entra a Productos, elige una presentación, selecciona tu sabor y agrégalo al carrito. Después continúa con la compra.",
      botThanks: "¡Gracias por visitar Mazachoc! Esperamos que disfrutes nuestros productos.",
      botFallback: "Puedo ayudarte con información de Mazachoc, sabores, precios, presentaciones, envíos y métodos de pago. ¿Qué te gustaría saber?"
   },

   en: {
      tagline: "Mexican tradition, with a touch of chocolate",
      help: "Need help?",
      home: "Home",
      about: "About us",
      products: "Products",
      export: "Export",
      creators: "Creators",
      contact: "Contact",
      heroEyebrow: "THE TASTE OF MEXICO",
      heroTitle: 'A Mexican classic,<br><em>now with chocolate.</em>',
      heroText: "Discover a new way to enjoy traditional peanut mazapan, combined with the delicious taste of chocolate.",
      discover: "Discover products",
      heroNote: "Made to enjoy every moment",
      benefitOne: "Mexican inspiration",
      benefitTwo: "Two special flavors",
      benefitThree: "Presentations to share",
      welcomeTitle: "A little delight for your taste buds",
      welcomeText: "Mexican tradition finds a new style in every presentation.",
      knowUs: "Discover our story →",
      back: "← Back to home",
      essence: "OUR ESSENCE",
      aboutTitle: "Get to know our brand",
      aboutIntro: "A proposal that brings tradition, flavor and creativity together.",
      storyTitle: "A tradition with a new touch",
      storyText: "Mazachoc was created to give traditional peanut mazapan a special twist, presenting it in a four-petal flower shape with a delicious chocolate coating.",
      mission: "Mission",
      missionText: "To offer a quality Mexican sweet that combines tradition and creativity, bringing its flavor to new national and international markets.",
      vision: "Vision",
      visionText: "To become a recognized brand that shares the taste of Mexico through unique products, reaching customers in Mexico and Spain.",
      values: "Our values",
      valuesText: "Quality, creativity, commitment and passion for sharing a sweet experience inspired by Mexico.",
      selection: "OUR SELECTION",
      productTitle: "Mazachoc products",
      productIntro: "Choose your presentation and enjoy your favorite flavor.",
      currencyLabel: "Display prices in:",
      flavorNote: "Choose between milk chocolate or white chocolate.",
      forYou: "JUST FOR YOU",
      individual: "Individual presentation",
      individualDesc: "A little treat for any moment.",
      share: "MADE TO SHARE",
      box3: "Box of 3 pieces",
            box3Desc: "Three sweet moments in one box.",

      special: "A SPECIAL EXPERIENCE",

      box6: "Box of 6 pieces",

      box6Desc: "An ideal presentation to share.",

      favorite: "FAVORITE",

      chooseFlavor: "Choose your flavor",

      intense: "Intense Peanut",

      soft: "Smooth Peanut",

      addCart: "Add to cart",

      yourSelection: "YOUR SELECTION",

      yourCart: "Your cart",

      total: "Total",

      checkout: "Continue to checkout",

      emptyCart: "Your cart is empty.",

      added: "Product added to cart!",

      worldFlavor: "FLAVOR WITHOUT BORDERS",

      exportTitle: "From Mexico to the world",

      exportIntro: "We share a Mexican proposal with national and international customers.",

      ourRoute: "OUR ROUTE",

      exportBannerText: "A Mexican proposal looking to reach new tastes.",

      origin: "Origin",

      destination: "Destination",

      delivery: "Delivery",

      shippingText: "International shipping time and cost are pending confirmation.",

      creatorEyebrow: "THE MAZACHOC TEAM",

      creatorsTitle: "Our creators",

      creatorsIntro: "With creativity, dedication and teamwork, we bring Mazachoc to life.",

      hereForYou: "WE ARE HERE FOR YOU",

      contactTitle: "Contact",

      contactIntro: "Thank you for discovering Mazachoc. We would love to hear from you.",

      contactMessage: "It is a pleasure to share our flavor with you.",

      backProducts: "← Back to products",

      yourOrder: "YOUR ORDER",

      finishPurchase: "Complete purchase",

      checkoutIntro: "Complete your details to finish your demonstration order.",

      deliveryData: "Delivery details",

      fullName: "Full name",

      email: "Email",

      country: "Country",

      paymentMethod: "Payment method",

      card: "Card",

      bank: "Bank transfer",

      demoNote: "School demonstration: no real charges are made and no banking data is processed.",

      confirmPurchase: "Confirm purchase",

      summary: "SUMMARY",

      assistant: "Virtual assistant",

      chatWelcome: "Hello! I'm here to help. Ask me about our products.",

      chatFootnote: "Mazachoc virtual assistant",

      myCart: "My cart",

      footerText: "Made with dedication and Mexican inspiration.",

      successTitle: "Purchase completed!",

      successText: "Your demonstration purchase was completed successfully.",

      successDemo: "Remember: this is a simulated purchase for school purposes.",

      accept: "Accept",

      deliveryTomorrow: "Your order would arrive on:",

      choosePayment: "Select a payment method.",

      completeData: "Complete your name, email and country.",

      invalidEmail: "Enter a valid email address.",

      noProducts: "Add a product before continuing.",

      cardDemo: "Demonstration card. No charge will be made.",

      bankDemo: "These details are completely fictional and cannot be used to make transfers.",

      paypalDemo: "PayPal demonstration payment. No account will be opened and no charge will be made.",

      bizumDemo: "Bizum demonstration payment. No charge will be made.",

      cardNumber: "Card number (demonstration only)",

      cardHolder: "Cardholder",

      expiry: "Expiration",

      cvv: "CVV",

      fakeBank: "FICTIONAL BANK DETAILS",

      fakeHolder: "Account holder",

      fakeAccount: "Account",

      fakeClabe: "CLABE",

      fakeReference: "Reference",

      copyBank: "Copy fictional details",

      copied: "Details copied.",

      cardPlaceholder: "0000 0000 0000 0000",

      demoCardHolder: "DEMONSTRATION NAME",

      demoExpiry: "MM/YY",

      demoCvv: "000",

      remove: "Remove",

      quantity: "Quantity",

      greeting: "Hello! I'm the Mazachoc assistant. What would you like to know?",

      botProduct: "Mazachoc is a Mexican proposal that combines traditional peanut mazapan with a chocolate coating. It has a special four-petal flower shape.",

      botFlavors: "We have two flavors: Intense Peanut, with milk chocolate, and Smooth Peanut, with white chocolate.",

      botPrices: "The individual presentation costs $25 MXN, the box of 3 costs $70 MXN and the box of 6 costs $145 MXN.",

      botShipping: "This demonstration shows next-day delivery. International shipping times and costs are pending confirmation.",

      botPayments: "You can select card, bank transfer, PayPal or Bizum. All are demonstration methods, with no real charges.",

      botOrigin: "Mazachoc is a Mexican brand from Ciudad Juárez, Chihuahua. Spain is the proposed export destination.",

      botBuy: "To buy, go to Products, choose a presentation, select your flavor and add it to your cart. Then continue to checkout.",

      botThanks: "Thank you for visiting Mazachoc! We hope you enjoy our products.",

      botFallback: "I can help you with information about Mazachoc, flavors, prices, presentations, shipping and payment methods. What would you like to know?"

   },

   ca: {

      tagline: "Tradició mexicana, amb un toc de xocolata",

      help: "Necessites ajuda?",

      home: "Inici",

      about: "Nosaltres",

      products: "Productes",

      export: "Exportació",

      creators: "Creadors",

      contact: "Contacte",

      heroEyebrow: "EL SABOR DE MÈXIC",

      heroTitle: 'Un clàssic mexicà,<br><em>ara amb xocolata.</em>',

      heroText: "Descobreix una nova manera de gaudir del tradicional massapà de cacauet, combinat amb el deliciós sabor de la xocolata.",

      discover: "Descobreix els productes",

      heroNote: "Fet per gaudir de cada moment",

      benefitOne: "Inspiració mexicana",

      benefitTwo: "Dos sabors especials",

      benefitThree: "Presentacions per compartir",

      welcomeTitle: "Un petit detall que conquereix el paladar",

      welcomeText: "La tradició mexicana troba un nou estil en cada presentació.",

      knowUs: "Coneix la nostra història →",

      back: "← Tornar a l'inici",

      essence: "LA NOSTRA ESSÈNCIA",

      aboutTitle: "Coneix la nostra marca",

      aboutIntro: "Una proposta que uneix tradició, sabor i creativitat.",

      storyTitle: "Una tradició amb un toc nou",

      storyText: "Mazachoc neix de la idea de donar un gir especial al tradicional massapà de cacauet, presentant-lo en forma de flor de quatre pètals i acompanyat d'una deliciosa cobertura de xocolata.",

      mission: "Missió",

      missionText: "Oferir un dolç mexicà de qualitat que combini tradició i creativitat, portant el seu sabor a nous mercats nacionals i internacionals.",

      vision: "Visió",

      visionText: "Convertir-nos en una marca reconeguda per compartir el sabor de Mèxic a través de productes únics, arribant a clients de Mèxic i Espanya.",

      values: "Els nostres valors",

      valuesText: "Qualitat, creativitat, compromís i passió per compartir una experiència dolça inspirada en Mèxic.",

      selection: "LA NOSTRA SELECCIÓ",

      productTitle: "Productes Mazachoc",

      productIntro: "Tria la teva presentació i gaudeix del teu sabor preferit.",

      currencyLabel: "Mostra els preus en:",

      flavorNote: "Tria entre xocolata amb llet o xocolata blanca.",

      forYou: "PER A TU",

      individual: "Presentació individual",

      individualDesc: "Un petit plaer per a qualsevol moment.",

      share: "PER COMPARTIR",

      box3: "Caixa de 3 peces",

      box3Desc: "Tres moments dolços en una sola caixa.",

      special: "UNA EXPERIÈNCIA ESPECIAL",

      box6: "Caixa de 6 peces",

      box6Desc: "Una presentació ideal per compartir.",

      favorite: "PREFERIT",

      chooseFlavor: "Tria el teu sabor",

      intense: "Cacauet intens",

      soft: "Cacauet suau",

      addCart: "Afegir a la cistella",

      yourSelection: "LA TEVA SELECCIÓ",

      yourCart: "La teva cistella",

      total: "Total",

      checkout: "Continuar amb la compra",

      emptyCart: "La teva cistella és buida.",

      added: "Producte afegit a la cistella!",

      worldFlavor: "SABOR SENSE FRONTERES",

      exportTitle: "De Mèxic al món",

      exportIntro: "Compartim una proposta mexicana amb clients nacionals i internacionals.",

      ourRoute: "LA NOSTRA RUTA",

      exportBannerText: "Una proposta mexicana que vol arribar a nous paladars.",

      origin: "Origen",

      destination: "Destinació",

      delivery: "Lliurament",

      shippingText: "El temps i el cost de l'enviament internacional estan pendents de confirmació.",

      creatorEyebrow: "L'EQUIP MAZACHOC",

      creatorsTitle: "Els nostres creadors",

      creatorsIntro: "Amb creativitat, dedicació i treball en equip, donem vida a Mazachoc.",

      hereForYou: "SOM AQUÍ PER A TU",

      contactTitle: "Contacte",

      contactIntro: "Gràcies per conèixer Mazachoc. Ens encantarà saber de tu.",

      contactMessage: "És un plaer compartir el nostre sabor amb tu.",

      backProducts: "← Tornar als productes",

      yourOrder: "LA TEVA COMANDA",

      finishPurchase: "Finalitzar la compra",

      checkoutIntro: "Completa les teves dades per finalitzar la teva comanda de demostració.",

      deliveryData: "Dades de lliurament",

      fullName: "Nom complet",

      email: "Correu electrònic",

      country: "País",

      paymentMethod: "Mètode de pagament",

      card: "Targeta",

      bank: "Transferència bancària",

      demoNote: "Demostració escolar: no es fan càrrecs reals ni es processen dades bancàries.",

      confirmPurchase: "Confirmar la compra",

      summary: "RESUM",

      assistant: "Assistent virtual",

      chatWelcome: "Hola! Soc aquí per ajudar-te. Pregunta'm sobre els nostres productes.",

      chatFootnote: "Assistent virtual de Mazachoc",

      myCart: "La meva cistella",

      footerText: "Fet amb dedicació i inspiració mexicana.",

      successTitle: "Compra realitzada!",

      successText: "La teva compra de demostració s'ha realitzat correctament.",

      successDemo: "Recorda: és una compra simulada per a fins escolars.",

      accept: "Acceptar",

      deliveryTomorrow: "La teva comanda arribaria el:",

      choosePayment: "Selecciona un mètode de pagament.",

      completeData: "Completa el teu nom, correu i país.",

      invalidEmail: "Escriu una adreça de correu electrònic vàlida.",

      noProducts: "Afegeix algun producte abans de continuar.",

      cardDemo: "Targeta de demostració. No es farà cap càrrec.",

      bankDemo: "Aquestes dades són completament fictícies i no permeten fer transferències.",

      paypalDemo: "Pagament de demostració amb PayPal. No s'obrirà cap compte ni es farà cap càrrec.",

      bizumDemo: "Pagament de demostració amb Bizum. No es farà cap càrrec.",

      cardNumber: "Número de targeta (només demostració)",

      cardHolder: "Titular de la targeta",

      expiry: "Caducitat",

      cvv: "CVV",

      fakeBank: "DADES BANCÀRIES FICTÍCIES",

      fakeHolder: "Titular",

      fakeAccount: "Compte",

      fakeClabe: "CLABE",

      fakeReference: "Referència",

      copyBank: "Copiar dades fictícies",

      copied: "Dades copiades.",

      cardPlaceholder: "0000 0000 0000 0000",

      demoCardHolder: "NOM DE DEMOSTRACIÓ",

      demoExpiry: "MM/AA",

      demoCvv: "000",

      remove: "Eliminar",

      quantity: "Quantitat",

      greeting: "Hola! Soc l'assistent de Mazachoc. Què t'agradaria saber?",

      botProduct: "Mazachoc és una proposta mexicana que combina el tradicional massapà de cacauet amb una cobertura de xocolata. Té una forma especial de flor de quatre pètals.",

      botFlavors: "Tenim dos sabors: Cacauet intens, amb xocolata amb llet, i Cacauet suau, amb xocolata blanca.",

      botPrices: "La presentació individual costa $25 MXN, la caixa de 3 costa $70 MXN i la caixa de 6 costa $145 MXN.",

      botShipping: "En aquesta demostració es mostra un lliurament l'endemà. Els temps i costos d'enviament internacional estan pendents de confirmació.",

      botPayments: "Pots seleccionar targeta, transferència bancària, PayPal o Bizum. Tots són mètodes de demostració, sense càrrecs reals.",

      botOrigin: "Mazachoc és una marca mexicana originària de Ciudad Juárez, Chihuahua. El destí d'exportació considerat és Espanya.",

      botBuy: "Per comprar, entra a Productes, tria una presentació, selecciona el teu sabor i afegeix-lo a la cistella. Després continua amb la compra.",

      botThanks: "Gràcies per visitar Mazachoc! Esperem que gaudeixis dels nostres productes.",

      botFallback: "Puc ajudar-te amb informació de Mazachoc, sabors, preus, presentacions, enviaments i mètodes de pagament. Què t'agradaria saber?"

   }
};
// ============================================
// ESTADO DE LA PÁGINA
// ============================================

let currentLanguage = "es";
let currentCurrency = "MXN";
let cart = [];

const $ = (selector) => document.querySelector(selector);
const $$ = (selector) => document.querySelectorAll(selector);

function t(key) {
   return translations[currentLanguage]?.[key] || translations.es[key] || key;
}

// ============================================
// IDIOMAS
// ============================================

function applyTranslations() {
   document.documentElement.lang = currentLanguage;

   $$("[data-i18n]").forEach(element => {
      const key = element.dataset.i18n;
      const translation = t(key);
      if (translation) element.innerHTML = translation;
   });

   $("#chatInput").placeholder =
      currentLanguage === "en" ? "Type your question..." :
      currentLanguage === "ca" ? "Escriu la teva pregunta..." :
      "Escribe tu pregunta...";

   $("#buyerName").placeholder =
      currentLanguage === "en" ? "Your name" :
      currentLanguage === "ca" ? "El teu nom" : "Tu nombre";

   $("#buyerEmail").placeholder =
      currentLanguage === "en" ? "email@example.com" :
      currentLanguage === "ca" ? "correu@exemple.com" : "correo@ejemplo.com";

   $("#buyerCountry").placeholder =
      currentLanguage === "en" ? "Delivery country" :
      currentLanguage === "ca" ? "País de lliurament" : "País de entrega";

   updatePrices();
   renderCart();
   renderCheckoutCart();
   updateDeliveryDates();
}

$("#languageSelect").addEventListener("change", event => {
   currentLanguage = event.target.value;
   applyTranslations();
   refreshChat();
});

// ============================================
// MONEDAS Y PRECIOS
// ============================================

function formatPrice(amount) {
   const converted = amount * exchangeRates[currentCurrency];
   const locale =
      currentLanguage === "en" ? "en-US" :
      currentLanguage === "ca" ? "ca-ES" : "es-MX";

   return new Intl.NumberFormat(locale, {
      style: "currency",
      currency: currentCurrency
   }).format(converted);
}

function updatePrices() {
   $$("[data-presentation-price]").forEach(element => {
      const presentation = element.dataset.presentationPrice;
      element.textContent = formatPrice(prices[presentation]);
   });
}

$("#currencySelect").addEventListener("change", event => {
   currentCurrency = event.target.value;
   updatePrices();
   renderCart();
   renderCheckoutCart();
});

// ============================================
// NAVEGACIÓN
// ============================================

function showSection(sectionId) {
   $$(".page-section").forEach(section => {
      section.hidden = section.id !== sectionId;
      section.classList.toggle("active-section", section.id === sectionId);
   });

   $$(".nav-button").forEach(button => {
      button.classList.toggle("active", button.dataset.section === sectionId);
   });

   window.scrollTo({ top: 0, behavior: "smooth" });
}

$$(".nav-button, .back-home").forEach(button => {
   button.addEventListener("click", () => {
      showSection(button.dataset.section);
   });
});

$$("[data-go]").forEach(button => {
   button.addEventListener("click", () => {
      showSection(button.dataset.go);
   });
});

// ============================================
// FECHA DE ENTREGA DE DEMOSTRACIÓN
// ============================================

function getDeliveryDate() {
   const date = new Date();
   date.setDate(date.getDate() + 1);
   return date;
}

function formatDeliveryDate() {
   const locale =
      currentLanguage === "en" ? "en-US" :
      currentLanguage === "ca" ? "ca-ES" : "es-MX";

   return new Intl.DateTimeFormat(locale, {
      weekday: "long",
      day: "numeric",
      month: "long",
      year: "numeric"
   }).format(getDeliveryDate());
}

function updateDeliveryDates() {
   const deliveryText = `${t("deliveryTomorrow")} ${formatDeliveryDate()}`;
   $("#cartDeliveryDate").textContent = deliveryText;
   $("#checkoutDeliveryDate").textContent = deliveryText;
}

// ============================================
// PRODUCTOS Y CARRITO
// ============================================

function getPresentationName(presentation) {
   return t(presentation);
}

function getFlavorName(flavor) {
   return flavor === "intenso" ? t("intense") : t("soft");
}

function getCartCount() {
   return cart.reduce((total, item) => total + item.quantity, 0);
}

function getCartTotal() {
   return cart.reduce((total, item) => {
      return total + prices[item.presentation] * item.quantity;
   }, 0);
}

$$(".add-flavor-button").forEach(button => {
   button.addEventListener("click", () => {
      const presentation = button.dataset.presentation;
      const flavor = document.getElementById(button.dataset.select).value;

      const existingItem = cart.find(item =>
         item.presentation === presentation && item.flavor === flavor
      );

      if (existingItem) {
         existingItem.quantity++;
      } else {
         cart.push({
            presentation,
            flavor,
            quantity: 1
         });
      }

      renderCart();
      showAddedFeedback(button);
   });
});

function showAddedFeedback(button) {
   const originalText = button.textContent;
   button.textContent = t("added");
   button.classList.add("added-feedback");

   setTimeout(() => {
      button.textContent = originalText;
      button.classList.remove("added-feedback");
   }, 1300);

   $("#cartPanel").scrollIntoView({
      behavior: "smooth",
      block: "nearest"
   });
}

function renderCart() {
   const container = $("#cartContents");

   $("#cartCount").textContent = getCartCount();
   $("#cartPanelTotal").textContent = formatPrice(getCartTotal());

   if (cart.length === 0) {
      container.innerHTML = `<p class="empty-cart">${t("emptyCart")}</p>`;
   } else {
      container.innerHTML = cart.map((item, index) => `
         <div class="cart-item">
            <div>
               <strong>${getPresentationName(item.presentation)}</strong>
               <p>${getFlavorName(item.flavor)}</p>
               <small>${t("quantity")}: ${item.quantity}</small>
            </div>
            <div class="cart-controls">
               <button type="button" data-cart-action="minus" data-index="${index}" aria-label="Restar">−</button>
               <button type="button" data-cart-action="plus" data-index="${index}" aria-label="Sumar">+</button>
               <strong>${formatPrice(prices[item.presentation] * item.quantity)}</strong>
               <button type="button" data-cart-action="remove" data-index="${index}">${t("remove")}</button>
            </div>
         </div>
      `).join("");
   }

   renderCheckoutCart();
   updateDeliveryDates();
}

$("#cartContents").addEventListener("click", event => {
   const button = event.target.closest("[data-cart-action]");
   if (!button) return;

   const index = Number(button.dataset.index);
   const item = cart[index];
   if (!item) return;

   if (button.dataset.cartAction === "plus") {
      item.quantity++;
   } else if (button.dataset.cartAction === "minus") {
      item.quantity--;
      if (item.quantity <= 0) cart.splice(index, 1);
   } else if (button.dataset.cartAction === "remove") {
      cart.splice(index, 1);
   }

   renderCart();
});

function renderCheckoutCart() {
   const container = $("#cartItems");

   if (!container) return;

   if (cart.length === 0) {
      container.innerHTML = `<p class="empty-cart">${t("emptyCart")}</p>`;
   } else {
      container.innerHTML = cart.map(item => `
         <div class="cart-item">
            <div>
               <strong>${getPresentationName(item.presentation)}</strong>
               <p>${getFlavorName(item.flavor)} · ${t("quantity")}: ${item.quantity}</p>
            </div>
            <strong>${formatPrice(prices[item.presentation] * item.quantity)}</strong>
         </div>
      `).join("");
   }

   $("#cartTotal").textContent = formatPrice(getCartTotal());
}
// ============================================
// ACCESO AL CARRITO Y CHECKOUT
// ============================================

$("#goToCheckout").addEventListener("click", () => {
   if (cart.length === 0) {
      alert(t("noProducts"));
      return;
   }

   showSection("checkout");
   renderCheckoutCart();
});

$("#cartButton").addEventListener("click", () => {
   showSection("productos");
   setTimeout(() => {
      $("#cartPanel").scrollIntoView({ behavior: "smooth" });
   }, 100);
});

// ============================================
// MÉTODOS DE PAGO DE DEMOSTRACIÓN
// ============================================

function showPaymentDetails(method) {
   const container = $("#paymentDetails");

   if (method === "card") {
      container.innerHTML = `
         <div class="payment-demo-card">
            <h4>MAZACHOC <span>✧</span></h4>
            <p>${t("cardDemo")}</p>
            <label>${t("cardNumber")}</label>
            <input type="text" value="0000 0000 0000 0000" readonly>
            <label>${t("cardHolder")}</label>
            <input type="text" value="${t("demoCardHolder")}" readonly>
            <div class="payment-fields-row">
               <div>
                  <label>${t("expiry")}</label>
                  <input type="text" value="MM/AA" readonly>
               </div>
               <div>
                  <label>${t("cvv")}</label>
                  <input type="text" value="000" readonly>
               </div>
            </div>
            <p class="demo-note">${t("demoNote")}</p>
         </div>
      `;
      return;
   }

   if (method === "bank") {
      container.innerHTML = `
         <div class="payment-demo-card">
            <h4>${t("fakeBank")}</h4>
            <p><strong>${t("fakeHolder")}:</strong> MAZACHOC - TITULAR FICTICIO</p>
            <p><strong>${t("fakeAccount")}:</strong> 0000000000</p>
            <p><strong>${t("fakeClabe")}:</strong> 000000000000000000</p>
            <p><strong>${t("fakeReference")}:</strong> MAZACHOC-DEMO</p>
            <p class="demo-note">${t("bankDemo")}</p>
            <button type="button" id="copyBankDetails" class="gold-button">${t("copyBank")}</button>
            <p id="bankCopyMessage" aria-live="polite"></p>
         </div>
      `;

      $("#copyBankDetails").addEventListener("click", async () => {
         const fakeDetails =
            "MAZACHOC - DATOS FICTICIOS\n" +
            "Titular: MAZACHOC - TITULAR FICTICIO\n" +
            "Cuenta: 0000000000\n" +
            "CLABE: 000000000000000000\n" +
            "Referencia: MAZACHOC-DEMO";

         try {
            await navigator.clipboard.writeText(fakeDetails);
            $("#bankCopyMessage").textContent = t("copied");
         } catch {
            $("#bankCopyMessage").textContent = fakeDetails;
         }
      });

      return;
   }

   if (method === "paypal") {
      container.innerHTML = `
         <div class="payment-demo-card">
            <h4>PayPal</h4>
            <p>${t("paypalDemo")}</p>
         </div>
      `;
      return;
   }

   if (method === "bizum") {
      container.innerHTML = `
         <div class="payment-demo-card">
            <h4>Bizum</h4>
            <p>${t("bizumDemo")}</p>
         </div>
      `;
   }
}

$$('input[name="paymentMethod"]').forEach(radio => {
   radio.addEventListener("change", () => {
      showPaymentDetails(radio.value);
   });
});

// ============================================
// CONFIRMACIÓN DE COMPRA SIMULADA
// ============================================

$("#payButton").addEventListener("click", () => {
   const message = $("#paymentMessage");
   message.textContent = "";

   const name = $("#buyerName").value.trim();
   const email = $("#buyerEmail").value.trim();
   const country = $("#buyerCountry").value.trim();
   const payment = $('input[name="paymentMethod"]:checked');

   if (cart.length === 0) {
      message.textContent = t("noProducts");
      return;
   }

   if (!name || !email || !country) {
      message.textContent = t("completeData");
      return;
   }

   const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

   if (!emailPattern.test(email)) {
      message.textContent = t("invalidEmail");
      return;
   }

   if (!payment) {
      message.textContent = t("choosePayment");
      return;
   }

   $("#successDelivery").textContent =
      `${t("deliveryTomorrow")} ${formatDeliveryDate()}`;

   $("#successModal").hidden = false;

   cart = [];
   renderCart();

   $("#buyerName").value = "";
   $("#buyerEmail").value = "";
   $("#buyerCountry").value = "";

   $$('input[name="paymentMethod"]').forEach(input => {
      input.checked = false;
   });

   $("#paymentDetails").innerHTML = "";
});

$("#successClose").addEventListener("click", () => {
   $("#successModal").hidden = true;
   showSection("inicio");
});

// Cerrar modal al hacer clic fuera de la ventana.
$("#successModal").addEventListener("click", event => {
   if (event.target === $("#successModal")) {
      $("#successModal").hidden = true;
      showSection("inicio");
   }
});

// ============================================
// CHAT DE AYUDA
// ============================================

const chatWindow = $("#chatWindow");
const chatMessages = $("#chatMessages");

function addChatMessage(message, sender) {
   const messageElement = document.createElement("div");
   messageElement.className = `chat-message ${sender}`;
   messageElement.textContent = message;

   chatMessages.appendChild(messageElement);
   chatMessages.scrollTop = chatMessages.scrollHeight;
}

function addBotMessage(message) {
   addChatMessage(message, "bot");
}

function refreshChat() {
   chatMessages.innerHTML = "";
   addBotMessage(t("greeting"));
}

$("#chatToggle").addEventListener("click", () => {
   chatWindow.hidden = !chatWindow.hidden;

   if (!chatWindow.hidden && chatMessages.children.length === 0) {
      addBotMessage(t("greeting"));
   }

   if (!chatWindow.hidden) {
      $("#chatInput").focus();
   }
});

$("#chatClose").addEventListener("click", () => {
   chatWindow.hidden = true;
});
function getBotResponse(message) {
  const text = message
    .toLowerCase()
    .normalize("NFD")
    .replace(/[\u0300-\u036f]/g, "");

  // Fecha de entrega
  if (/cuando llega|que dia llega|que dia llegara|fecha de entrega|dia de entrega|cuando recibo|cuando recibire|llegara mi compra|llega mi pedido|entrega de mi pedido|cuando recibire mi compra|dia que llega|fecha de mi pedido|cuando llega la caja/.test(text)) {
    return `${t("deliveryTomorrow")} ${formatDeliveryDate()}. ${t("botShipping")}`;
  }

  // Ingredientes y alergias
  if (/ingrediente|ingredientes|contiene|hecho de|de que esta hecho|cacahuate|cacahuete|alergia|alergen|mani|peanut/.test(text)) {
    return currentLanguage === "en"
      ? "Mazachoc is made with traditional peanut mazapan and a chocolate coating. It contains peanuts, so it is not suitable for people with peanut allergies. The complete ingredient and allergen list must be confirmed from the final recipe."
      : currentLanguage === "ca"
      ? "Mazachoc està fet amb massapà tradicional de cacauet i una cobertura de xocolata. Conté cacauet i no és adequat per a persones amb al·lèrgia al cacauet. La llista completa d'ingredients i al·lèrgens s'ha de confirmar amb la recepta final."
      : "Mazachoc está elaborado con mazapán tradicional de cacahuate y una cubierta de chocolate. Contiene cacahuate, por lo que no es adecuado para personas con alergia al cacahuate. La lista completa de ingredientes y alérgenos debe confirmarse con la receta final.";
  }

  // Mercado y Google Trends
  if (/google trends|tendencias|interes de busqueda|busqueda|mercado meta|mercado mexicano|mercado espanol|mercado de espana/.test(text)) {
    return currentLanguage === "en"
      ? "The market section includes Google Trends links for Mexico and Spain. Trends shows relative search interest from 0 to 100, not actual sales or the exact number of buyers. Compare both countries using the same period and filters."
      : currentLanguage === "ca"
      ? "La secció de mercat inclou enllaços de Google Trends per a Mèxic i Espanya. Trends mostra l'interès relatiu de cerca de 0 a 100, no les vendes reals ni el nombre exacte de compradors. Compara els dos països amb el mateix període i filtres."
      : "La sección de mercado incluye enlaces de Google Trends para México y España. Trends muestra el interés relativo de búsqueda de 0 a 100, no las ventas reales ni el número exacto de compradores. Para comparar ambos países hay que usar el mismo periodo y los mismos filtros.";
  }

  // Competencia / benchmarking
  if (/benchmark|competencia|competidores|reese|ferrero|rocher/.test(text)) {
    return currentLanguage === "en"
      ? "Our qualitative benchmarking compares Reese's, known for peanut butter and chocolate, with Ferrero Rocher, known for premium chocolate and gift packaging. Mazachoc can stand out through its Mexican peanut mazapan, four-petal flower shape and shareable boxes."
      : currentLanguage === "ca"
      ? "El nostre benchmarking qualitatiu compara Reese's, conegut per la combinació de cacauet i xocolata, amb Ferrero Rocher, conegut per la xocolata i l'envàs de regal. Mazachoc es pot diferenciar pel massapà mexicà de cacauet, la forma de flor de quatre pètals i les capses per compartir."
      : "Nuestro benchmarking cualitativo compara a Reese’s, conocido por combinar cacahuate y chocolate, con Ferrero Rocher, reconocido por su chocolate y presentación para regalo. Mazachoc puede diferenciarse por su mazapán mexicano, su forma de flor de cuatro pétalos y sus cajas para compartir.";
  }

  // Ficha técnica
  if (/ficha tecnica|especificaciones|peso neto|vida util|caducidad|conservacion|tabla nutrimental|informacion tecnica/.test(text)) {
    return currentLanguage === "en"
      ? "The technical sheet describes Mazachoc as peanut mazapan with a chocolate coating, shaped like a four-petal flower. It comes in individual, 3-piece and 6-piece presentations, with milk or white chocolate. Net weight, full ingredients, nutrition facts, shelf life and storage conditions still need to be confirmed from the final product."
      : currentLanguage === "ca"
      ? "La fitxa tècnica descriu Mazachoc com a massapà de cacauet amb cobertura de xocolata, en forma de flor de quatre pètals. Hi ha presentacions individual, de 3 i de 6 peces, amb xocolata amb llet o blanca. Cal confirmar el pes net, els ingredients, la informació nutricional, la caducitat i la conservació."
      : "La ficha técnica describe a Mazachoc como un mazapán de cacahuate con cubierta de chocolate, en forma de flor de cuatro pétalos. Hay presentación individual, caja de 3 y caja de 6, con chocolate con leche o blanco. El peso neto, ingredientes completos, tabla nutrimental, caducidad y conservación todavía deben confirmarse con el producto final.";
  }

  // Costos y logística
  if (/logistica|costo logistico|costos logisticos|transporte internacional|empaque de exportacion|embalaje|costeo|cuanto cuesta enviar/.test(text)) {
    return currentLanguage === "en"
      ? "The school example uses: $1,000 MXN merchandise + $150 MXN export packaging + $850 MXN estimated transport = $2,000 MXN. These are illustrative amounts, not a real carrier quote. Replace them with current quotes before a real shipment."
      : currentLanguage === "ca"
      ? "L'exemple escolar utilitza: 1.000 MXN de mercaderia + 150 MXN d'embalatge d'exportació + 850 MXN de transport estimat = 2.000 MXN. Són imports il·lustratius, no una cotització real. Cal substituir-los per cotitzacions vigents abans d'un enviament real."
      : "El ejemplo escolar utiliza: $1,000 MXN de mercancía + $150 MXN de empaque de exportación + $850 MXN de transporte estimado = $2,000 MXN. Son cantidades ilustrativas, no una cotización real de paquetería. Antes de un envío real se deben sustituir por cotizaciones vigentes.";
  }

  // Incoterm DAP
  if (/\bdap\b|incoterm|entregado en lugar/.test(text)) {
    return currentLanguage === "en"
      ? "DAP means Delivered at Place. The seller arranges and pays transport to the named destination, ready for unloading. The buyer is responsible for unloading and, where applicable, import clearance and import duties. The exact delivery place must be agreed."
      : currentLanguage === "ca"
      ? "DAP significa Lliurat al Lloc. El venedor organitza i paga el transport fins al lloc acordat, amb la mercaderia preparada per descarregar. El comprador s'encarrega de la descàrrega i, si correspon, dels tràmits i impostos d'importació. Cal acordar el lloc exacte de lliurament."
      : "DAP significa Entregado en Lugar. El vendedor organiza y paga el transporte hasta el destino acordado, con la mercancía lista para descargar. El comprador se encarga de la descarga y, cuando corresponda, de los trámites y pagos de importación. Se debe acordar el lugar exacto de entrega.";
  }

  // Fracción arancelaria
  if (/fraccion arancelaria|clasificacion arancelaria|tigie|hs code|codigo arancelario|partida arancelaria/.test(text)) {
    return currentLanguage === "en"
      ? "Mazachoc's tariff classification is only a reference and is pending confirmation. Its composition, proportions and presentation must be reviewed under the current TIGIE by a qualified customs classification specialist before any real customs declaration."
      : currentLanguage === "ca"
      ? "La classificació aranzelària de Mazachoc és només orientativa i està pendent de confirmació. La composició, les proporcions i la presentació s'han de revisar segons la TIGIE vigent amb un especialista abans de qualsevol declaració duanera real."
      : "La fracción arancelaria de Mazachoc es únicamente referencial y está pendiente de confirmación. Su composición, proporciones y presentación deben revisarse conforme a la TIGIE vigente con un especialista en clasificación antes de utilizarla en un despacho aduanero real.";
  }

  // Garantías y devoluciones
  if (/garantia|garantias|devolucion|devoluciones|producto danado|producto equivocado|pedido incorrecto|reembolso|reclamacion|reclamo/.test(text)) {
    return currentLanguage === "en"
      ? "If the product arrives damaged or incorrect, contact us with your order number, a description of the issue and photos of the product or packaging. The team will review the case and contact you with a possible solution. This is a proposed school policy; final terms must be established before real sales."
      : currentLanguage === "ca"
      ? "Si el producte arriba malmès o és incorrecte, contacta'ns amb el número de comanda, una descripció del problema i fotografies del producte o de l'embalatge. L'equip revisarà el cas i et contactarà amb una possible solució. És una política escolar proposada; cal definir les condicions finals abans de vendre."
      : "Si el producto llega dañado o es incorrecto, comunícate con nosotros e incluye tu número de pedido, una descripción del problema y fotografías del producto o empaque. El equipo revisará el caso y te contactará para ofrecer una posible solución. Es una política propuesta para el proyecto escolar; las condiciones definitivas deben establecerse antes de vender.";
  }

  // Privacidad y datos
  if (/privacidad|datos personales|datos del cliente|aviso de privacidad|arco|proteccion de datos/.test(text)) {
    return currentLanguage === "en"
      ? "For this school demo, customer name and email are intended only for responding to requests and demo orders. Do not enter real card numbers, passwords or bank details. A real store would need a complete privacy notice explaining the responsible party, purposes and how users can exercise their data rights."
      : currentLanguage === "ca"
      ? "En aquesta demostració escolar, el nom i el correu del client només s'utilitzarien per respondre sol·licituds i comandes de demostració. No introdueixis números de targeta, contrasenyes ni dades bancàries reals. Una botiga real necessitaria un avís de privacitat complet."
      : "En esta demostración escolar, el nombre y correo del cliente se utilizarían únicamente para responder solicitudes y dar seguimiento a pedidos de prueba. No ingreses números de tarjeta, contraseñas ni datos bancarios reales. Una tienda real necesitaría un aviso de privacidad completo que explique quién trata los datos, para qué y cómo ejercer los derechos correspondientes.";
  }

  // QR y contacto
  if (/\bqr\b|codigo qr|escanear|escanear codigo/.test(text)) {
    return currentLanguage === "en"
      ? "The QR code in the Market and Logistics section opens an email addressed to Mazachocmexicano@gmail.com. You can also contact us by phone at 6562399500."
      : currentLanguage === "ca"
      ? "El codi QR de la secció Mercat i logística prepara un correu adreçat a Mazachocmexicano@gmail.com. També ens pots contactar al telèfon 6562399500."
      : "El código QR de la sección Mercado y logística prepara un correo dirigido a Mazachocmexicano@gmail.com. También puedes contactarnos al teléfono 6562399500.";
  }

  // Contacto y reportes
  if (/reporte|reportar|queja|problema|atencion al cliente|contactar|contacto|comunicarme|hablar con alguien/.test(text)) {
    return currentLanguage === "en"
      ? "To report a problem, contact us at Mazachocmexicano@gmail.com, by phone at 6562399500, or on Facebook and Instagram: Mazachoc.06. Include your order details and explain what happened."
      : currentLanguage === "ca"
      ? "Per informar d'un problema, contacta'ns a Mazachocmexicano@gmail.com, al telèfon 6562399500 o a Facebook i Instagram: Mazachoc.06. Inclou les dades de la comanda i explica què ha passat."
      : "¡Claro! Para reportar un problema puedes escribir a Mazachocmexicano@gmail.com, llamar al 6562399500 o contactarnos por Facebook e Instagram: Mazachoc.06. Incluye los datos de tu pedido y explica qué sucedió.";
  }

  // Horarios y atención
  if (/horario|horarios|abren|abierto|atienden|atencion/.test(text)) {
    return currentLanguage === "en"
      ? "You can contact the Mazachoc team by email or social media. We will review your message and get back to you."
      : currentLanguage === "ca"
      ? "Pots contactar amb l'equip Mazachoc per correu electrònic o xarxes socials. Revisarem el teu missatge."
      : "Puedes comunicarte con el equipo Mazachoc por correo electrónico o redes sociales. Revisaremos tu mensaje y te atenderemos lo antes posible.";
  }

  // Precios
  if (/precio|precios|cuanto cuesta|cuanto valen|cuesta|cost|price/.test(text)) return t("botPrices");

  // Sabores
  if (/sabor|sabores|chocolate blanco|chocolate con leche|flavor/.test(text)) return t("botFlavors");

  // Ficha técnica: composición, pesos, medidas, conservación y vida útil propuesta.
  if (/composicion|proporcion|porcentaje|cuanto.*chocolate|cuanto.*mazapan|peso|gramos|medidas|dimensiones|vida util|caducidad|conservacion|cuanto dura|cuanto pesa/.test(text)) {
    return currentLanguage === "en"
      ? "The proposed composition is 80% peanut marzipan and 20% chocolate coating. Proposed net weights are 35 g for the individual piece, 105 g for the box of 3 and 210 g for the box of 6. Proposed package dimensions are 6 × 6 × 2 cm, 12 × 8 × 4 cm and 16 × 12 × 4 cm, respectively. A 90-day shelf life is only an initial school-project estimate and has not been validated. Keep in a cool, dry place. The product contains peanuts; check the final ingredient and allergen information before consumption."
      : currentLanguage === "ca"
      ? "La composició proposada és 80% de massapà de cacauet i 20% de cobertura de xocolata. Els pesos nets proposats són 35 g per a la peça individual, 105 g per a la capsa de 3 i 210 g per a la capsa de 6. Les mides proposades dels envasos són 6 × 6 × 2 cm, 12 × 8 × 4 cm i 16 × 12 × 4 cm, respectivament. Els 90 dies de vida útil són només una estimació inicial del projecte escolar i no s'han validat. Conserva el producte en un lloc fresc i sec. Conté cacauet; cal revisar els ingredients i al·lèrgens finals abans de consumir-lo."
      : "La composición propuesta es 80% de mazapán de cacahuate y 20% de cubierta de chocolate. Los pesos netos propuestos son 35 g para la pieza individual, 105 g para la caja de 3 y 210 g para la caja de 6. Las medidas propuestas de los empaques son 6 × 6 × 2 cm, 12 × 8 × 4 cm y 16 × 12 × 4 cm, respectivamente. Los 90 días de vida útil son solo una estimación inicial del proyecto escolar y todavía no están validados. Se recomienda conservar en un lugar fresco y seco. Contiene cacahuate; se debe revisar la lista final de ingredientes y alérgenos antes de consumirlo.";
  }

  // Presentaciones y tamaños
  if (/presentacion|presentaciones|tamano|tamanos|caja|cajas|individual|piezas|cuantas piezas/.test(text)) {
    return currentLanguage === "en"
      ? "We offer three presentations: individual, a box of 3 pieces and a box of 6 pieces. You can choose your favorite flavor in each one."
      : currentLanguage === "ca"
      ? "Oferim tres presentacions: individual, capsa de 3 peces i capsa de 6 peces. Pots triar el teu sabor preferit."
      : "Tenemos tres presentaciones: individual, caja de 3 piezas y caja de 6 piezas. En cada presentación puedes elegir tu sabor favorito.";
  }

  // Envíos
  if (/envio|envios|entrega|shipping|delivery|espana|internacional|cuanto tarda/.test(text)) return t("botShipping");

  // Pagos
  if (/pago|pagos|tarjeta|transferencia|paypal|bizum|metodo de pago|como pagar/.test(text)) return t("botPayments");

  // Compra
  if (/comprar|compra|como hago un pedido|como pedir|pedido|carrito|agregar/.test(text)) return t("botBuy");

  // Origen y exportación
  if (/origen|mexico|ciudad juarez|chihuahua|exportacion|de donde/.test(text)) return t("botOrigin");

  // Producto y marca
  if (/mazachoc|producto|productos|que venden|que es|mazapan|marca/.test(text)) return t("botProduct");

  // Redes sociales y datos de contacto
  if (/instagram|facebook|redes sociales|pagina|correo|telefono|numero/.test(text)) {
    return currentLanguage === "en"
      ? "Find us on Instagram and Facebook as Mazachoc.06. Email Mazachocmexicano@gmail.com or call 6562399500."
      : currentLanguage === "ca"
      ? "Ens pots trobar a Instagram i Facebook com a Mazachoc.06. Escriu a Mazachocmexicano@gmail.com o truca al 6562399500."
      : "Puedes encontrarnos en Instagram y Facebook como Mazachoc.06. También puedes escribirnos a Mazachocmexicano@gmail.com o llamarnos al 6562399500.";
  }

  // Agradecimientos
  if (/gracias|muchas gracias|thank you|merci/.test(text)) return t("botThanks");

  // Saludos
  if (/hola|buenos dias|buenas tardes|buenas noches|hello|hi|hey/.test(text)) return t("greeting");

  // Respuesta general
  return currentLanguage === "en"
    ? "I can help with the product, ingredients and allergens, prices, flavors, delivery, payments, Google Trends, competitors, technical details, logistics, DAP, tariff classification, returns, privacy and contact. What would you like to know?"
    : currentLanguage === "ca"
    ? "Et puc ajudar amb el producte, ingredients i al·lèrgens, preus, sabors, lliurament, pagaments, Google Trends, competidors, fitxa tècnica, logística, DAP, classificació aranzelària, devolucions, privacitat i contacte. Què t'agradaria saber?"
    : "Puedo ayudarte con el producto, ingredientes y alérgenos, precios, sabores, entregas, pagos, Google Trends, competencia, ficha técnica, logística, DAP, fracción arancelaria, garantías, privacidad y contacto. ¿Qué te gustaría saber?";
}
function sendChatMessage() {
   const input = $("#chatInput");
   const message = input.value.trim();

   if (!message) return;

   addChatMessage(message, "user");
   input.value = "";

   const typing = document.createElement("div");
   typing.className = "chat-message bot";
   typing.textContent = "...";
   chatMessages.appendChild(typing);
   chatMessages.scrollTop = chatMessages.scrollHeight;

   setTimeout(() => {
      typing.remove();
      addBotMessage(getBotResponse(message));
   }, 450);
}

$("#sendChat").addEventListener("click", sendChatMessage);

$("#chatInput").addEventListener("keydown", event => {
   if (event.key === "Enter") {
      sendChatMessage();
   }
});

// ============================================
// INICIALIZACIÓN
// ============================================

function initializeMazachoc() {
   $("#languageSelect").value = "es";
   $("#currencySelect").value = "MXN";

   currentLanguage = "es";
   currentCurrency = "MXN";

   applyTranslations();
   renderCart();
   renderCheckoutCart();
   updateDeliveryDates();
   showSection("inicio");
}

initializeMazachoc();

// ============================================================
// TRADUCCIÓN COMPLETA DEL APARTADO "MÁS INFORMACIÓN"
// Español / English / Català
// ============================================================

(function () {
  "use strict";

  const moreInfoTranslations = {
    es: {
      eyebrow: "MAZACHOC",
      title: "Más información",
      intro: "Conoce más sobre nuestro producto, su comercialización y nuestra propuesta internacional.",
      languageLabel: "Seleccionar idioma / Select language / Selecciona l'idioma:",
      cards: [
        ["Investigación de mercado", "Conoce la comparación de México y España mediante Google Trends.", "Consultar"],
        ["Benchmarking internacional", "Conoce los productos de otras marcas internacionales.", "Consultar"],
        ["Ficha técnica", "Consulta los ingredientes, características, pesos y presentaciones.", "Consultar"],
        ["Precios internacionales", "Consulta los precios de Mazachoc en pesos, dólares y euros.", "Consultar"],
        ["Clasificación arancelaria", "Conoce la posible clasificación del producto para comercio exterior.", "Consultar"],
        ["Costos logísticos", "Calcula un ejemplo de los costos de envío internacional.", "Consultar"],
        ["Incoterm DAP", "Conoce las responsabilidades del vendedor y del comprador.", "Consultar"],
        ["Garantías y devoluciones", "Consulta cómo atender daños, errores o inconvenientes con los pedidos.", "Consultar"],
        ["Aviso de privacidad", "Conoce cómo se contempla el uso de los datos en esta demostración.", "Consultar"]
      ]
    },

    en: {
      eyebrow: "MAZACHOC",
      title: "More Information",
      intro: "Learn more about our product, its marketing and our international proposal.",
      languageLabel: "Select language:",
      cards: [
        ["Market Research", "Explore the comparison between Mexico and Spain using Google Trends.", "View"],
        ["International Benchmarking", "Discover products from other international brands.", "View"],
        ["Technical Data Sheet", "Check the ingredients, characteristics, weights and presentations.", "View"],
        ["International Prices", "Check Mazachoc prices in Mexican pesos, US dollars and euros.", "View"],
        ["Tariff Classification", "Learn about the possible classification of the product for foreign trade.", "View"],
        ["Logistics Costs", "Calculate an example of international shipping costs.", "Calculate"],
        ["DAP Incoterm", "Learn about the responsibilities of the seller and the buyer.", "View"],
        ["Warranties and Returns", "Find out how to handle damaged products, errors or order issues.", "View"],
        ["Privacy Notice", "Learn how personal data is handled in this demonstration.", "View"]
      ]
    },

    ca: {
      eyebrow: "MAZACHOC",
      title: "Més informació",
      intro: "Descobreix més sobre el nostre producte, la seva comercialització i la nostra proposta internacional.",
      languageLabel: "Selecciona l'idioma:",
      cards: [
        ["Estudi de mercat", "Coneix la comparació entre Mèxic i Espanya mitjançant Google Trends.", "Consultar"],
        ["Benchmarking internacional", "Descobreix els productes d'altres marques internacionals.", "Consultar"],
        ["Fitxa tècnica", "Consulta els ingredients, les característiques, els pesos i les presentacions.", "Consultar"],
        ["Preus internacionals", "Consulta els preus de Mazachoc en pesos, dòlars i euros.", "Consultar"],
        ["Classificació aranzelària", "Coneix la possible classificació del producte per al comerç exterior.", "Consultar"],
        ["Costos logístics", "Calcula un exemple dels costos d'enviament internacional.", "Calcular"],
        ["Incoterm DAP", "Coneix les responsabilitats del venedor i del comprador.", "Consultar"],
        ["Garanties i devolucions", "Consulta com gestionar els productes danyats, els errors o els problemes amb les comandes.", "Consultar"],
        ["Avís de privacitat", "Coneix com es contempla l'ús de les dades en aquesta demostració.", "Consultar"]
      ]
    }
  };

  function translateMoreInfo(language) {
    const section = document.getElementById("mas-informacion");
    if (!section) return;

    const selected = moreInfoTranslations[language] || moreInfoTranslations.es;

    const eyebrow = section.querySelector(".section-heading .eyebrow");
    const title = section.querySelector(".section-heading h2");
    const intro = section.querySelector(".section-heading > p");
    const languageLabel = section.querySelector(".more-info-language label");
    const cards = section.querySelectorAll(".extra-grid > .extra-card");

    if (eyebrow) eyebrow.textContent = selected.eyebrow;
    if (title) title.textContent = selected.title;
    if (intro) intro.textContent = selected.intro;
    if (languageLabel) languageLabel.textContent = selected.languageLabel;

    cards.forEach(function (card, index) {
      const translation = selected.cards[index];
      if (!translation) return;

      const heading = card.querySelector("h3");
      const paragraph = card.querySelector("p");
      const button = card.querySelector("button");

      if (heading) heading.textContent = translation[0];
      if (paragraph) paragraph.textContent = translation[1];
      if (button) button.textContent = translation[2];
    });
  }

  function connectMoreInfoLanguage() {
    const mainLanguage = document.getElementById("languageSelect");
    const moreInfoLanguage = document.getElementById("moreInfoLanguage");
    const section = document.getElementById("mas-informacion");

    if (!moreInfoLanguage || !section) return;

    function setLanguage(language, updateMain) {
      const validLanguage = moreInfoTranslations[language] ? language : "es";

      moreInfoLanguage.value = validLanguage;
      translateMoreInfo(validLanguage);

      if (updateMain && mainLanguage && mainLanguage.value !== validLanguage) {
        mainLanguage.value = validLanguage;
        mainLanguage.dispatchEvent(new Event("change", { bubbles: true }));
      }
    }

    moreInfoLanguage.addEventListener("change", function () {
      setLanguage(moreInfoLanguage.value, true);
    });

    if (mainLanguage) {
      mainLanguage.addEventListener("change", function () {
        setLanguage(mainLanguage.value, false);
      });
    }

    setLanguage(
      mainLanguage ? mainLanguage.value : moreInfoLanguage.value || "es",
      false
    );
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connectMoreInfoLanguage, { once: true });
  } else {
    connectMoreInfoLanguage();
  }
})();
// ============================================
// FLECHA: REGRESAR A MÁS INFORMACIÓN
// ============================================

document.addEventListener("DOMContentLoaded", function () {

    const apartados = [
        "investigacion-mercado",
        "benchmarking",
        "ficha-tecnica",
        "precios-internacionales",
        "clasificacion-arancelaria",
        "costos-logisticos",
        "incoterm-dap",
        "garantias",
        "privacidad"
    ];

    apartados.forEach(function(id) {

        const seccion = document.getElementById(id);
        if (!seccion) return;

        if (seccion.querySelector(".back-to-more-info")) return;

        const boton = document.createElement("button");

        boton.type = "button";
        boton.className = "back-home back-to-more-info";
        boton.textContent = "← Volver a Más información";

        boton.addEventListener("click", function() {
            showSection("mas-informacion");
        });

        const encabezado = seccion.querySelector(".section-heading");

        if (encabezado) {
            encabezado.prepend(boton);
        } else {
            seccion.prepend(boton);
        }

    });

});

// ============================================
// CONECTAR LOS 3 IDIOMAS EN TODA LA PÁGINA
// Y EN LA SECCIÓN "MÁS INFORMACIÓN"
// ============================================

(function () {
  function connectMazachocLanguages() {
    const mainLanguage = document.getElementById("languageSelect");
    const moreInfoLanguage = document.getElementById("moreInfoLanguage");

    if (!mainLanguage) return;

    function synchronizeLanguage(language) {
      const validLanguage = ["es", "en", "ca"].includes(language)
        ? language
        : "es";

      // Actualizar el idioma principal
      if (mainLanguage.value !== validLanguage) {
        mainLanguage.value = validLanguage;
      }

      // Aplicar las traducciones generales
      currentLanguage = validLanguage;
      applyTranslations();
      refreshChat();

      // Sincronizar el selector de Más información
      if (moreInfoLanguage) {
        moreInfoLanguage.value = validLanguage;
      }

      // Traducir también Más información
      if (typeof translateMoreInfo === "function") {
        translateMoreInfo(validLanguage);
      }
    }

    mainLanguage.addEventListener("change", function () {
      synchronizeLanguage(mainLanguage.value);
    });

    if (moreInfoLanguage) {
      moreInfoLanguage.addEventListener("change", function () {
        synchronizeLanguage(moreInfoLanguage.value);
      });
    }

    synchronizeLanguage(mainLanguage.value || "es");
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", connectMazachocLanguages);
  } else {
    connectMazachocLanguages();
  }
})();

// ============================================
// CALCULADORA DE COSTOS LOGÍSTICOS - MAZACHOC
// ============================================

function iniciarCalculadoraLogistica() {
  const boton = document.getElementById("calculateLogistics");

  if (!boton || boton.dataset.activado === "true") return;

  boton.dataset.activado = "true";

  boton.addEventListener("click", function () {
    const cantidad = Number(document.getElementById("logisticQuantity").value);
    const costoProducto = Number(document.getElementById("logisticProductCost").value);
    const transporte = Number(document.getElementById("logisticTransport").value);
    const seguro = Number(document.getElementById("logisticInsurance").value);
    const resultado = document.getElementById("logisticsResult");

    if (
      !Number.isFinite(cantidad) || cantidad < 1 ||
      !Number.isFinite(costoProducto) || costoProducto < 0 ||
      !Number.isFinite(transporte) || transporte < 0 ||
      !Number.isFinite(seguro) || seguro < 0
    ) {
      resultado.innerHTML = "<p>Por favor, ingresa cantidades válidas en todos los campos.</p>";
      return;
    }

    const costoProductos = cantidad * costoProducto;
    const costoTotal = costoProductos + transporte + seguro;
    const costoPorCaja = costoTotal / cantidad;
    const costoPorPieza = costoTotal / (cantidad * 6);

    const moneda = new Intl.NumberFormat("es-MX", {
      style: "currency",
      currency: "MXN"
    });

    resultado.innerHTML = `
      <h3>Resultado del cálculo estimado</h3>
      <p><strong>Cantidad de cajas:</strong> ${cantidad}</p>
      <p><strong>Costo de los productos:</strong> ${moneda.format(costoProductos)}</p>
      <p><strong>Transporte internacional:</strong> ${moneda.format(transporte)}</p>
      <p><strong>Seguro:</strong> ${moneda.format(seguro)}</p>
      <hr>
      <p><strong>Costo total estimado:</strong> ${moneda.format(costoTotal)}</p>
      <p><strong>Costo por caja:</strong> ${moneda.format(costoPorCaja)}</p>
      <p><strong>Costo por pieza:</strong> ${moneda.format(costoPorPieza)}</p>
    `;
  });
}

if (document.readyState === "loading") {
  document.addEventListener("DOMContentLoaded", iniciarCalculadoraLogistica);
} else {
  iniciarCalculadoraLogistica();
}
