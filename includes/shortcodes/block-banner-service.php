<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/banner-service',
  'callback' => 'shortcode_block_banner_service'
];

function shortcode_block_banner_service($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $data = Arr::get($atts, 'data',  []);
  $title_001 = Arr::get($data, 'title_001');
  $title_002 = Arr::get($data, 'title_002');
  $description = Arr::get($data, 'description');
  $banner_img_type = Arr::get($data, 'banner_img.type');
  $banner_img = Arr::get($data, 'banner_img.url');
  $avt_video = Arr::get($data, 'avt_video.url');
  $bg_img = Arr::get($data, 'bg_img.url');
  $items = Arr::get($atts, 'items', []);

  ob_start(); ?>
  <div class="block block-banner-service" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <?php if ($bg_img): ?>
      <img src="<?= esc_attr($bg_img); ?>" alt="bg_img" class="block-background-image">
    <?php endif; ?>
    <div class="container">
      <div class="wrap">
        <div class="text">
          <div class="title">
            <?php if(!empty( $title_002)): ?>
            <div class="ttl_002 fs-0" data-aos="fade-right" data-aos-duration="500"><?= $title_002; ?></div>
            <?php endif; ?>
            <?php if(!empty( $title_001)): ?>
            <div class="ttl_001 fs-3" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></div>
            <?php endif; ?>
          </div>
          <?php if($description): ?>
          <div class="desc" data-aos="fade-right" data-aos-duration="600"><?= $description; ?></div>
          <?php endif; ?>
          <?php if ($items): ?>
            <div class="contact" data-aos="fade-right" data-aos-duration="700">
              <?php foreach ($items as $key => $value): ?>
              <?php
                $txt_button = Arr::get($value, 'txt_button');
                if (!$txt_button) continue;
              ?>
                <div class="contact-btn" style="background: <?= Arr::get($value, 'color', '#CA2033')  ?>;"><a href="<?= Arr::get($value, 'link_button.url'); ?>" target="<?= Arr::get($value, 'link_button.newTab') ? '_blank' : '' ?>"><?= Arr::get($value, 'txt_button'); ?></a></div>
              <?php endforeach; ?>
            </div>
          <?php endif; ?>
        </div>
        <?php if ($banner_img): ?>
          <div class="img">
            <div data-aos="fade-left" data-aos-duration="1000">
              <?php if ($banner_img_type === "image"): ?>
              <img src="<?= esc_attr($banner_img); ?>" alt="img-002"/>
              <?php else: ?>
              <img src="<?= esc_attr($avt_video); ?>" alt="avt_video"/>
              <button type="button" class="btn btn-play" id="playPauseBtn" data-bs-toggle="modal" data-bs-target="#modalVideoInTro">▶</button>
              <?php endif; ?>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div><!-- .block-banner -->
  <!-- Modal -->
  <?php if ($banner_img_type === "video"): ?>
    <div class="modal modal-video fade" id="modalVideoInTro" tabindex="-1" aria-labelledby="modalVideoInTroLabel" aria-hidden="true">
        <div class="modal-dialog modal-xl">
          <div class="modal-content">
          <div class="modal-header">
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
            <div class="modal-body">
              <video autoplay muted loop id="myVideo">
                <source src="<?= esc_attr($banner_img); ?>" type="video/mp4">
              </video>
            </div>
          </div>
        </div>
      </div>
    <?php endif; ?>

  <script>
    (function($) {
      $(function() {
        const $video = $("#myVideo");
        if(!$video.length) return;
        const $modalVideoInTro = $("#modalVideoInTro");

        if($modalVideoInTro.hasClass('show')) {
          $video[0].play()
        } else {
          $video[0].paused
        }
      });
    })(jQuery);
  </script>
<?php
  return ob_get_clean();
}
