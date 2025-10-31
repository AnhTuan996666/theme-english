<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/industrie',
    'callback' => 'shortcode_block_industrie'
  ];

  function shortcode_block_industrie($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $desc = Arr::get($data, 'desc');
    $steps = Arr::get($atts, 'items', []);
    $code = rand(00000, 99999);
    ob_start();
?>
    <div class="block block-industrie block-industrie-<?= $code; ?>"  style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <div class="text">
          <div class="title">
            <div class="ttl_001 fs-0" data-aos="fade-right" data-aos-duration="500"><?= $title; ?></div>
          </div>
          <?php if($desc): ?>
            <div class="desc">
              <div data-aos="fade-right" data-aos-duration="500"><?= $desc; ?></div>
            </div>
          <?php endif; ?>
        </div>
      </div>
      <div class="wrapper-item" data-aos="fade-right" data-aos-duration="400">
        <div class="item">
          <?php if($steps):
            $numberCount = count($steps) + 1;
          ?>
          <div class="left">
            <?php foreach ($steps as $key => $item) :
              $ttl = Arr::get( $item, "title",'Your title', true);
            ?>
            <div class="text">
              <p class="txt js-item-tabs"><?= $ttl ?></p>
            </div>
            <?php endforeach ?>
          </div>
          <div class="right swiper js-swiper-industrie-<?= $code; ?>">
            <div class="swiper-wrapper">
              <?php
                foreach ($steps as $key => $item) :
                $ttl = Arr::get($item, "title", 'Your title', true);
                $txt = Arr::get($item, "txt", '', true);
                $tech_list = Arr::get($item, "tech_list", [
                  "value" => []
                ]);
                $numberCount--;
              ?>
              <div id="js-show-item-<?= $code . "-" . $key ?>" class="swiper-slide box" style="z-index: <?= $numberCount ?>">
                <div class="block">
                  <h2 class="ttl"><?= $ttl ?></h2>
                </div>
                <div class="slug">
                  <p class="txt all"><?= $txt ?></p>
                  <?php if(!empty($tech_list['value'])) :?>
                  <ul class="slug-list">
                    <?php foreach ($tech_list['value'] as $tech) :?>
                      <li><?= $tech ?></li>
                    <?php endforeach ?>
                  </ul>
                  <?php endif; ?>
                </div>
              </div>
              <?php endforeach ?>
              <div class="slide-navigation"></div>
            </div>
            <div class="swiper-pagination"></div>
          </div>
          <?php endif ?>
        </div>
      </div>
    </div>
  </div>
  <script>
  (function($) {
    $(function() {
      var swiperIndustrie = null;
      function handleLargeScreen() {
        // Hủy Swiper nếu đã tồn tại
        if (swiperIndustrie) {
        swiperIndustrie.destroy(true, true); 
        swiperIndustrie = null;
        }
        var elRightBox = $(".block-industrie .right .box");
        var itemTabs = $(".block-industrie .js-item-tabs");

        elRightBox.removeClass("show");
        elRightBox.first().addClass("show");

        itemTabs.removeClass("active");
        itemTabs.first().addClass("active");

        itemTabs.each(function(index) {
          var itemID = index;
          var item = $(this);
          var itemShow = $("#js-show-item-<?= $code . "-"?>" + itemID);

          item.click(function() {
            itemTabs.removeClass("active");
            item.addClass("active");

            elRightBox.removeClass("show");
            itemShow.addClass("show");
          });
        });

        elRightBox.each(function(index) {
          var itemID = index;
          var itemShow = "js-show-item-<?= $code . "-"?>" + itemID;
          $(this).attr('id', itemShow);
        });
      }

      function handleSmallScreen() {
        var slickSlide = $(".js-swiper-industrie-<?= $code; ?> .swiper-wrapper");
        var itemCount = slickSlide.children().length;

        if (itemCount > 1 && !swiperIndustrie) {
          swiperIndustrie = new Swiper(".js-swiper-industrie-<?= $code; ?>", {
            autoplay: {
              delay: 5000,
              disableOnInteraction: false,
            },
            pagination: {
              el: ".swiper-pagination",
              clickable: true,
            },
            autoHeight: true
          });
        }
      }

      $(window).on('resize', function() {
        var width = $(window).width();

        if (width > 991) {
          handleLargeScreen();
        } else {
          handleSmallScreen();
        }
      }).trigger('resize');
    });
  })(jQuery);
</script>
<?php
  return ob_get_clean();
  }
?>
