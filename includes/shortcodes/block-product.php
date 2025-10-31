<?php
global $registerBlock;
$registerBlock[] = [
    'block_type' => 'create-block/product',
    'callback' => 'shortcode_block_product'
];

function shortcode_block_product($atts, $content)
{
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items',  []);
    $code = rand(00000, 99999);

    ob_start(); ?>
    <div class="block block-product block-product-<?= $code; ?>" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
        <div class="container">
            <h3 class="title fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title ?></h3>
        </div>

        <div class="container u-sp">
            <div class="swiper product-thumbs-sp product-thumbs-sp-<?= $code; ?>">
                <div class="content swiper-wrapper">
                    <?php foreach ($items as $item) : ?>
                        <div class="detail swiper-slide"></div>
                    <?php endforeach; ?>
                    <div class="swiper-button-prev--fixed"><span class="material-symbols-outlined">east</span></div>
                    <div class="swiper-button-next--fixed"><span class="material-symbols-outlined">west</span></div>
                </div>
            </div>
        </div>

        <div class="swiper product-video product-video-<?= $code; ?>">
            <div class="swiper-wrapper">
                <?php foreach ($items as $item) : ?>
                    <div class="swiper-slide">
                        <?php if (!empty(Arr::get($item, 'video.url'))) : ?>
                            <video class="bg-video" autoplay loop playsinline muted>
                                <source src="<?= esc_url(Arr::get($item, 'video.url')); ?>" type="video/mp4">
                            </video>
                        <?php else : ?>
                            <img src="<?= esc_url(Arr::get($item, 'image.url')); ?>" alt="<?= esc_attr(Arr::get($item, 'title')); ?>" class="bg-image">
                        <?php endif; ?>
                        <div class="sp-detail u-sp">
                            <p class="sp-detail-ttl"><?= esc_html(Arr::get($item, 'title')); ?></p>
                            <p class="sp-detail-txt"><?= esc_html(Arr::get($item, 'description')); ?></p>
                            <div class="sp-detail-btn">
                                <a class="sp-detail-btn__link" href="<?= esc_attr(Arr::get($item, 'button.link_button.url')); ?>"
                                    <?= Arr::get($item, 'button.link_button.newTab') == 1 ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>>
                                    <?= esc_html(Arr::get($item, 'button.txt_button')); ?>
                                </a>
                            </div>
                        </div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>

        <div class="container u-pc">
            <div class="swiper product-thumbs-pc product-thumbs-pc-<?= $code; ?>">
                <div class="content swiper-wrapper">
                    <?php foreach ($items as $item) : ?>
                        <div class="detail swiper-slide">
                            <p class="detail-ttl"><?= esc_html(Arr::get($item, 'title')); ?></p>
                            <p class="detail-txt"><?= esc_html(Arr::get($item, 'description')); ?></p>
                            <a class="btn-prd" href="<?= esc_attr(Arr::get($item, 'button.link_button.url')); ?>" 
                                <?= Arr::get($item, 'button.link_button.newTab') == 1 ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>>
                                <?= esc_html(Arr::get($item, 'button.txt_button')); ?>
                            </a>
                        </div>
                    <?php endforeach; ?>
                </div>
            </div>
        </div>
    </div>

    <script>
        jQuery(document).ready(function($) {
            var productThumbsSP = new Swiper(".product-thumbs-sp-<?= $code; ?>", {
                spaceBetween: 10,
                slidesPerView: "auto",
                loop: true,
                freeMode: true,
                watchSlidesProgress: true,
            });

            var productThumbsPC = new Swiper(".product-thumbs-pc-<?= $code; ?>", {
                spaceBetween: 10,
                slidesPerView: "auto",
                loop: true,
                freeMode: true,
                watchSlidesProgress: true,
            });

            var productVideo = new Swiper(".product-video-<?= $code; ?>", {
                spaceBetween: 10,
                loop: true,
                navigation: {
                    nextEl: ".swiper-button-prev--fixed",
                    prevEl: ".swiper-button-next--fixed",
                },
                autoplay: {
                    delay: 10000,
                    disableOnInteraction: false,
                },
                thumbs: {
                    swiper: $(window).width() < 1200 ? productThumbsSP : productThumbsPC
                },
            });

            $(window).on("resize", function() {
                productVideo.thumbs.swiper = $(window).width() < 1200 ? productThumbsSP : productThumbsPC;
                productVideo.update();
            });
        });
    </script>

<?php
    return ob_get_clean();
}
