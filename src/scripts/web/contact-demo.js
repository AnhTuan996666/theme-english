var Contact = {};
(function ($) {
  "use strict";

  $(function () {
    var formContactDemo = ".js-form-demo";
    var checkProduct = ".js-check-product";
    $("input, select", formContactDemo).change(function (event) {
      event.preventDefault();
      var formElement = $(this).closest(formContactDemo);
      var dataForms = formElement.getSerializeForm();
      var count = 0;
      $.each(dataForms, function (key, value) {
        if (value == "") count++;
      });
      $(formElement)
        .find(".js-button-send-demo")
        .attr("disabled", count > 0);
    });

    $(formContactDemo).submit(function (event) {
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
        url: variables.HOST + "/wp-json/vietis/v1/register-contact-demo",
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

    $(checkProduct).click(function (e) {
      let name = e.target.value;

      $(".banner-demo img").hide();
      $("#banner-" + name).show();
    });
  });
})(jQuery);
