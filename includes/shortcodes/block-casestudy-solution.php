<?php
  global $registerBlock;
  $registerBlock[] = [
    'block_type' => 'create-block/casestudy-solution',
    'callback' => 'shortcode_block_casestudy_solution'
  ];

  function shortcode_block_casestudy_solution($atts, $content)
  {
    $config = Arr::get($atts, 'config',  []);
    $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
    $videoBackground = BlockHelper::process_config_video_background($config);

    $data = Arr::get($atts, 'data',  []);
    $title = Arr::get($data, 'title');
    $desc = Arr::get($data, 'desc');
    $note = Arr::get($data, 'note');
    $items = Arr::get($atts, 'items');
    ob_start();
?>
    <div class="block block-casestudy-solution"  style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap" data-aos="fade-up">
        <div class="text">
          <div class="title">
            <div class="ttl fs-0">
              <span><?= $title; ?></span>
            </div>
          </div>
        </div>
        <?php if ($desc): ?>
        <h4 class="desc fs-4"><?= $desc; ?></h4>
        <?php endif; ?>
      </div>
      <div class="wrapper-item">
        <ul class="list">
          <?php foreach($items as $key => $value): ?>
            <?php 
              $num = $key + 1;
              $txt = Arr::get($value, 'txt');
              $color = Arr::get($value, 'color');
              if (!$txt) continue;
            ?>
            <li class="item" style="background-color: <?= $color; ?>;" data-aos="fade-right" data-aos-duration="<?= $num * 500 ?>">
              <span class="number"><?= $num < 10 ? '0' . $num : $num; ?></span>
              <div><?= $txt; ?></div>
            </li>
          <?php endforeach; ?>
        </ul>

        <?php if ($note): ?>
        <div class="note" data-aos="fade-up"><?= $note; ?></div>
        <?php endif; ?>

      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
  }
?>
