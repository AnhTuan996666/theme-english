var Main = {};

(function ($) {
  "use strict";

  $.fn.getSerializeForm = function () {
    var formArray = this.serializeArray();
    var formData = {};
    $.each(formArray, function () {
      formData[this.name] = this.value;
    });
    return formData;
  };

  Main.reload = function () {
    location.reload();
  };

  Main.loading = function () {
    return '<div class="loading-inline"><div class="block-loading-inline"></div></div>';
  };

  Main.setLoading = function (status = false) {
    if (status) {
      $(".js-block-loading").html(Main.loading());
    } else {
      $(".js-block-loading").html("");
    }
  };

  Main.replaceState = function (href) {
    if (!href) return false;
    window.history.replaceState({}, "", href);
  };

  Main.createButtonScrollToTop = function () {
    let $elemScroll = $(".scroll-to-top");
    if ($elemScroll.length <= 0) {
      var icon_top_url =
        variables.RESOURCE_HOST + "/assets/img/web/svg/icon_top.svg";
      $("body").append(
        `<div class="scroll-to-top animated slideInUp" style="-webkit-animation-duration: 2s; animation-duration: 2s;"><a href="#"><img src="${icon_top_url}" alt="TOP"/></a></div>`
      );
    }

    var scroll = $(window).scrollTop();
    if (scroll > 200) {
      $elemScroll.show();
    } else {
      $elemScroll.hide();
    }

    $elemScroll.click(function (e) {
      e.preventDefault();
      $("html, body").stop().animate({ scrollTop: 0 }, "slow");
    });
  };

  Main.btnChatBot = function () {
    $(window).load(function () {
      $(".js-chat").css("opacity", "1");
    });

    $(".js-chat-btn").click(function (e) {
      e.preventDefault();
      $(this).stop().toggleClass("active");
      $(".js-content-chat").stop().slideToggle();
    });
  };

  Main.toggleButtonChatBot = function (isActive = null) {
    var classParent = ".js-chat";
    var elementButton = $(".js-chat-btn", classParent);
    var classContent = $(".js-content-chat", classParent);
    var isShow = elementButton.hasClass("active");

    if (isActive !== null && isShow) {
      return false;
    }

    elementButton.toggleClass("active");
    classContent.slideToggle();
  };

  /**
   * Check Divice and Browser
   */
  Main.checkDeviceAndBrowser = function () {
    var deviceAgent = navigator.userAgent.toLowerCase();
    if (deviceAgent.match(/(iphone|ipod|ipad)/)) {
      $("html").addClass("ios");
      $("html").addClass("mobile");
    }
    if (deviceAgent.match(/(Android)/)) {
      $("html").addClass("android");
      $("html").addClass("mobile");
    }
    if (navigator.userAgent.search("MSIE") >= 0) {
      $("html").addClass("ie");
    } else if (navigator.userAgent.search("Chrome") >= 0) {
      $("html").addClass("chrome");
    } else if (navigator.userAgent.search("Firefox") >= 0) {
      $("html").addClass("firefox");
    } else if (
      navigator.userAgent.search("Safari") >= 0 &&
      navigator.userAgent.search("Chrome") < 0
    ) {
      $("html").addClass("safari");
    } else if (navigator.userAgent.search("Opera") >= 0) {
      $("html").addClass("opera");
    }
  };

  Main.typingEffect = function (element) {
    $(element).each(function () {
      var text = "";
      var $this = $(this);
      var isInput = false;
      if ($this.is("input", "textarea")) {
        text = $this.attr("placeholder");
        isInput = true;
      } else {
        text = $this.text();
      }
      if (!text) return true;
      var i = 0;
      setInterval(function () {
        if (isInput && $this.val() !== "") return true;
        var substring = text.substring(0, i);
        var extentText = "";
        if (isInput && !$this.is(":focus")) {
          extentText = "|";
        }

        if (isInput) $this.attr("placeholder", substring + extentText);
        else $this.text(substring + extentText);

        if (i < text.length) i++;
        else i = 0;
      }, 200);
    });
  };

  Main.select2FormatCountry = function (country) {
    var html = "";
    html += '<div class="block-select2-item">';
    var flag = $(country.element).data("flag");
    if (flag) {
      html += '<img src="' + $(country.element).data("flag") + '" alt="" />';
    }
    html += "<span>" + country.text + "</span>";
    html += "</div>";
    return $(html);
  };

  Main.select2FormatSelectionCountry = function (country) {
    var html = "";
    html += '<div class="block-select2-item">';
    var flag = $(country.element).data("flag");
    if (flag) {
      html += '<img src="' + $(country.element).data("flag") + '" alt="" />';
    }
    html +=
      "<span>" + (country.id == "" ? country.text : country.id) + "</span>";
    html += "</div>";
    return $(html);
  };

  $(function () {
    AOS.init({
      duration: 400,
    });

    $(".js-block-banner-form").submit(function (event) {
      event.preventDefault();
      var $this = $(this);
      var dataForm = $this.getSerializeForm();
      var input = $this.find('[name="message"]');
      var textChat = dataForm.message ? dataForm.message : input.data('text');
      if (!textChat) return false;

      var iframe = $("iframe", ".js-content-chat");
      if (iframe.length > 0) {
        iframe[0].contentWindow.postMessage(
          { chatContent: textChat },
          variables.URL_CHATBOT
        );
        Main.toggleButtonChatBot(true);
        input.val("").focus();
      }
      return false;
    });

    $(".js-select-country").select2({
      theme: "bootstrap-5",
      width: $(this).data("width")
        ? $(this).data("width")
        : $(this).hasClass("w-100")
        ? "100%"
        : "style",
      placeholder: $(this).data("placeholder"),
      templateResult: Main.select2FormatCountry,
      templateSelection: Main.select2FormatSelectionCountry,
    });

    $(".js-select-country-modal").select2({
      theme: "bootstrap-5",
      width: $(this).data("width")
        ? $(this).data("width")
        : $(this).hasClass("w-100")
        ? "100%"
        : "style",
      dropdownParent: $(".modal"),
      placeholder: $(this).data("placeholder"),
      templateResult: Main.select2FormatCountry,
      templateSelection: Main.select2FormatSelectionCountry,
    });

    Main.typingEffect(".js-typing-effect");
    Main.checkDeviceAndBrowser();
    Main.createButtonScrollToTop();
    Main.btnChatBot();
    $(window).scroll(function () {
      Main.createButtonScrollToTop();
    });

    $(window).on("message", function (event) {
      var data = event.originalEvent;
      if (data.data.event === "toggle-chatbot") Main.toggleButtonChatBot();
    });
  });
})(jQuery);
