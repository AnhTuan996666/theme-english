<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/feedback',
    'callback' => 'shortcode_block_feedback'
  ];

  function shortcode_block_feedback($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);
    $code = rand(00000, 99999);
    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items');
    $images = [];
    ob_start();
?>
    <div class="block block-feedback block-feedback-<?= $code ?>" style="<?= esc_attr($styleBlock); ?>" data-aos="fade-up" data-aos-duration="800">
      <?= $videoBackground; ?>
      <div class="bg-over"></div>
      <div class="container">
        <?php if(!empty($title)): ?>
        <div class="wrap">
          <div class="text">
            <div class="title">
              <div class="ttl fs-0"><?= $title; ?></div>
            </div>
          </div>
        </div>
        <?php endif; ?>
        <div class="wrapper-item">
          <div class="block-swiper swiper js-swiper-<?= $code ?>">
            <div class="swiper-wrapper">
              <?php foreach($items as $key => $value): ?>
                <?php
                  $txt = Arr::get($value, 'text');
                  if (empty($txt)) continue;
                  $name = Arr::get($value, 'name');
                  $img = Arr::get($value, 'img');
                  $images[] = !empty($img['url']) ? $img['url'] : RESOURCE_HOST . '/assets/img/web/image-default.png';
                ?>
              <div class="swiper-slide item">
                <p class="txt fs-3"><?= $txt ?></p>
                <?php if(!empty($name)): ?>
                <div class="author">
                  <span class="name"><?= $name ?></span>
                </div>
                <?php endif; ?>
              </div>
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
  </div>
  <script>
    (function($) {
      $(function() {
        const images = <?php echo json_encode($images); ?>;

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
              return `<span class="${className}"><img class="img" src="${item}" alt="image-${index}"></span>`;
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
