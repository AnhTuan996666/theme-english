<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-problem-solver',
  'callback' => 'shortcode_block_solution_problem_solver'
];

function shortcode_block_solution_problem_solver($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $title = Arr::get($data, 'title');
  $description = Arr::get($data, 'description');

  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);

  ob_start(); ?>
  <div class="block block-solution-problem-solver" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
  
      <div class="solution-problem-solver__header text-center">
        <div class="solution-problem-solver__title" data-aos="fade-up" data-aos-duration="400">
          <?= $title; ?>  
        </div>
        <div class="solution-problem-solver__description" data-aos="fade-up" data-aos-duration="600">
          <?= $description; ?>
        </div>
      </div>

      <div class="solution-problem-solver__content">
        <?php foreach ($items as $index => $item): ?>
          <div class="problem-solution-row">
            <div class="problem-side" data-aos="fade-left" data-aos-duration="400" data-aos-delay="<?php echo $index * 100; ?>">
              <div class="icon">
                <img src="<?php echo esc_url(RESOURCE_HOST . '/assets/img/web/block/solution/ico-problem.svg'); ?>" alt="icon problem"/>
              </div>
              <div class="content">
                <div class="title"><?= Arr::get($item, 'problem'); ?></div>
                <div class="description"><?= Arr::get($item, 'problemDesc'); ?></div>
              </div>
            </div>

            <div class="solution-side" data-aos="fade-left" data-aos-duration="600" data-aos-delay="<?php echo $index * 100 + 200; ?>">
              <div class="icon">
                <img src="<?php echo esc_url(RESOURCE_HOST . '/assets/img/web/block/solution/ico-solution.svg'); ?>" alt="icon solution"/>
              </div>
              <div class="content">
                <div class="title"><?= Arr::get($item, 'solution'); ?></div>
                <div class="description"><?= Arr::get($item, 'solutionDesc'); ?></div>
              </div>
            </div>
          </div>
        <?php endforeach; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
} 