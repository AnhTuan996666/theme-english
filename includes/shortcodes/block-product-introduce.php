<?php
global $registerBlock;
$registerBlock[] = [
    'block_type' => 'create-block/product-introduce',
    'callback' => 'shortcode_block_product_introduce'
];

function shortcode_block_product_introduce($atts, $content)
{
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title_001 = Arr::get($data, 'title_001');
    $title_002 = Arr::get($data, 'title_002');

    $items = Arr::get($atts, 'items',  []);
    $wrapLists = array_chunk($items, ceil(count($items) / 3)); 
    ob_start(); ?>

    <div class="block block-product-introduce" style="<?= esc_attr($styleBlock); ?>">
        <?= $videoBackground; ?>
        <div class="container">
            <div class="title">
                <div class="ttl_001 fs-0" data-aos="fade-right" data-aos-duration="400"><?= $title_001; ?></div>
                <div class="ttl_002 fs-0" data-aos="fade-right" data-aos-duration="500"><?= $title_002; ?></div>
            </div>

            <div class="wrap">
                <?php foreach ($wrapLists as $wrapList): ?>
                    <div class="wrap-list">
                        <?php foreach ($wrapList as $item): ?>
                            <?php
                                $ttl = Arr::get($item, 'ttl');
                                $txt = Arr::get($item, 'txt');
                            ?>
                            <div class="item" data-aos="fade-right" data-aos-duration="500">
                                <div class="ttl"><?=$ttl?></div>
                                <div class="txt"><?=$txt?></div>
                            </div>
                        <?php endforeach; ?>
                    </div>
                <?php endforeach; ?>
            </div>
        </div>
    </div> 
<?php
    return ob_get_clean();
}
