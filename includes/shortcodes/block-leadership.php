<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/leadership',
    'callback' => 'shortcode_block_leadership'
  ];

  function shortcode_block_leadership($atts, $content) {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);
    $code = rand(00000, 99999);
    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items',  []);
    ob_start();
?>
  <div class="block block-leadership-new block-leadership-new-<?= $code; ?>" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="title text-center">
        <div class="ttl fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
      </div>
      <?php if ($items): ?>
        <div class="wrapper-item swiper js-swiper-teams-<?= $code; ?>">
          <div class="swiper-wrapper" data-aos="fade-right" data-aos-duration="500">
            <?php foreach ($items as $key => $item): ?>
              <?php
                $image = Arr::get($item, 'image.url');
                if (!$image) continue;
                $alt = Arr::get($item, 'alt');
                $ttl = Arr::get($item, 'title');
                $des = Arr::get($item, 'desc');
              ?>
              
                <div class="swiper-slide item">
                  <div class="wrap">
                    <img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>">
                  </div>
                  <div class="content">
                    <h4 class="ttl"><?=$ttl?></h4>
                    <p class="txt"><?=$des?></p>
                  </div>
                </div>
              
            <?php endforeach ?>
          </div>
          <!-- Pagination -->
          <div class="swiper-pagination"></div>
        </div>
      <?php endif ?>
    </div>
  </div>

  <script>
    (function ($) {
      $(document).ready(function () {
        const swiper = new Swiper(".js-swiper-teams-<?= $code; ?>", {
          slidesPerView: 5,
          spaceBetween: 20,
          loop: true,
          autoplay: false,
          slidesPerGroup: 5,
          speed: 800,
          effect: "slide",
          grabCursor: true,
          touchRatio: 1.5,
          touchAngle: 45,
          pagination: {
            el: ".swiper-pagination",
            clickable: true,
            renderBullet: function (index, className) {
              const swiper = this;
              const totalSlides = swiper.slides.length;
              const slidesPerView = swiper.params.slidesPerView;
              const totalGroups = Math.floor(totalSlides / slidesPerView);
              
              return index < totalGroups ? `<span class="${className}"></span>` : "";
            },
          },
          breakpoints: {
            1200: { 
              slidesPerView: 5,
              slidesPerGroup: 5
            },
            992: { 
              slidesPerView: 5,
              slidesPerGroup: 5
            },
            768: { 
              slidesPerView: 3,
              slidesPerGroup: 3
            },
            600: { 
              slidesPerView: 2,
              slidesPerGroup: 2
            },
            375: { 
              slidesPerView: 2,
              slidesPerGroup: 2
            },
            320: { 
              slidesPerView: 2,
              slidesPerGroup: 2
            }
          },
        });

        const observer = new IntersectionObserver((entries) => {
          entries.forEach(entry => {
            if (entry.isIntersecting) {
              swiper.autoplay.start();
            } else {
              swiper.autoplay.stop();
            }
          });
        }, {
          threshold: 0.5
        });

        observer.observe(document.querySelector('.block-leadership-new-<?= $code; ?>'));
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
}
?>
