<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-approach',
  'callback'   => 'shortcode_block_solution_approach'
];

function shortcode_block_solution_approach($atts, $content) {
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $title = Arr::get($data, 'title');
  $subtitle = Arr::get($data, 'subtitle');

  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  ob_start();
?>
  <div class="block block-solution-approach" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="wrap">
        <div class="solution-approach__header">
          <?php if ($title) : ?>
            <h2 class="solution-approach__title"><?= $title ?></h2>
          <?php endif; ?>
          <?php if ($subtitle) : ?>
            <p class="solution-approach__subtitle"><?= $subtitle ?></p>
          <?php endif; ?>
        </div>
        <?php if (!empty($items)) : 
          $total_items = count($items);
          $items_per_column = ceil($total_items / 2);
          $first_half = array_slice($items, 0, $items_per_column);
          $second_half = array_slice($items, $items_per_column);
        ?>
          <div class="row">
            <div class="col-12 col-md-6 col-lg-3 order-last order-lg-1">
              <div class="solution-approach__wrapper <?php echo 'solution-approach__wrapper--' . $items_per_column ?>">
                <?php foreach ($first_half as $index => $item) : ?>
                  <div class="solution-approach-item" data-aos="flip-left" data-aos-duration="500" data-aos-delay="<?php echo esc_attr($index * 200); ?>">
                    <div class="solution-approach-item__title"><?= Arr::get($item, 'title'); ?></div>
                    <p class="solution-approach-item__desc"><?= Arr::get($item, 'description'); ?></p>
                  </div>
                <?php endforeach; ?>
              </div>
            </div>
            
            <div class="col-12 col-lg-6 order-first order-lg-2">
              <?php if (!empty($data['background_image'])) : ?>
                <div class="solution-approach__image" data-aos="fade-up" data-aos-duration="500">
                  <img src="<?= Arr::get($data, 'background_image.url'); ?>" 
                       alt="<?= Arr::get($data, 'background_image.alt'); ?>">
                </div>
              <?php endif; ?>
            </div>

            <div class="col-12 col-md-6 col-lg-3 order-last order-lg-3">
              <div class="solution-approach__wrapper solution-approach__wrapper--second <?php echo 'solution-approach__wrapper--' . $items_per_column ?>">
                <?php foreach ($second_half as $index => $item) : ?>
                  <div class="solution-approach-item" data-aos="flip-left" data-aos-duration="500" data-aos-delay="<?php echo esc_attr($index * 200); ?>">
                    <div class="solution-approach-item__title"><?= Arr::get($item, 'title'); ?></div>
                    <p class="solution-approach-item__desc"><?= Arr::get($item, 'description'); ?></p>
                  </div>
                <?php endforeach; ?>
              </div>
            </div>
          </div>
        <?php endif; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}