window.site = window.site || {};
site.cacheSelectors = function () {
  site.cache = {
    $html: $('html'),
    $contactFullname: $('[name = "full_name"]'),
    $contactLegalname: $('[name = "legal_name"]'),
    $contactAddress: $('[name = "address"]'),
    $contactEmail: $('[name = "email"]'),
    $contactPhone: $('[name = "phone_number"]'),
    $contactEmployer: $('[name = "current_employer"]'),
    $contactOccupation: $('[name = "occupation"]'),
    $employerAddress: $('[name = "employer_address"]'),
    $citizenship: $('[name = "citizenship"]'),
    $country_of_birth: $('[name = "country_of_birth"]'),
    $married: $('[name = "married"]'),
    $married_radio: $('.radio-1'),
    $spouse_immigration_status: $('[name = "spouse_immigration_status"]'),
    $children_radio: $('.radio-2'),
    $children: $('[name = "children"]'),
    $children_immigration_status: $('[name = "children_immigration_status"]'),
    $foreign_address: $('[name = "foreign_address"]'),
    $note: $('[name = "note"]'),
    $contactSubmit: $('#submit'),
    $visa: $('#visas'),
    $afterSendOk: $('.form-ok'),
    $afterSendError: $('.form-error'),
    $formErrorMsg: $('.form-error-msg'),
    $iphone: $('#iphone'),
    $formWrapper: $('#form-wrapper'),
    $form: $('#form'),
    $formInputs: $('#form[type=\'text\']'),
    $minChar: 3,
    $maxChar: 60,
    $warning: 'warning'
  };
};
site.init = function () {
  site.cacheSelectors();
  site.lazyImg();
  site.initHeight();
  site.scrollToTop();
  site.androidQuirks();
  site.sendContactForm();
  if (site.cache.$visa.length && $(window).width() > 992) {
    site.onScroll();
    site.gridInit();
    site.animateSideMenu();
    site.scrollToSections();
    site.resizeColumns();
  }
  // Contact page only
  if (site.cache.$form.length) site.contactPage();
};

