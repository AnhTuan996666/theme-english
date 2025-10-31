<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/clients',
  'callback' => 'shortcode_block_clients'
];

function shortcode_block_clients($atts)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title');
  $items_image_01 = Arr::get($atts, 'items', []);
  $items_image_02 = Arr::get($atts, 'items2', []);
  $code = rand(00000, 99999);

  ob_start(); ?>
  <div class="block block-clients" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container-fluid">
      <h4 class="ttl fs-4" data-aos="fade-right" data-aos-duration="400"><span><?= $title; ?></span></h4>
      <div class="slider scroller-x scroller-x-<?= $code ?>" data-direction="right" data-speed="slow" data-animated="true">
        <div class="slider-track scroller-x__list">
          <?php foreach ($items_image_01 as $key => $item): ?>
            <?php
            $image = Arr::get($item, 'url');
            if (!$image) continue;
            $alt = Arr::get($item, 'alt');
            ?>
            <div class="slide"><img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>"></div>
          <?php endforeach; ?>
        </div>
      </div>
      <div class="slider scroller-x scroller-x-<?= $code ?>" data-direction="left" data-speed="slow" data-animated="true">
        <div class="slider-track scroller-x__list">
          <?php foreach ($items_image_02 as $key => $item): ?>
            <?php
            $image = Arr::get($item, 'url');
            if (!$image) continue;
            $alt = Arr::get($item, 'alt');
            ?>
            <div class="slide"><img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>"></div>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </div>

  <script>
    (function ($) {
      $(function () {
        $(".scroller-x.scroller-x-<?= $code ?>").each(function () {
          var $scroller = $(this);
          $scroller.attr("data-animated", true);
          var $scrollerInner = $scroller.find(".scroller-x__list");
          if ($scrollerInner.length === 0) return;

          var $scrollerContent = $scrollerInner.children();
          var duplicatedItems = [];
          $scrollerContent.each(function () {
            var duplicatedHTML = $(this)[0].outerHTML;
            var $duplicatedItem = $(duplicatedHTML).attr("data-duplicated", "true");
            duplicatedItems.push($duplicatedItem);
          });

          $scrollerInner.append(duplicatedItems);

          $scrollerInner.css("animation", "none");
          setTimeout(() => {
            $scrollerInner.css("animation", "");
          }, 10);
        });
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
}
