var $ = jQuery;
$(function () { 
     if( $('#splide__slider--js').length > 0 ) {
            var splideObject = new Splide( '#splide__slider--js', {
            type: "loop",
            focus: "center",
            pagination: false,
			updateOnMove: true,
            perPage: 3,
            speed: 500,
            arrows: true,
            autoWidth: true,
            autoheight: true,
        });
        splideObject.mount();
     }
     if ( $(window).width() < 640 ){
      if( $('#splide__typeshall--js').length > 0 ) {
           var splideObject = new Splide( '#splide__typeshall--js', {
                type: 'loop',
                perPage: 1,
                pagination: true,
                arrows: false,
                autoplay: false,
                speed: 500,
                perMove: 1,
                //autoWidth: false,
			    //breakpoints: {
				  //640: {
						//perPage: 1,
                	    //pagination: true,
					    //speed: 2000,
                		//perMove: 1,
					    //autoplay: false,
				  //},
				//},
           });
           splideObject.mount();
		}
	}
});