// Submits to Netlify Forms, which emails each submission to the office
site.sendContactForm = function () {
  site.cache.$contactSubmit.on('click', function (e) {
    e.preventDefault();
    var data = {
      fullName: site.cache.$contactFullname.val(),
      email: site.cache.$contactEmail.val(),
      phone: site.cache.$contactPhone.val(),
      citizenship: site.cache.$citizenship.val(),
      country_of_birth: site.cache.$country_of_birth.val(),
      iphone: site.cache.$iphone.val() // Trap for Spam Bots
    };

    // Check required fields
    if (!site.formValidation(data)) return false;
    site.cache.$contactSubmit.prop('disabled', true);
    fetch('/', {
      method: 'POST',
      headers: { 'Content-Type': 'application/x-www-form-urlencoded' },
      body: new URLSearchParams(new FormData(site.cache.$form[0])).toString()
    }).then(function (res) {
      site.displayFormMsg(res.ok);
    }).catch(function () {
      site.displayFormMsg(false);
    }).then(function () {
      site.cache.$contactSubmit.prop('disabled', false);
    });
  });
};
site.displayFormMsg = function (success) {
  if (success) {
    site.cache.$form[0].reset();
    site.cache.$form.addClass('fadeOut duration-lg delay-sm animated').slideToggle(1300);
    site.cache.$afterSendOk.addClass('on');
    site.scrollToForm();
  } else {
    site.cache.$afterSendError.addClass('on');
    site.scrollToForm();
  }
};
site.scrollToForm = function () {
  $('body,html').animate({
    scrollTop: $(site.cache.$formWrapper).offset().top
  }, 900);
};
site.displayErrMsg = function () {
  site.scrollToForm();
  site.cache.$formErrorMsg.addClass('on');
};
site.formValidation = function (data) {
  var errors = [];
  if (!data) return false;
  site.cache.$afterSendOk.removeClass('on');
  site.cache.$afterSendError.removeClass('on');
  site.cache.$formErrorMsg.removeClass('on');

  // BUSTED if filled (robot)
  if (data.iphone && data.iphone.length) return false;
  if (!data.fullName || data.fullName.length < site.cache.$minChar || data.fullName.length > site.cache.$maxChar) {
    errors.push('');
    site.cache.$contactFullname.addClass(site.cache.$warning);
  }
  if (!data.email || data.email.indexOf('@') < 0) {
    errors.push('');
    site.cache.$contactEmail.addClass(site.cache.$warning);
  }
  if (!data.phone || data.phone.length < site.cache.$minChar || data.phone.length > site.cache.$maxChar) {
    errors.push('');
    site.cache.$contactPhone.addClass(site.cache.$warning);
  }
  if (!data.citizenship || !data.citizenship > 4) {
    errors.push('');
    site.cache.$citizenship.addClass(site.cache.$warning);
  }
  if (!data.country_of_birth) {
    errors.push('');
    site.cache.$country_of_birth.addClass(site.cache.$warning);
  }
  if (site.cache.$married[0].checked === false && site.cache.$married[1].checked === false) {
    errors.push('');
    site.cache.$married_radio.addClass(site.cache.$warning);
  }
  if (site.cache.$children[0].checked === false && site.cache.$children[1].checked === false) {
    errors.push('');
    site.cache.$children_radio.addClass(site.cache.$warning);
  }
  // add/ remove warning class on type events
  site.cache.$contactFullname.on('keyup', function () {
    var $this = site.cache.$contactFullname.val();
    if ($this.length >= site.cache.$minChar) {
      site.cache.$contactFullname.removeClass(site.cache.$warning);
    } else {
      site.cache.$contactFullname.addClass(site.cache.$warning);
    }
  });
  site.cache.$contactEmail.on('keyup', function () {
    var $this = site.cache.$contactEmail.val();
    if ($this.indexOf('@') > 0) {
      site.cache.$contactEmail.removeClass(site.cache.$warning);
    } else {
      site.cache.$contactEmail.addClass(site.cache.$warning);
    }
  });
  site.cache.$contactPhone.on('keyup', function () {
    var $this = site.cache.$contactPhone.val();
    if ($this.length > site.cache.$minChar) {
      site.cache.$contactPhone.removeClass(site.cache.$warning);
    } else {
      site.cache.$contactPhone.addClass(site.cache.$warning);
    }
  });
  site.cache.$citizenship.on('blur', function () {
    // we use blur function here because of the plugin populating field
    var $this = site.cache.$citizenship.val();
    if ($this.length > 4) {
      site.cache.$citizenship.removeClass(site.cache.$warning);
    } else {
      site.cache.$citizenship.addClass(site.cache.$warning);
    }
  });
  site.cache.$country_of_birth.on('blur', function () {
    var $this = site.cache.$country_of_birth.val();
    if ($this.length > 4) {
      site.cache.$country_of_birth.removeClass(site.cache.$warning);
    } else {
      site.cache.$country_of_birth.addClass(site.cache.$warning);
    }
  });
  site.cache.$married.on('click', function () {
    if (site.cache.$married[0].checked === true || site.cache.$married[1].checked === true) {
      site.cache.$married_radio.removeClass(site.cache.$warning);
    } else {
      site.cache.$married_radio.addClass(site.cache.$warning);
    }
  });
  site.cache.$children.on('click', function () {
    if (site.cache.$children[0].checked === true || site.cache.$children[1].checked === true) {
      site.cache.$children_radio.removeClass(site.cache.$warning);
    } else {
      site.cache.$children_radio.addClass(site.cache.$warning);
    }
  });

  // Show alert block in quotation form
  var _errLen = errors.length;
  if (_errLen) {
    var _html = '';
    for (var i = 0; i < _errLen; i++) {
      var br = i < _errLen - 1 ? '<br>' : '';
      _html = _html + errors[i] + br;
    }
    site.displayErrMsg();
  }
  return _errLen ? false : true;
};
site.noEnter = function (el) {
  el.on('focus', function () {
    $(el).keydown(function (event) {
      // prevent form submit by Enter
      if (event.keyCode === 13) {
        event.preventDefault();
        return false;
      }
    });
  });
};

// Initialize masonry grid
site.gridInit = function () {
  var grid = $('.grid');
  grid.masonry({
    itemSelector: '.grid-item',
    columnWidth: '.grid-sizer',
    percentPosition: true,
    originBottom: true
  });
  grid.on('layoutComplete', function () {
    site.resizeColumns();
  });
};
site.initHeight = function () {
  // Initialize equal height columns
  $('.eq-height').matchHeight();
  // Initialize equal height for dark boxes with visa titles
  $('.drk-boxes-eq-height').matchHeight({
    byRow: false
  });
};

// Align the last rows of the columns of uneven masonry grid
site.resizeColumns = function () {
  var colContainer = $('.grid');
  colContainer.each(function () {
    var $this = $(this);
    var colLeft = $this.find(".grid-item:nth-child(odd)");
    var colRight = $this.find(".grid-item:nth-child(even)");
    var rightLastBox = colRight.find('.box').last();
    var leftLastBox = colLeft.find('.box').last();
    var newHeight = 0;
    var leftOuterHeight = 0;
    colLeft.each(function () {
      leftOuterHeight += $(this).outerHeight();
    });
    var rightOuterHeight = 0;
    colRight.each(function () {
      rightOuterHeight += $(this).outerHeight();
    });
    if (leftOuterHeight > rightOuterHeight) {
      newHeight = leftOuterHeight - rightOuterHeight + rightLastBox.outerHeight();
      rightLastBox.css('min-height', newHeight);
    } else if (rightOuterHeight > leftOuterHeight) {
      newHeight = rightOuterHeight - leftOuterHeight + leftLastBox.outerHeight();
      leftLastBox.css('min-height', newHeight);
    }
  });
};

