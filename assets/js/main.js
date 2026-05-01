(function ($) {
    "use strict";


    jQuery(document).ready(function ($) {




        // AOS Init
        // AOS.init({
        //     once: true,
        //     duration: 400,
        // });


            
        //==== Conservation Carousel Start ==============// 
        $('.conservation__carousel').owlCarousel({
            items:1,
            loop:true,
            margin:10,
            dots: false,
            nav:true,
            navText: [
                '<img src="assets/icons/left-arrow.svg" alt="prev">',
                '<img src="assets/icons/right-arrow.svg" alt="next">'
            ],
        })
        //==== Conservation Carousel End ==============// 




            
        //==== Our Animals Carousel Start ==============// 
        $('.our__animals__card__wraper').owlCarousel({
            loop:true,
            dots: false,
            nav:true,
            navText: [
                '<img src="assets/icons/left-arrow.svg" alt="prev">',
                '<img src="assets/icons/right-arrow.svg" alt="next">'
            ],
            responsive:{
                0:{
                    items:1,
                    margin:20,
                },
                600:{
                    items:2,
                    margin:40,
                },
                1000:{
                    items:2,
                    margin:60,
                }
            }
        })
        //==== Our Animals Carousel End ==============// 





    }); //---document-ready-----



}(jQuery));


