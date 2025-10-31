<?php
global $registerBlock;
$registerBlock[] = [
    'block_type' => 'create-block/about-certificate',
    'callback' => 'shortcode_block_about_certificate'
];

function shortcode_block_about_certificate($atts)
{
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);
    $data = Arr::get($atts, 'data',  []);
    $img_background = Arr::get($data, 'img_background.url');
    $icon = Arr::get($data, 'icon.url');
    $items = Arr::get($atts, 'items',  []);

    ob_start(); ?>
    <div class="block block-about-certificate" style="<?= esc_attr($styleBlock); ?>">
        <div class="overlay" style="<?= esc_attr($styleBlock); ?>"></div>
        <div class="img-bg">
            <?php if ($img_background): ?>
                <img class="img" src="<?= $img_background ?>" alt="" />
            <?php endif; ?>
        </div>
        <?= $videoBackground; ?>
        <div class="container">
            <?php if ($items): ?>
                <div class="wrapper-item" data-aos="fade-right" data-aos-duration="400">
                    <?php foreach ($items as $key => $item): ?>
                        <?php
                        $image = Arr::get($item, 'image.url');
                        if (!$image) continue;
                        $alt = Arr::get($item, 'alt');
                        $ttl = Arr::get($item, 'ttl');
                        $txt = Arr::get($item, 'txt');
                        $color = Arr::get($item, 'color');
                        ?>
                        <div class="item">
                            <div class="wrap" style="background: <?= $color; ?>;">
                                <div class="icon">
                                    <img src="<?= $icon; ?>" alt="">
                                </div>
                                <div class="image">
                                    <img src="<?= $image; ?>" alt="<?= $alt; ?>" class="img">
                                </div>
                                <div class="text">
                                    <div class="ttl"><?= $ttl; ?></div>
                                    <div class="txt"><?= $txt; ?></div>
                                </div>
                            </div>
                        </div>
                    <?php endforeach; ?>
                </div>
            <?php endif; ?>
        </div>
    </div>
<?php
    return ob_get_clean();
}