// Scroll to anchor ID section on visas page
site.scrollToSections = function () {
  var visas_links = $('.js-menu').find('a');
  visas_links.click(function (event) {
    // On-page links
    if (location.pathname.replace(/^\//, '') == this.pathname.replace(/^\//, '') && location.hostname == this.hostname) {
      // Figure out element to scroll to
      var target = $(this.hash);
      target = target.length ? target : $('[name=' + this.hash.slice(1) + ']');
      // Does a scroll target exist?
      if (target.length) {
        // Only prevent default if animation is actually gonna happen

        // remove has from URL
        window.location.hash = ''; // for older browsers, leaves a # behind
        history.pushState('', document.title, window.location.pathname); // nice and clean
        event.preventDefault(); // no page reload
        $('html, body').animate({
          scrollTop: target.offset().top
        }, 500, function () {
          // callback
        });
      }
    }
  });
};
site.onScroll = function () {
  // add nav links class active on scroll
  $(window).on('scroll', function () {
    var windowPos = $(window).scrollTop();
    var visas_links = $('.visas-menu').find('a');
    visas_links.each(function () {
      var currentLink = $(this);
      var targetElement = $(this.hash);
      var targetPos = $(targetElement).offset().top;
      // add active class to nav only when dark boxes with titles are in viewport
      var targetHeightEl = $(targetElement).find('.drk-boxes-eq-height');
      var targetHeight = $(targetHeightEl).height();
      if (windowPos >= targetPos && windowPos < targetPos + targetHeight) {
        currentLink.addClass("is-active");
      } else {
        currentLink.removeClass("is-active");
      }
    });
  });
};

// Animate visas side menu nav
site.animateSideMenu = function () {
  $(window).on('scroll load', function () {
    // on scroll hide text labels
    var sideMenu = $('.visas-menu');
    var windowPos = $(window).scrollTop();
    if (windowPos >= 100) {
      sideMenu.addClass("scrolled");
    } else {
      sideMenu.removeClass("scrolled");
    }
  });
};

// Scroll to top
site.scrollToTop = function () {
  var back_top = $('#back-top .link');
  back_top.on('click', function () {
    $('body,html').animate({
      scrollTop: 0
    }, 900);
    return false;
  });
  // show button only when we start scrolling
  var temp = $(window).height();
  $(window).on('scroll load', function () {
    if ($(window).scrollTop() > temp) {
      back_top.addClass('show-btn');
    } else {
      back_top.removeClass('show-btn');
    }
  });
};
site.contactPage = function () {
  site.noEnter(site.cache.$citizenship);
  site.noEnter(site.cache.$country_of_birth);

  // Autocomplete for countries list
  var country_list = ["United States", "Canada", "Afghanistan", "Albania", "Algeria", "American Samoa", "Andorra", "Angola", "Anguilla", "Antarctica", "Antigua and/or Barbuda", "Argentina", "Armenia", "Aruba", "Australia", "Austria", "Azerbaijan", "Bahamas", "Bahrain", "Bangladesh", "Barbados", "Belarus", "Belgium", "Belize", "Benin", "Bermuda", "Bhutan", "Bolivia", "Bosnia and Herzegovina", "Botswana", "Bouvet Island", "Brazil", "British lndian Ocean Territory", "Brunei Darussalam", "Bulgaria", "Burkina Faso", "Burundi", "Cambodia", "Cameroon", "Cape Verde", "Cayman Islands", "Central African Republic", "Chad", "Chile", "China", "Christmas Island", "Cocos (Keeling) Islands", "Colombia", "Comoros", "Congo", "Cook Islands", "Costa Rica", "Croatia (Hrvatska)", "Cuba", "Cyprus", "Czech Republic", "Denmark", "Djibouti", "Dominica", "Dominican Republic", "East Timor", "Ecudaor", "Egypt", "El Salvador", "Equatorial Guinea", "Eritrea", "Estonia", "Ethiopia", "Falkland Islands (Malvinas)", "Faroe Islands", "Fiji", "Finland", "France", "France, Metropolitan", "French Guiana", "French Polynesia", "French Southern Territories", "Gabon", "Gambia", "Georgia", "Germany", "Ghana", "Gibraltar", "Greece", "Greenland", "Grenada", "Guadeloupe", "Guam", "Guatemala", "Guinea", "Guinea-Bissau", "Guyana", "Haiti", "Heard and Mc Donald Islands", "Honduras", "Hong Kong", "Hungary", "Iceland", "India", "Indonesia", "Iran (Islamic Republic of)", "Iraq", "Ireland", "Israel", "Italy", "Ivory Coast", "Jamaica", "Japan", "Jordan", "Kazakhstan", "Kenya", "Kiribati", "Korea, Democratic People's Republic of", "Korea, Republic of", "Kuwait", "Kyrgyzstan", "Lao People's Democratic Republic", "Latvia", "Lebanon", "Lesotho", "Liberia", "Libyan Arab Jamahiriya", "Liechtenstein", "Lithuania", "Luxembourg", "Macau", "Macedonia", "Madagascar", "Malawi", "Malaysia", "Maldives", "Mali", "Malta", "Marshall Islands", "Martinique", "Mauritania", "Mauritius", "Mayotte", "Mexico", "Micronesia, Federated States of", "Moldova, Republic of", "Monaco", "Mongolia", "Montserrat", "Morocco", "Mozambique", "Myanmar", "Namibia", "Nauru", "Nepal", "Netherlands", "Netherlands Antilles", "New Caledonia", "New Zealand", "Nicaragua", "Niger", "Nigeria", "Niue", "Norfork Island", "Northern Mariana Islands", "Norway", "Oman", "Pakistan", "Palau", "Panama", "Papua New Guinea", "Paraguay", "Peru", "Philippines", "Pitcairn", "Poland", "Portugal", "Puerto Rico", "Qatar", "Reunion", "Romania", "Russian Federation", "Rwanda", "Saint Kitts and Nevis", "Saint Lucia", "Saint Vincent and the Grenadines", "Samoa", "San Marino", "Sao Tome and Principe", "Saudi Arabia", "Senegal", "Seychelles", "Sierra Leone", "Singapore", "Slovakia", "Slovenia", "Solomon Islands", "Somalia", "South Africa", "South Georgia South Sandwich Islands", "Spain", "Sri Lanka", "St. Helena", "St. Pierre and Miquelon", "Sudan", "Suriname", "Svalbarn and Jan Mayen Islands", "Swaziland", "Sweden", "Switzerland", "Syrian Arab Republic", "Taiwan", "Tajikistan", "Tanzania, United Republic of", "Thailand", "Togo", "Tokelau", "Tonga", "Trinidad and Tobago", "Tunisia", "Turkey", "Turkmenistan", "Turks and Caicos Islands", "Tuvalu", "Uganda", "Ukraine", "United Arab Emirates", "United Kingdom", "United States minor outlying islands", "Uruguay", "Uzbekistan", "Vanuatu", "Vatican City State", "Venezuela", "Vietnam", "Virigan Islands (British)", "Virgin Islands (U.S.)", "Wallis and Futuna Islands", "Western Sahara", "Yemen", "Yugoslavia", "Zaire", "Zambia", "Zimbabwe"];
  new autoComplete({
    selector: '#citizenship',
    minChars: 1,
    source: function source(term, suggest) {
      term = term.toLowerCase();
      var choices = country_list;
      var suggestions = [];
      for (var i = 0; i < choices.length; i++) if (~choices[i].toLowerCase().indexOf(term)) suggestions.push(choices[i]);
      suggest(suggestions);
    }
  });
  new autoComplete({
    selector: '#country_of_birth',
    minChars: 1,
    source: function source(term, suggest) {
      term = term.toLowerCase();
      var choices = country_list;
      var suggestions = [];
      for (var i = 0; i < choices.length; i++) if (~choices[i].toLowerCase().indexOf(term)) suggestions.push(choices[i]);
      suggest(suggestions);
    }
  });
};
site.androidQuirks = function () {
  var nua = navigator.userAgent,
    isAndroid = nua.indexOf('Mozilla/5.0') > -1 && nua.indexOf('Android ') > -1 && nua.indexOf('AppleWebKit') > -1 && nua.indexOf('Chrome') === -1;
  if (isAndroid) $('select.form-control').removeClass('form-control').css('width', '100%');
};
site.lazyImg = function () {
  $('.lazy').Lazy({
    effect: "fadeIn",
    effectTime: 600,
    threshold: 0,
    onError: function onError(element) {
      console.log('error loading ' + element.data('src'));
    }
  });
};

/**
 * INIT
**/
$(site.init());

// Helper
jQuery.extend(jQuery.easing, {
  easeInCubic: function easeInCubic(x, t, b, c, d) {
    return c * (t /= d) * t * t + b;
  },
  easeOutBack: function easeOutBack(x, t, b, c, d, s) {
    if (s == undefined) s = 1.70158;
    return c * ((t = t / d - 1) * t * ((s + 1) * t + s) + 1) + b;
  }
});

