<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-focus-area',
  'callback' => 'shortcode_block_solution_focus_area'
];

function shortcode_block_solution_focus_area($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $title = Arr::get($data, 'title');
  
  $config = Arr::get($atts, 'config', []);  
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  ob_start(); ?>
  <div class="block block-solution-focus-area" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <div class="wrap">
        <?php if (!empty($title)): ?>
          <h2 class="block-title text-center"><?php echo wp_kses_post($title); ?></h2>
        <?php endif; ?>

        <?php if (!empty($items)): ?>
          <div class="solution-focus-area__list row">
            <?php foreach ($items as $index => $item): 
              $itemTitle = Arr::get($item, 'title');
              $itemDesc = Arr::get($item, 'description');
              $itemIcon = Arr::get($item, 'icon');
            ?>
              <div class="col col-12 col-md-6 col-lg-4">
                <div class="solution-focus-area__item" data-aos="fade-up" data-aos-delay="<?php echo esc_attr($index * 100); ?>">
                  <?php if (!empty($itemIcon)): ?>
                    <div class="solution-focus-area__icon">
                      <img src="<?php echo esc_url($itemIcon); ?>" alt="<?php echo esc_attr($itemTitle); ?>">
                    </div>
                  <?php endif; ?>
                  
                  <div class="solution-focus-area__content">
                    <?php if (!empty($itemTitle)): ?>
                      <div class="title"><?= $itemTitle ?></div>
                    <?php endif; ?>
                    
                    <?php if (!empty($itemDesc)): ?>
                      <div class="description"><?= $itemDesc ?></div>
                    <?php endif; ?>
                  </div>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
} 