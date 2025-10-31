<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution',
  'callback' => 'shortcode_block_solution'
];

function shortcode_block_solution($atts, $content)
{
  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'title');

  $items = Arr::get($atts, 'items',  []);
  $config = Arr::get($atts, 'config', []);
  $maxItems = Arr::get($config, 'maxItems', 3); // Default max items is 3
  $blockId = Arr::get($config, 'blockId', ''); // Get block ID from config
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  
  // Slice items array to respect maxItems setting
  $items = array_slice($items, 0, $maxItems);

  ob_start(); ?>
  <div class="block block-solution" 
    <?= $blockId ? 'id="' . esc_attr($blockId) . '"' : ''; ?>
    style="<?= esc_attr($styleBlock); ?>"
  >
    <div class="container">
      <div class="block-title" data-aos="fade-right" data-aos-duration="400"><?= $title; ?></div>
      <?php if ($items): ?>
      <div class="solution-list row">
        <?php foreach ($items as $key => $item): ?>
          <?php
            $image = Arr::get($item, 'url');
            if (!$image) continue;
            $alt = strip_tags(Arr::get($item, 'title'));
            $solutionTitle = Arr::get($item, 'title');
            $solutionDesc = Arr::get($item, 'description');
          ?>
          <div class="col col-12 col-md-6 col-lg-4">
            <div class="solution-item" data-aos="fade-left" data-aos-duration="<?= 400 + (((int)$key + 1) * 200); ?>">
              <div class="item-wrapper">
                <div class="image">
                  <img src="<?= esc_attr($image); ?>" alt="<?= esc_attr($alt); ?>">
                </div>
                <div class="solution-content">
                  <div class="title"><?= $solutionTitle; ?></div>
                  <div class="description"><?= $solutionDesc; ?></div>
                  <?php
                    $linkUrl = Arr::get($item, 'link.url');
                    $linkNewTab = Arr::get($item, 'link.newTab');
                    
                    if (!empty($linkUrl)) : ?>
                      <div class="btn-readmore">
                        <a href="<?php echo esc_url($linkUrl); ?>"
                          <?php echo !empty($linkNewTab) ? 'target="_blank" rel="noopener noreferrer"' : ''; ?>>
                          <span class="txt me-2"><?php echo esc_html__('Read more', 'vietis'); ?></span>
                          <i class="fa-solid fa-arrow-up"></i>
                        </a>
                      </div>
                  <?php endif; ?>
                </div>
              </div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
      <?php endif; ?>
    </div>
  </div><!-- .block-solution -->
<?php
  return ob_get_clean();
}
