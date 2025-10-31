var Contact = {};
(function ($) {
  "use strict";

  $(function () {
    var formContact = ".js-form-contact";
    $("input, select, textarea", formContact).change(function (event) {
      event.preventDefault();
      var formElement = $(this).closest(formContact);
      var dataForms = formElement.getSerializeForm();
      var count = 0;
      $.each(dataForms, function (key, value) {
        if (value == "") count++;
      });
      $(formElement)
        .find(".js-button")
        .attr("disabled", count > 0);
    });

    $(formContact).submit(function (event) {
      event.preventDefault();
      var $this = $(this);
      var dataForm = $this.getSerializeForm();
      Main.setLoading(true);
      $this
        .find(".is-invalid")
        .removeClass("is-invalid")
        .next(".invalid-feedback")
        .text("");
      $.ajax({
        url: variables.HOST + "/wp-json/vietis/v1/register-contact",
        type: "POST",
        data: dataForm,
        beforeSend: function (xhr) {
          xhr.setRequestHeader("X-WP-Nonce", variables.NONCE);
        },
        success: function (response) {
          Main.setLoading(false);
          if (response.message) alert(response.message);
          if (response.data && response.data.redirect)
            window.location.href = response.data.redirect;
          if (response.errors) {
            $.each(response.errors, function (key, value) {
              var input = $('[name="' + key + '"]', $this);
              var invalid = $('[data-invalid="' + key + '"]', $this);
              input.addClass("is-invalid");
              invalid.text(value);
            });
          }
          if (response.status == 200) Main.reload();
        },
        error: function (error) {
          Main.setLoading(false);
          if (error.responseJSON.message) alert(error.responseJSON.message);
        },
      });
      return false;
    });

    $(".js-map", ".js-block-contact-map").click(function (event) {
      event.preventDefault();
      var $this = $(this);
      var href = $this.attr("href");
      if (!href) return false;
      var parent = $this.closest(".js-block-contact-map");
      var iframe = parent.find(".js-iframe-map");
      parent.find(".js-map").removeClass("active");
      $this.addClass("active");
      iframe.attr("src", href);
      $("html, body").animate(
        {
          scrollTop: iframe.offset().top - 200,
        },
        300
      );
      return false;
    });
  });
})(jQuery);
