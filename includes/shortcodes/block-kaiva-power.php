<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/kaiva-power',
  'callback' => 'shortcode_block_kaiva_power'
];

function getColWidth($width)
{
  return round(($width * 12) / 100);
}

function shortcode_block_kaiva_power($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title', '');
  $powers = Arr::get($atts, 'powers', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');

  ob_start(); ?>
  <div class="block block-kaiva-power" style="<?= esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="kaiva-power-label" data-aos="fade-up" data-aos-duration="400">
        <?php _e('Kaiva\'s power', 'vietis'); ?>
      </div>
      <h2 class="block-title" data-aos="fade-up" data-aos-duration="400">
        <?php echo wp_kses_post($title); ?>
      </h2>

      <div class="kaiva-power-tabs">
        <ul class="nav nav-tabs" role="tablist">
          <?php foreach ($powers as $index => $power) : ?>
            <li class="nav-item" role="presentation" data-aos="fade-up" data-aos-duration="400" data-aos-delay="<?= $index * 100; ?>">
              <button
                class="nav-link <?= ($index === 0) ? 'active' : ''; ?>"
                data-bs-toggle="tab"
                data-bs-target="#kaiva-power-tab-<?= $index; ?>"
                type="button"
                role="tab">
                <?php if (!empty(Arr::get($power, 'icon'))) : ?>
                  <img src="<?= esc_url(Arr::get($power, 'icon')); ?>" alt="power-icon">
                <?php endif; ?>
                <span class="nav-link-text"><?= wp_kses_post(Arr::get($power, 'title', '')); ?></span>
              </button>
            </li>
          <?php endforeach; ?>
        </ul>

        <div class="tab-content" data-aos="fade-up" data-aos-duration="400">
          <?php foreach ($powers as $index => $power) : ?>
            <div
              class="tab-pane fade <?= ($index === 0 || Arr::get($power, 'isActive', false)) ? 'show active' : ''; ?>"
              id="kaiva-power-tab-<?= $index; ?>"
              role="tabpanel">
              <div class="power-content">
                <h3 class="content-title">
                  <?= wp_kses_post(Arr::get($power, 'title', '')); ?>
                </h3>

                <div class="row">
                  <?php
                  $medias = Arr::get($power, 'medias', []);
                  if (!empty($medias)) :
                    foreach ($medias as $mediaIndex => $media) :
                      $mediaWidth = Arr::get($media, 'width', 100);
                      $mediaOrder = Arr::get($media, 'order', 1);
                      $colWidth = getColWidth($mediaWidth);
                  ?>
                      <div class="col col-12 col-lg-<?= $colWidth; ?> order-<?= $mediaOrder; ?>">
                        <div class="media-item">
                          <?php if (Arr::get($media, 'type') === 'image') : ?>
                            <img src="<?= esc_url(Arr::get($media, 'url')); ?>" alt="" class="img-fluid">
                          <?php elseif (Arr::get($media, 'type') === 'video') : ?>
                            <div class="video-wrapper">
                              <div class="video-preview">
                                <img
                                  src="<?= esc_url(Arr::get($media, 'thumbnail') ?: Arr::get($media, 'url')); ?>"
                                  alt="video thumbnail"
                                  class="video-thumbnail" />
                                <?php if (!empty(Arr::get($media, 'url'))) : ?>
                                <button
                                  class="play-button"
                                  data-video-url="<?= esc_url(Arr::get($media, 'url')); ?>">
                                  <span class="play-icon"></span>
                                </button>
                                <?php endif; ?>
                              </div>
                            </div>
                          <?php endif; ?>
                        </div>
                      </div>
                  <?php
                    endforeach;
                  endif;

                  $powerWidth = Arr::get($power, 'width', 100);
                  $powerOrder = Arr::get($power, 'order', 1);
                  $powerColWidth = getColWidth($powerWidth);
                  ?>
                  <div class="col col-12 col-lg-<?= $powerColWidth; ?> order-<?= $powerOrder; ?>">
                    <div class="comparison-blocks">
                      <div class="not-good-block">
                        <div class="comparison-header">
                          <span class="icon">
                            <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-book.svg'); ?>" alt="traditional">
                          </span>
                          <h4><?= wp_kses_post(Arr::get($power, 'notGoods.title', '')); ?></h4>
                        </div>
                        <div class="block-content">
                          <?php
                          $notGoodItems = Arr::get($power, 'notGoods.items', []);
                          foreach ($notGoodItems as $item) :
                          ?>
                            <div class="item">
                              <span class="item-icon">
                                <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-donot.svg'); ?>" alt="minus">
                              </span>
                              <span class="text"><?= wp_kses_post($item); ?></span>
                            </div>
                          <?php endforeach; ?>
                        </div>
                      </div>

                      <div class="middle-block">
                        <div class="vs-label">VS</div>
                      </div>

                      <div class="good-block">
                        <div class="comparison-header">
                          <span class="icon">
                            <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-star.svg'); ?>" alt="ai-powered">
                          </span>
                          <h4><?= wp_kses_post(Arr::get($power, 'goods.title', '')); ?></h4>
                        </div>
                        <div class="block-content">
                          <?php
                          $goodItems = Arr::get($power, 'goods.items', []);
                          foreach ($goodItems as $item) :
                          ?>
                            <div class="item">
                              <span class="item-icon">
                                <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-happy.svg'); ?>" alt="check">
                              </span>
                              <span class="text"><?= wp_kses_post($item); ?></span>
                            </div>
                          <?php endforeach; ?>
                        </div>
                      </div>
                    </div>
                  </div>
                </div>

                <?php if (!empty(Arr::get($power, 'example'))) : ?>
                  <div class="example">
                    <div class="icon">
                      <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/product/kaiva/ico-example.svg'); ?>" alt="example">
                    </div>
                    <div><?= wp_kses_post(Arr::get($power, 'example', '')); ?></div>
                  </div>
                <?php endif; ?>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </div>
  <div id="videoModalContainer"></div>
  <script>
    jQuery(document).ready(function($) {
      const modalHTML = `
    <div class="modal modal-custom-video fade" id="videoModal" tabindex="-1" aria-hidden="true">
      <div class="modal-dialog modal-dialog-centered modal-xl">
        <div class="modal-content">
          <div class="modal-header">
            <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
          </div>
          <div class="modal-body">
            <div class="ratio">
              <video controls playsinline id="modalVideo">
                <source src="" type="video/mp4">
              </video>
            </div>
          </div>
        </div>
      </div>
    </div>
  `;

      const modalContainer = document.getElementById('videoModalContainer');
      if (modalContainer) {
        modalContainer.innerHTML = modalHTML;

        const videoModal = document.getElementById('videoModal');
        const modal = new bootstrap.Modal(videoModal);
        const modalVideo = videoModal.querySelector('video');
        const ratioDiv = modalVideo.closest('.ratio');

        function calculateVideoSize() {
          const windowWidth = window.innerWidth;
          const windowHeight = window.innerHeight;
          const videoWidth = modalVideo.videoWidth;
          const videoHeight = modalVideo.videoHeight;
          
          if (!videoWidth || !videoHeight) return;

          const videoRatio = videoWidth / videoHeight;
          const windowRatio = windowWidth / windowHeight;
          
          // Tính toán kích thước tối đa có thể của video
          const maxWidth = Math.min(windowWidth * 0.9, 1200); // 90% màn hình, max 1200px
          const maxHeight = windowHeight * 0.8; // 80% chiều cao màn hình
          
          let finalWidth, finalHeight;
          
          if (videoRatio > windowRatio) {
            // Video rộng hơn màn hình
            finalWidth = Math.min(maxWidth, windowWidth * 0.9);
            finalHeight = finalWidth / videoRatio;
            
            // Kiểm tra nếu chiều cao vượt quá giới hạn
            if (finalHeight > maxHeight) {
              finalHeight = maxHeight;
              finalWidth = finalHeight * videoRatio;
            }
          } else {
            // Video cao hơn màn hình
            finalHeight = Math.min(maxHeight, windowHeight * 0.8);
            finalWidth = finalHeight * videoRatio;
            
            // Kiểm tra nếu chiều rộng vượt quá giới hạn
            if (finalWidth > maxWidth) {
              finalWidth = maxWidth;
              finalHeight = finalWidth / videoRatio;
            }
          }

          // Cập nhật style cho container
          ratioDiv.style.width = `${finalWidth}px`;
          ratioDiv.style.height = `${finalHeight}px`;
          ratioDiv.style.margin = '0 auto';
        }

        // Xử lý tất cả các nút play
        document.querySelectorAll('.play-button').forEach(button => {
          button.addEventListener('click', function() {
            const videoUrl = this.getAttribute('data-video-url');
            if (!videoUrl) return;

            modalVideo.querySelector('source').src = videoUrl;
            modalVideo.load();
            modal.show();
          });
        });

        // Lắng nghe sự kiện loadedmetadata để lấy kích thước video
        modalVideo.addEventListener('loadedmetadata', function() {
          calculateVideoSize();
        });

        // Xử lý khi resize window
        window.addEventListener('resize', function() {
          if (videoModal.classList.contains('show')) {
            calculateVideoSize();
          }
        });

        // Xử lý sự kiện modal
        videoModal.addEventListener('shown.bs.modal', function() {
          if (modalVideo) {
            modalVideo.play()
              .then(() => {
                console.log('Video playing');
              })
              .catch((error) => {
                console.log('Error playing video:', error);
              });
          }
        });

        videoModal.addEventListener('hidden.bs.modal', function() {
          if (modalVideo) {
            modalVideo.pause();
            modalVideo.currentTime = 0;
            modalVideo.querySelector('source').src = '';
            modalVideo.load();
          }
        });
      }
    });
  </script>
<?php
  return ob_get_clean();
}
