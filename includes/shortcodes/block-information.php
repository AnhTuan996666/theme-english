<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/information',
    'callback' => 'shortcode_block_information'
  ];

  function shortcode_block_information($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title_001 = Arr::get($data, 'title_001');
    $title_002 = Arr::get($data, 'title_002');
    ob_start();
?>
    <div class="block block-information"  style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <div class="text">
          <div class="title">
            <div class="ttl_001 fs-0"><?= $title_001; ?></div>
            <div class="ttl_002 fs-0"><?= $title_002; ?></div>
          </div>
        </div>
      </div>
      <div class="wrapper-item">
        <?= $content; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
  }
?>
