;(function($){
	"use strict";
	var InitFunc = {
		init: function () {
			this.navbarFixed();
			this.openStuff();
			this.mobileMenu();
			this.filterRef();
			this.backToTop();
		},
		debug : function(report){
			//console.log(report);
		},
		filterRef : function() {
			const filterBtn         = $(".filter-btn--js"),
				  filterBtnGeneral  = $('.filter-btn-general--js'),
			      filterMsg         = $('.filter-no-item-msg'),
			      elFilter          = $('.filter--js');
			filterBtnGeneral.on('click', function(event){
				event.preventDefault();
				event.stopPropagation();
				if ($(this).hasClass('unchecked')) {
					$(this).removeClass('unchecked').addClass('checked');
				} else {
					$(this).removeClass('checked').addClass('unchecked');
				}
			});

			filterBtn.on('click', function(event){
				event.preventDefault();
				event.stopPropagation();
				var value = $(this).attr('data-type');
				if(value === 'all') {
					elFilter.show('1000');
				} else {
					elFilter.not('.' + value).hide('500');
					elFilter.filter('.' + value).show('500');
				}
				// Display message no reference for this type of hall
				// elFilter.each(function() {
				// 	if (elFilter.css('display') === 'none') {
				// 		filterMsg.show('500');
				// 	} else {
				// 		filterMsg.hide('500');
				// 	}
				// });
				filterBtnGeneral.removeClass('checked').addClass('unchecked');
				filterBtnGeneral.html($(this).html());
			});
		},
		mobileMenu : function(report){
			if (window.matchMedia('(max-width: 992px)').matches){
				$('.navbar-toggler').on('click', function() {
					$('body').toggleClass('menu--open');
				});
			}
		},
		backToTop: function(){
			if ( $('#btt').length && $(document).height() > parseInt($('#btt').attr('data-show'))){ 
				$(window).on('scroll', function() {
					if ($(window).scrollTop() > parseInt($('#btt').attr('data-show'))){
						$("body").addClass("scrollTop--show");
					} else {
						$("body").removeClass("scrollTop--show");
					}
				});

				$('#btt').on('click', function() {
					$("html, body").animate({scrollTop:0}, 75, 'swing');
				});
			}
		},
		openStuff: function(){
			$('.js--open').on('click', function() {
				let target = $(this).attr('data-open')+"--open";
				$('body').addClass(target);
			});
			$('.js--close').on('click', function() {
				let target = $(this).attr('data-close')+"--open";
				$('body').removeClass(target);
			});
			$('.js--toggle').on('click', function() {
				let target = $(this).attr('data-toggle')+"--open";
				$('body').toggleClass(target);
			});

			// Class permettant de bloquer le scroll
			$('.js--lockScroll').on('click', function() {
				$('html').addClass("no-scroll");
			});
			$('.js--unlockScroll').on('click', function() {
				$('html').removeClass("no-scroll");
			});
			$('.js--toggleScroll').on('click', function() {
				$('html').toggleClass("no-scroll");
			});

			$(document).mouseup(function(e) {
				var container = $(".js--close-onOutside");
				// if the target of the click isn't the container nor a descendant of the container
				if (!container.is(e.target) && container.has(e.target).length === 0) {
					let target = container.attr('data-close')+"--open";
					$('body').removeClass(target);
				}
			});
		},
		PageTransition: function(){
			$( "a:not(.swipebox-video, swipebox, [href^=mailto], [href^=tel], .share-btns a)" ).on( 'click', function( e ) {
				var link = $( this ).attr( 'href' );
			
				if ( $( this ).attr( 'target' ) != '_blank' && link.indexOf( '.jpg' ) < 0 && link.indexOf( '.jpeg' ) < 0 && link.indexOf( '.png' ) < 0 && link.indexOf( '.gif' ) < 0 && link.indexOf( '#' ) < 0 ) {
					e.preventDefault();
					document.body.classList.remove('render');
					setTimeout(function(){
						//this.debug(link);
						window.location = link;
					}, 300);
				}
			});
		}, 
		navbarFixed : function(){
			$(window).scroll(function() {
				var scroll = $(window).scrollTop();   
				if (scroll >= 200){
					$("body").addClass("scrolled");
				} else if(scroll <= 200) {
					$("body").removeClass("scrolled");
				}
			});
		},
		ParallaxInit : function(){
			if ($('#apps_craft_animation, #testi_craft_animation').length > 0 ) {
				$('#apps_craft_animation, #testi_craft_animation').parallax({
					scalarX: 10.0,
					scalarY: 0.0,
				}); 
			}
		},
		WOWInit : function(){
			new WOW({
				animateClass: 'animated', // animation css class (default is animated)
				offset:       100,          // distance to the element when triggering the animation (default is 0)
				mobile:       false, 
				duration:     1000,
			}).init()
		},
		SlidersInit : function(){			
			if ($('.testimonial_slider').length) {
				$('.testimonial_slider').slick({
					slidesToShow: 1,
					slidesToScroll: 1,
					dots: false,
					arrow: true,
					centerMode: true,
					centerPadding: '400px',
					speed: 800,
					autoplay: true,
					autoplaySpeed: 5000,
					infinite: false,
					lazyLoad:'ondemand',
					pauseOnHover:true,
					prevArrow: ('.tprevs'),
					nextArrow: ('.tnexts'),
					responsive: [
						{
							breakpoint: 1300,
							settings: {
								slidesToShow: 1,
								slidesToScroll: 1,
								centerPadding: '400px',
							}
						},
						{
							breakpoint: 1000,
							settings: {
								slidesToShow: 1,
								slidesToScroll: 1,
								centerPadding: '80px',
							}
						},
						{
							breakpoint: 700,
							settings: {
								slidesToShow: 1,
								slidesToScroll: 1,
								centerPadding: '0px',
							}
						}
					]
				});
			}
		},
		portfolioMasonry : function(){
			var portfolio = $(".grid");
			if( portfolio.length ){
				portfolio.imagesLoaded( function() {
					portfolio.isotope({
					//itemSelector: ".portfolio_item",
						layoutMode: 'masonry',
						filter:"*",
						animationOptions :{
							duration:1000
						},
						transitionDuration: '0.5s',
						masonry: {
						   columnWidth: '.grid-sizer'
						}
					});
				});
				$('.post-filters').on( 'click', 'button', function() {
					var filterValue = $(this).attr('data-filter');
					$('.post-filters').find('.active').removeClass('active');
					$('.post-filters').find('[data-filter="' + filterValue + '"]').addClass('active');
					portfolio.isotope({ filter: filterValue });
				});
			}
		},
		InitSwipeBox : function(){
			$( '.swipebox, .swipebox-video' ).swipebox();
		}
	};
	$(document).ready(function () {
		InitFunc.init();
	});
	$(window).load(function(){
		setTimeout(function(){
			document.body.classList.add('render');
		}, 60);
	});
})(jQuery);