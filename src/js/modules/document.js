 document.documentElement.classList.add("loaded");

 window.addEventListener("DOMContentLoaded", windowLoad);

 function windowLoad() {
   header.classList.add('is-load');
 };

 const cookiePopup = document.querySelector(".cookie-popup");

 const popupStorage = localStorage.getItem("cookie-popup");

 if (popupStorage !== null) {

   cookiePopup ? cookiePopup.classList.add("disabled") : "";
 }

 const menu = document.querySelector(".header__menu");

 const popupFormwr = document.querySelector(".popup-formwr");

 document.addEventListener("click", function (e) {

   const elementInteractive = e.target;

   if (elementInteractive.closest(".search")) {
     popupFormwr.classList.add("active");
   }

   if (elementInteractive.closest(".popup-formwr__close")) {
     popupFormwr.classList.remove("active");
   }

   if (elementInteractive.closest(".popup-formwr__exit")) {
     popupFormwr.classList.remove("active");
   }

   if (elementInteractive.closest(".faq__button")) {
     const accordion = elementInteractive.closest(".faq");
     const accordionBottom = accordion.querySelector(".faq__bottom");

     if (!elementInteractive.closest(".faq__button").classList.contains("faq__button_cmpx")) {

       if (!accordion.classList.contains("active")) {

         document.querySelectorAll(".faq").forEach(function (e) {
           e.classList.remove("active");
           e.querySelector(".faq__bottom").style.height = 0;
         })

         accordion.classList.add("active");
         accordionBottom.style.height = accordionBottom.scrollHeight + 'px';

       } else {
         accordion.classList.remove("active");
         accordionBottom.style.height = 0;
       }

     } else {

       if (!accordion.classList.contains("active")) {

         document.querySelectorAll(".faq").forEach(function (e) {
           e.classList.remove("active");
         })

         accordion.classList.add("active");

       } else {
         accordion.classList.remove("active");
       }

     }


   }


   if (elementInteractive.closest(".tab-btn")) {
     const batya = elementInteractive.closest(".wrapper-tabs");
     const path = elementInteractive.closest(".tab-btn").dataset.path;

     batya.querySelector(".tab-btn.active") ? batya.querySelector(".tab-btn.active").classList.remove("active") : "";
     batya.querySelector(".tab-content.active") ? batya.querySelector(".tab-content.active").classList.remove("active") : "";
     elementInteractive.closest(".tab-btn").classList.add("active");

     document.querySelector(`[data-target="${path}"]`) ? document.querySelector(`[data-target="${path}"]`).classList.add("active") : "";
   }

   if (elementInteractive.closest(".tab-btn-main")) {
     const batya = elementInteractive.closest(".wrapper-tabs-main");
     const path = elementInteractive.closest(".tab-btn-main").dataset.path;

     batya.querySelector(".tab-btn-main.active") ? batya.querySelector(".tab-btn-main.active").classList.remove("active") : "";
     batya.querySelector(".tab-content-main.active") ? batya.querySelector(".tab-content-main.active").classList.remove("active") : "";
     elementInteractive.closest(".tab-btn-main").classList.add("active");

     document.querySelector(`[data-target="${path}"]`) ? document.querySelector(`[data-target="${path}"]`).classList.add("active") : "";
   }

   if (elementInteractive.closest(".cookie-popup__button")) {
     cookiePopup ? cookiePopup.classList.add("disabled") : "";
     localStorage.setItem("cookie-popup", 'yes');
   }

   if (elementInteractive.closest(".burger")) {
     menu.classList.add("active")
     document.body.style.overflow = "hidden";
   }

   if (elementInteractive.closest(".header__exit-menu")) {
     menu.classList.remove("active")
     document.body.style.overflow = "";
   }

   if (elementInteractive.closest(".nav a")) {
     menu.classList.remove("active")
     document.body.style.overflow = "";
   }

   if (elementInteractive.closest(".init-form-vopros")) {
     document.querySelector(".popup_vopr") ? document.querySelector(".popup_vopr").classList.add("active") : "";
   }

   if (elementInteractive.closest(".init-otziv")) {
     document.querySelector(".popup_otziv") ? document.querySelector(".popup_otziv").classList.add("active") : "";
   }

   if (elementInteractive.closest(".popup__exit")) {
     document.querySelector(".popup.active") ? document.querySelector(".popup.active").classList.remove("active") : "";
   }

   if (elementInteractive.closest(".popup__close")) {
     document.querySelector(".popup.active") ? document.querySelector(".popup.active").classList.remove("active") : "";
   }

   if (elementInteractive.closest(".help-men")) {
     elementInteractive.closest(".help-men").classList.toggle("active");
   }
 })

 document.addEventListener("mouseover", function (e) {

   const elementInteractive = e.target;

   if (elementInteractive.closest(".dropdown")) {

     document.querySelector(".dropdown.active") ? document.querySelector(".dropdown.active").classList.remove("active") : "";
     elementInteractive.closest(".dropdown").classList.add("active");

   } else {
     document.querySelector(".dropdown.active") ? document.querySelector(".dropdown.active").classList.remove("active") : "";
   }

 })

 const headerRedLeft = document.querySelector(".header__red-left");
 const headerFormInitButton = document.querySelector(".header__form-init");
 const headerRed = document.querySelector(".header__red");
 const search = document.querySelector(".search");
 const headerNavOne = document.querySelector(".header__nav_1");
 const headerNavTwo = document.querySelector(".header__nav_2");

 if (document.body.clientWidth < 992) {
   if (menu) {
     if (headerRedLeft) {
       menu.append(headerRedLeft);
     }

     if (headerNavOne) {
       menu.append(headerNavOne);
     }

     if (headerNavTwo) {
       menu.append(headerNavTwo);
     }
   }

   if (headerRed) {
     if (search) {
       headerRed.append(search);
     }
   }
 }

 if (document.body.clientWidth < 601) {
   if (menu) {
     if (headerFormInitButton) {
       menu.append(headerFormInitButton);
     }
   }
 }

 const header = document.querySelector(".header");
 const headerContainerFixed = document.querySelector(".header__container_fixed");
 const findHeaderHeight = header.getBoundingClientRect();
 const headerHeight = findHeaderHeight.height;

 const findheaderContainerFixedHeight = headerContainerFixed.getBoundingClientRect();
 const headerContainerFixedHeight = findheaderContainerFixedHeight.height;
 const firstBlock = document.querySelector(".first-block");

 let sizeScroll = document.body.clientWidth > 992 ? 600 : 0;

 document.addEventListener("scroll", function () {
   let pop = Math.floor(scrollY);

   if (pop >= (Math.floor(headerHeight + sizeScroll))) {
     document.querySelector(".header__container_fixed").classList.add('scroll');
     header.style.paddingTop = Math.floor(headerContainerFixedHeight) + 'px';
   } else {
     document.querySelector(".header__container_fixed").classList.remove('scroll');
     header.style.paddingTop = 0;
   }
 })

 //  const formSend = async (formData) => {
 //    const response = await fetch("/mail.php", {
 //      method: "POST",
 //      body: formData
 //    });
 //    if (!response.ok) {
 //      throw new Error(`Ошибка по адресу ${url}, статус ошибки ${response.status}`);
 //    }
 //    return await response.text();
 //  };

 //  if (document.querySelector(".form")) {
 //    const forms = document.querySelectorAll(".form");

 //    forms.forEach(form => {
 //      form.addEventListener("submit", function (e) {
 //        e.preventDefault();
 //        const formData = new FormData(this);

 //        formSend(formData)
 //          .then((response) => {
 //            form.classList.add("active");
 //            setInterval(() => {
 //              form.classList.contains("active") ? form.classList.remove("active") : '';
 //            }, 2000)
 //            form.reset(); // очищаем поля формы
 //          })
 //          .catch((err) => console.error(err))
 //      });
 //    });
 //  }

 const headerSlider = document.querySelector(".header-slider");
 const aboutSlider = document.querySelector(".about-slider");
 const proverkaSlider = document.querySelector(".proverka-slider");
 const newsSlider = document.querySelector(".news-slider_slider");
 const bratyaSlider = document.querySelector(".bratya-slider");
 const informSlider = document.querySelector(".inform-slider");

 if (headerSlider) {
   const headerSwiper = new Swiper(headerSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 1,
     spaceBetween: 0,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
     pagination: {
       el: '.header-slider-pagination',
       clickable: true,
       dynamicBullets: true,
       //  dynamicMainBullets: 2,
     },
   });
 } else {
   //  header.classList.add("page-header");
 }

 if (aboutSlider) {
   const aboutSwiper = new Swiper(aboutSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 1,
     spaceBetween: 0,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
   });
 }

 if (proverkaSlider) {
   const proverkaSwiper = new Swiper(proverkaSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     spaceBetween: 16,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
     pagination: {
       el: '.proverka-slider-pagination',
       clickable: true,
       dynamicBullets: true,
       //  dynamicMainBullets: 2,
     },
     navigation: {
       nextEl: '.proverka-slider-next',
       prevEl: '.proverka-slider-prev',
     },
   });
 }

 if (newsSlider) {
   const newsSwiper = new Swiper(newsSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     spaceBetween: 16,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
     pagination: {
       el: '.news-slider-pagination',
       clickable: true,
       dynamicBullets: true,
       //  dynamicMainBullets: 2,
     },
     navigation: {
       nextEl: '.news-slider-next',
       prevEl: '.news-slider-prev',
     },
   });
 }

 if (bratyaSlider) {
   const bratyaSwiper = new Swiper(bratyaSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     spaceBetween: 16,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
   });
 }

 if (informSlider) {
   const informSwiper = new Swiper(informSlider, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     spaceBetween: 16,
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
     pagination: {
       el: '.inform-slider-pagination',
       clickable: true,
       dynamicBullets: true,
       //  dynamicMainBullets: 2,
     },
     navigation: {
       nextEl: '.inform-slider-next',
       prevEl: '.inform-slider-prev',
     },
   });
 }

 const mapClass = document.querySelector(".footer__map");
 const mapClassBelovo = document.querySelector(".contacts-maps__map_belovo");
 const mapClassKiselevsk = document.querySelector(".contacts-maps__map_kiselevsk");
 const mapClassLeninsk = document.querySelector(".contacts-maps__map_leninsk");
 const mapClassNovokyznetsk = document.querySelector(".contacts-maps__map_novokyznetsk");

 if (mapClass) {
   ymaps.ready(init);

   function init() {
     const myMap = new ymaps.Map(
       mapClass, {
         center: [55.343788569374766, 86.1543825],
         zoom: 16,
       },
     );
     var myPlacemark = new ymaps.Placemark(myMap.getCenter(55.343788569374766, 86.1543825), {}, {
       iconLayout: 'default#image',
       // iconImageHref: '../../img/baloon.png',
       iconImageSize: [24, 24],
     });

     myMap.geoObjects.add(myPlacemark);
   }
 }

 if (mapClassBelovo) {
   ymaps.ready(init);

   function init() {
     const myMap = new ymaps.Map(
       mapClassBelovo, {
         center: [54.42057407021754, 86.30065549999999],
         zoom: 16,
       },
     );
     var myPlacemark = new ymaps.Placemark(myMap.getCenter(54.42057407021754, 86.30065549999999), {}, {
       iconLayout: 'default#image',
       // iconImageHref: '../../img/baloon.png',
       iconImageSize: [24, 24],
     });

     myMap.geoObjects.add(myPlacemark);
   }
 }

 if (mapClassKiselevsk) {
   ymaps.ready(init);

   function init() {
     const myMap = new ymaps.Map(
       mapClassKiselevsk, {
         center: [54.001875570575315, 86.6365714999999],
         zoom: 16,
       },
     );
     var myPlacemark = new ymaps.Placemark(myMap.getCenter(54.001875570575315, 86.6365714999999), {}, {
       iconLayout: 'default#image',
       // iconImageHref: '../../img/baloon.png',
       iconImageSize: [24, 24],
     });

     myMap.geoObjects.add(myPlacemark);
   }
 }

 if (mapClassLeninsk) {
   ymaps.ready(init);

   function init() {
     const myMap = new ymaps.Map(
       mapClassLeninsk, {
         center: [54.664614569992715, 86.15927849999997],
         zoom: 16,
       },
     );
     var myPlacemark = new ymaps.Placemark(myMap.getCenter(54.664614569992715, 86.15927849999997), {}, {
       iconLayout: 'default#image',
       // iconImageHref: '../../img/baloon.png',
       iconImageSize: [24, 24],
     });

     myMap.geoObjects.add(myPlacemark);
   }
 }

 if (mapClassNovokyznetsk) {
   ymaps.ready(init);

   function init() {
     const myMap = new ymaps.Map(
       mapClassNovokyznetsk, {
         center: [53.832991570724374, 87.18707699999999],
         zoom: 16,
       },
     );
     var myPlacemark = new ymaps.Placemark(myMap.getCenter(53.832991570724374, 87.18707699999999), {}, {
       iconLayout: 'default#image',
       // iconImageHref: '../../img/baloon.png',
       iconImageSize: [24, 24],
     });

     myMap.geoObjects.add(myPlacemark);
   }
 }

 if (document.querySelectorAll(".swiper-wrapper")) {
   document.querySelectorAll(".swiper-wrapper").forEach(function (e) {
     if (e.querySelectorAll(".swiper-slide").length <= 1) {
       e.closest(".swiper").querySelector(".controls-slide") ? e.closest(".swiper").querySelector(".controls-slide").style.display = 'none' : '';
     }
   })
 }

 const soloEls = document.querySelectorAll(".solo-el");

 if (soloEls) {
   soloEls.forEach(function (e) {
     const picture = e.querySelector("picture");

     if (document.body.clientWidth > 601) {
       e.querySelector(".inform-slider__solo-elback").style.backgroundImage = `url(${picture.querySelectorAll("source")[0].getAttribute('srcset')})`;
     } else {
       e.querySelector(".inform-slider__solo-elback").style.backgroundImage = `url(${picture.querySelectorAll("source")[1].getAttribute('srcset')})`;
     }
   })
 }

 //  const selector = document.querySelector("input[type='tel']");
 const im = new Inputmask("+7(999)999-99-99");
 //  im.mask(selector);

 const vprForm = document.querySelector(".form-vpr");
 const vprSendForm = document.querySelector(".form-send-vpr");
 const otzvSendForm = document.querySelector(".form-send-otzv");
 const formSearch = document.querySelector(".form-search");
 const formSearchPopup = document.querySelector(".form-search-popup");

 const statusOk = document.querySelector(".status-ok");
 const statusError = document.querySelector(".status-error");
 const statusLoader = document.querySelector(".status-loader");

 if (vprForm) {
   const validator = new JustValidate(vprForm, {});
   const selector = vprForm.querySelector("#form_vpr_phone");
   im.mask(selector);

   validator
     .addField('#form_vpr_name', [{
         rule: 'required',
         errorMessage: 'Введите ваше имя',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 1',
       },
     ])
     .addField('#form_vpr_email', [{
         rule: 'required',
         errorMessage: 'Введите ваш email',
       },
       {
         rule: 'email',
         errorMessage: 'Введите корректный email',
       },
     ])
     .addField('#form_vpr_vpr', [{
         rule: 'required',
         errorMessage: 'Напишите свой вопрос/обращение',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 2',
       },
     ])
     .addField('#form_vpr_checkbox', [{
       validator: (value) => { // Своя проверка, будет работать как rule
         const ckeckPoint = document.getElementById("form_vpr_checkbox");
         return Boolean(ckeckPoint.checked)
       },
       errorMessage: 'Прочтите соглашение',
     }, ])
     .addField('#form_vpr_phone', [{
         rule: 'required',
         errorMessage: 'Введите ваш телефон',
       },
       {
         rule: 'function',
         validator: function () {
           const phone = selector.inputmask.unmaskedvalue();
           return phone.length === 10;
         },
         errorMessage: 'Введите корректный телефон',
       },
     ])
     .onSuccess((event) => {
       event.target.reset();
       event.target.closest(".popup") ? event.target.closest(".popup").classList.remove("active") : "";
       statusOk.classList.add("active");

       setTimeout(() => {
         statusOk.classList.remove("active");

       }, 3000)
     })
 }

 if (vprSendForm) {
   const validator = new JustValidate(vprSendForm, {});
   const selector = vprSendForm.querySelector("#form_sendvpr_phone");
   im.mask(selector);

   validator
     .addField('#form_sendvpr_name', [{
         rule: 'required',
         errorMessage: 'Введите ваше имя',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 1',
       },
     ])
     .addField('#form_sendvpr_email', [{
         rule: 'required',
         errorMessage: 'Введите ваш email',
       },
       {
         rule: 'email',
         errorMessage: 'Введите корректный email',
       },
     ])
     .addField('#form_sendvpr_vpr', [{
         rule: 'required',
         errorMessage: 'Напишите свой вопрос/обращение',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 2',
       },
     ])
     .addField('#form_sendvpr_checkbox', [{
       validator: (value) => { // Своя проверка, будет работать как rule
         const ckeckPoint = document.getElementById("form_sendvpr_checkbox");
         return Boolean(ckeckPoint.checked)
       },
       errorMessage: 'Прочтите соглашение',
     }, ])
     .addField('#form_sendvpr_phone', [{
         rule: 'required',
         errorMessage: 'Введите ваш телефон',
       },
       {
         rule: 'function',
         validator: function () {
           const phone = selector.inputmask.unmaskedvalue();
           return phone.length === 10;
         },
         errorMessage: 'Введите корректный телефон',
       },
     ])
     .onSuccess((event) => {
       event.target.reset();
       event.target.closest(".popup") ? event.target.closest(".popup").classList.remove("active") : "";
       statusOk.classList.add("active");

       setTimeout(() => {
         statusOk.classList.remove("active");

       }, 3000)
     })
 }

 if (otzvSendForm) {
   const validator = new JustValidate(otzvSendForm, {});
   const selector = otzvSendForm.querySelector("#form_sendotzv_phone");
   im.mask(selector);

   validator
     .addField('#form_sendotzv_name', [{
         rule: 'required',
         errorMessage: 'Введите ваше имя',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 1',
       },
     ])
     .addField('#form_sendotzv_email', [{
         rule: 'required',
         errorMessage: 'Введите ваш email',
       },
       {
         rule: 'email',
         errorMessage: 'Введите корректный email',
       },
     ])
     .addField('#form_sendotzv_vpr', [{
         rule: 'required',
         errorMessage: 'Напишите свой вопрос/обращение',
       },
       {
         rule: 'minLength',
         value: 2,
         errorMessage: 'Минимальное количество букв - 2',
       },
     ])
     .addField('#form_sendotzv_checkbox', [{
       validator: (value) => { // Своя проверка, будет работать как rule
         const ckeckPoint = document.getElementById("form_sendotzv_checkbox");
         return Boolean(ckeckPoint.checked)
       },
       errorMessage: 'Прочтите соглашение',
     }, ])
     .addField('#form_sendotzv_phone', [{
         rule: 'required',
         errorMessage: 'Введите ваш телефон',
       },
       {
         rule: 'function',
         validator: function () {
           const phone = selector.inputmask.unmaskedvalue();
           return phone.length === 10;
         },
         errorMessage: 'Введите корректный телефон',
       },
     ])
     .onSuccess((event) => {
       event.target.reset();
       event.target.closest(".popup") ? event.target.closest(".popup").classList.remove("active") : "";
       statusOk.classList.add("active");

       setTimeout(() => {
         statusOk.classList.remove("active");

       }, 3000)
     })
 }

 if (formSearch) {
   const validator = new JustValidate(formSearch, {});

   validator
     .addField('#form_search_search', [{
       rule: 'required',
       errorMessage: 'Введите поисковый запрос',
     }])
     .onSuccess((event) => {
       alert("мяу?")
     })
 }

 if (formSearchPopup) {
   const validator = new JustValidate(formSearchPopup, {});

   validator
     .addField('#form_search_searchp', [{
       rule: 'required',
       errorMessage: 'Введите поисковый запрос',
     }])
     .onSuccess((event) => {
       alert("мяу?")
     })
 }

 const addressCenters = document.querySelectorAll(".address-centers");

 if (addressCenters) {
   addressCenters.forEach(function (c) {
     c.querySelectorAll(".address-centers__item").forEach(function (e, i) {
       e.style.order = (i + 1);
     })
   })
 }

 const manySlider = document.querySelectorAll(".many-slider");

 function sliderInit(classer, index) {
   const manySliderSwiper = new Swiper(classer, {
     observer: true,
     observeParents: true,
     watchOverflow: true,
     slidesPerView: 'auto',
     a11y: {
       enabled: false
     },
     speed: 500,
     autoplay: {
       delay: 3000,
       disableOnInteraction: false,
       waitForTransition: false,
     },
     direction: 'horizontal',
     pagination: {
       el: `.many-slider-pagination-${index}`,
       clickable: true,
       dynamicBullets: true,
       //  dynamicMainBullets: 2,
     },
     navigation: {
       nextEl: `.many-slider-next-${index}`,
       prevEl: `.many-slider-prev-${index}`,
     },
     breakpoints: {
       320: {
         spaceBetween: 8
       },
       991: {
         spaceBetween: 16
       },
       1221: {
         spaceBetween: 24
       }
     },
   });
 }

 if (manySlider) {
   manySlider.forEach(function (e, i) {

     e.querySelector(".many-slider-prev").classList.add(`many-slider-prev-${i}`);
     e.querySelector(".many-slider-pagination").classList.add(`many-slider-pagination-${i}`);
     e.querySelector(".many-slider-next").classList.add(`many-slider-next-${i}`);

     sliderInit(e, i);
   });
 };