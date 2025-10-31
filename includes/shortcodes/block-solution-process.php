<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-process',
  'callback' => 'shortcode_block_solution_process'
];

function shortcode_block_solution_process($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $title = Arr::get($data, 'title');

  $config = Arr::get($atts, 'config',  []);
  $videoBackground = BlockHelper::process_config_video_background($config);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  ob_start(); ?>
  <div class="block block-solution-process" style="<?= esc_attr($styleBlock); ?>">
    <div class="solution-process__video">
      <?php echo $videoBackground; ?>
    </div>
    <div class="container">
      <?php if (!empty($title)): ?>
        <h2 class="block-title" data-aos="fade-up" data-aos-duration="400">
          <?= $title ?>
        </h2>
      <?php endif; ?>

      <?php if (!empty($items)): ?>
        <div class="solution-process__content">
          <div class="process-grid row justify-content-center">
            <?php foreach ($items as $index => $item): ?>
              <div class="process-item" data-aos="fade-up" data-aos-delay="<?php echo esc_attr($index * 100); ?>">
                <div class="process-card">
                  <div class="step"><?= Arr::get($item, 'step'); ?></div>
                  <h3 class="title"><?= Arr::get($item, 'title'); ?></h3>
                  <div class="description"><?= Arr::get($item, 'description'); ?></div>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
        </div>
      <?php endif; ?>
    </div>
  </div>
<?php
  return ob_get_clean();
} 