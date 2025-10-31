<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/solution-different',
  'callback'   => 'shortcode_block_solution_different'
];

function shortcode_block_solution_different($atts, $content) {
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  
  $title = Arr::get($data, 'title');
  $subtitle = Arr::get($data, 'subtitle');
  $tableNote = Arr::get($data, 'table_note');

  $columnWidth = 90 / count($items);

  ob_start();
?>
  <div class="block block-solution-different" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="wrap">
        <div class="solution-different__header">
          <?php if ($title) : ?>
            <h2 class="solution-different__title" data-aos="fade-left" data-aos-duration="400">
              <?= $title ?>
            </h2>
          <?php endif; ?>
          <?php if ($subtitle) : ?>
            <p class="solution-different__subtitle" data-aos="fade-left" data-aos-duration="400" data-aos-delay="100">
              <?= $subtitle ?>
            </p>
          <?php endif; ?>

          <?php if ($tableNote) : ?>
            <p class="solution-different__note" data-aos="fade-right" data-aos-duration="400" data-aos-delay="200">
              <?= $tableNote ?>
            </p>
          <?php endif; ?>
        </div>

        <?php if (!empty($items)) : ?>
          <div class="solution-different__table" data-aos="fade-up" data-aos-duration="400">
            <!-- desktop table -->
            <table class="d-none d-lg-table">
              <tbody>
                <tr>
                  <td class="p-2"></td>
                  <th>
                    <div class="solution-different__table-label" data-aos="fade-up" data-aos-duration="400">
                      <?php echo esc_html(Arr::get($config, 'row_1_title')); ?>
                    </div>
                  </th>
                  <?php foreach ($items as $index => $item) : ?>
                    <td
                      style={ "width: <?php echo $columnWidth ?>%" }
                      data-aos="fade-up"
                      data-aos-duration="400"
                      data-aos-delay="<?php echo $index * 100; ?>"
                    >
                      <div
                        class="solution-different__table-item"
                      >
                        <img
                          class="solution-different__table-item-icon"
                          src="<?php echo esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/ico-different-001.svg'); ?>" 
                          alt="solution-different"
                        />
                        <div class="solution-different__table-item-title">
                          <?= Arr::get($item, 'category'); ?>
                        </div>
                        <div class="solution-different__table-item-content">
                          <?= Arr::get($item, 'row_1'); ?>
                        </div>
                      </div>
                    </td>
                  <?php endforeach; ?>
                </tr>
                <tr>
                  <td class="p-2" data-aos="fade-up" data-aos-duration="400"></td>
                  <th>
                    <div class="solution-different__table-label" data-aos="fade-up" data-aos-duration="400">
                      <?php echo esc_html(Arr::get($config, 'row_2_title')); ?>
                    </div>
                  </th>
                  <?php foreach ($items as $index => $item) : ?>
                    <td
                      style={ "width: <?= $columnWidth ?>%" }
                      data-aos="fade-up"
                      data-aos-duration="400"
                      data-aos-delay="<?= $index * 100; ?>"
                    >
                      <div
                        class="solution-different__table-item"
                      >
                        <img
                          class="solution-different__table-item-icon"
                          src="<?php echo esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/ico-different-002.svg'); ?>" 
                          alt="solution-different"
                        />
                        <div class="solution-different__table-item-title">
                          <?= Arr::get($item, 'category'); ?>
                        </div>
                        <div class="solution-different__table-item-content">
                          <?= Arr::get($item, 'row_2'); ?>
                        </div>
                      </div>
                    </td>
                  <?php endforeach; ?>
                </tr>
              </tbody>
            </table>

            <!-- mobile table -->
            <table class="d-table d-lg-none">
              <thead>
                <tr>
                  <th class="p-2"></th>
                  <th class="p-2"></th>
                </tr>
                <tr>
                  <th>
                    <div class="solution-different__table-label">
                      <?php echo esc_html(Arr::get($config, 'row_1_title')); ?>
                    </div>
                  </th>
                  <th>
                    <div class="solution-different__table-label">
                      <?php echo esc_html(Arr::get($config, 'row_2_title')); ?>
                    </div>
                  </th>
                </tr>
              </thead>
              <tbody>
                <?php foreach ($items as $index => $item) : ?>
                <tr>
                  <td>
                    <div
                      class="solution-different__table-item"
                    >
                      <img
                        class="solution-different__table-item-icon"
                        src="<?php echo esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/ico-different-001.svg'); ?>" 
                        alt="solution-different"
                      />
                      <div class="solution-different__table-item-title">
                        <?= Arr::get($item, 'category'); ?>
                      </div>
                      <div class="solution-different__table-item-content">
                        <?= Arr::get($item, 'row_1'); ?>
                      </div>
                    </div>
                  </td>
                  <td>
                    <div
                      class="solution-different__table-item"
                    >
                      <img
                        class="solution-different__table-item-icon"
                        src="<?php echo esc_url(get_template_directory_uri() . '/assets/img/web/block/solution/ico-different-002.svg'); ?>" 
                        alt="solution-different"
                      />
                      <div class="solution-different__table-item-title">
                        <?= Arr::get($item, 'category'); ?>
                      </div>
                      <div class="solution-different__table-item-content">
                        <?= Arr::get($item, 'row_2'); ?>
                      </div>
                    </div>
                  </td>
                </tr>
                <?php endforeach; ?>
              </tbody>
            </table>
          </div>

        <?php endif; ?>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
} 