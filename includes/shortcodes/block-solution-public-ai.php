<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-public-ai',
  'callback' => 'shortcode_block_solution_public_ai'
];

function shortcode_block_solution_public_ai($atts, $content) {
  $data = Arr::get($atts, 'data', []);

  $title = Arr::get($data, 'title', '');
  $subtitle = Arr::get($data, 'subtitle', '');
  $description = Arr::get($data, 'description', '');
  $sub_description = Arr::get($data, 'sub_description', '');

  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  $items = Arr::get($atts, 'items', []);

  ob_start();
?>
  <div class="block block-solution-public-ai" style="<?= esc_attr($styleBlock); ?>">
    <div class="solution-public-ai__overlay"></div>
    <?= $videoBackground ?>
    
    <div class="container">
      <div class="solution-public-ai__header">
        <div class="solution-public-ai__title" data-aos="fade-up" data-aos-duration="400"><?= $title; ?></div>
        <div class="solution-public-ai__subtitle" data-aos="fade-up" data-aos-delay="100" data-aos-duration="400"><?= $subtitle; ?></div>
      </div>
      <div class="solution-public-ai__content">
        <div
          class="solution-public-ai__description"
          data-aos="fade-left"
          data-aos-duration="400"
          data-aos-delay="200"
        >
          <?= $description; ?>
        </div>
        <div
          class="solution-public-ai__sub-description" 
          data-aos="fade-left" data-aos-duration="400" data-aos-delay="300"
        ><?= $sub_description; ?></div>
        <div class="solution-public-ai-risks row">
          <?php foreach ($items as $index => $item) : 
            $thumbnail = Arr::get($item, 'thumbnail', '');
            $title = Arr::get($item, 'title', '');
            $description = Arr::get($item, 'description', '');
          ?>
            <div class="col col-12 col-md-6 col-lg-4">
              <div class="item" data-aos="fade-left" data-aos-duration="<?= 400 + $index * 100; ?>">
                <div class="icon">
                  <img src="<?php echo esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/private-llm/ico-risk.svg'); ?>" alt="icon risk"/>
                </div>
                <div class="thumbnail">
                  <img src="<?= $thumbnail; ?>" alt="Public AI Risks">
                </div>
                <div class="title"><?= $title; ?></div>
                <div class="description"><?= $description; ?></div>
              </div>
            </div>
          <?php endforeach; ?>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}