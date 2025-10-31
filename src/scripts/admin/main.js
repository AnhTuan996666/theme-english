(function ($) {
  "use strict";
  $(function () {
    // $(".js-color-field").wpColorPicker();

    /* .js-term-field-image */
    var frame;
    $('.img', '.js-term-field-image').on('click', function(e){
      e.preventDefault();
      var image = $(this);
      var parent = image.parents('.js-term-field-image');
      var input = parent.find('.input');

      if (frame) {
        frame.open();
        return;
      }

      frame = wp.media({
        title: 'Select or Upload Media',
        button: {
            text: 'Use this media'
        },
        library: { type: 'image' },
        multiple: false
      });

      frame.on('select', function(){
        var attachment = frame.state().get('selection').first().toJSON();
        image.html('<img src="' + attachment.url + '" alt="" />');
        input.val(attachment.id)
        parent.addClass('active');
      });

      frame.open();
    });

    $('.btn-close', '.js-term-field-image').on('click', function(e){
      var parent = $(this).parents('.js-term-field-image');
      parent.removeClass('active');
      parent.find('.img').html('');
      parent.find('.input').val('');
    });

    $(document).ajaxComplete(function(event, xhr, settings) {
      if (settings.data && settings.data.indexOf('action=add-tag') !== -1) {
        if (xhr.status == 200) $('.btn-close', '.js-term-field-image').click();
      }
    });
    /* END: .js-term-field-image */
  });
})(jQuery);