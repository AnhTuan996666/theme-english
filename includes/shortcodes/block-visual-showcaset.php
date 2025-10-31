<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/visual-showcaset',
    'callback' => 'shortcode_block_visual_showcaset'
  ];

  function shortcode_block_visual_showcaset($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);
    $code = rand(00000, 99999);
    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items');
    ob_start();
?>
    <div class="block block-visual-showcaset block-visual-showcaset-<?= $code ?>" style="<?= esc_attr($styleBlock); ?>" data-aos="fade-up" data-aos-duration="800">
    <?= $videoBackground; ?>
    <div class="container">
      <?php if(!empty($title)): ?>
      <div class="wrap">
        <div class="text">
          <div class="title">
            <div class="ttl fs-4"><?= $title; ?></div>
          </div>
        </div>
      </div>
      <?php endif; ?>
      <div class="wrapper-item">
        <div class="block-swiper swiper js-swiper-<?= $code ?>">
          <div class="swiper-wrapper">
            <?php foreach($items as $key => $value): ?>
            <?php
              $url = Arr::get($value, 'url');
              $alt = Arr::get($value, 'alt');
            ?>
            <div class="swiper-slide"><img class="img" src="<?= $url ?>" alt="<?= $alt ?>"></div>
            <?php endforeach; ?>
          </div>
          <div class="cover">
            <div class="dot">
              <div class="swiper-pagination swiper-pagination-<?= $code ?>"></div>
              <div class="box-action">
                <div class="swiper-button-prev-<?= $code ?>"><i class="fa-solid fa-arrow-left-long"></i></div>
                <div class="swiper-button-next-<?= $code ?>"><i class="fa-solid fa-arrow-right-long"></i></div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  </div>
  <script>
    (function($) {
      $(function() {
        const images = <?php echo json_encode($items); ?>;
        var swiper = new Swiper(".js-swiper-<?= $code ?>", {
          spaceBetween: 0,
          slidesPerView: 1,
          loop: true,
          speed: 2000,
          effect: 'slide',
          autoplay: {
            delay: 3000,
            disableOnInteraction: false,
          },
          navigation: {
            nextEl: ".swiper-button-next-<?= $code ?>",
            prevEl: ".swiper-button-prev-<?= $code ?>",
          },
          pagination: {
            el: ".swiper-pagination-<?= $code ?>",
            clickable: true,
            renderBullet: function (index, className) {
              let item = images[index];
              return `<span class="${className}"><img class="img" src="${item.url}" alt="${item.alt}"></span>`;
            },
          },
        });
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
  }
?>
