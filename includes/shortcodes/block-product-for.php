<?php
global $registerBlock;
$registerBlock[] = [
    'block_type' => 'create-block/product-for',
    'callback' => 'shortcode_block_product_for'
];

function shortcode_block_product_for($atts, $content)
{
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);
    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $items = Arr::get($atts, 'items',  []);
    ob_start(); ?>

    <div class="block block-product-for" style="<?= esc_attr($styleBlock); ?>">
        <?= $videoBackground; ?>
        <div class="container">
            <div class="title fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>

            <div class="wrap">
                <?php foreach ($items as $index => $item): ?>
                    <?php
                        $image = Arr::get($item, 'image.url');
                        $alt = Arr::get($item, 'alt');
                        $ttl = Arr::get($item, 'ttl');
                        $txt = Arr::get($item, 'txt');
                    ?>
                    <div class="item">
                        <div class="img" data-aos="fade-right" data-aos-duration="500"><img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>"></div>
                        <div class="ttl" data-aos="fade-right" data-aos-duration="600"><?=$ttl?></div>
                        <div class="txt" data-aos="fade-right" data-aos-duration="700"><?=$txt?></div>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div> 
<?php
    return ob_get_clean();
}
