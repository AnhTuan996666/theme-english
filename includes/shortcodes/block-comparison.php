<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/comparison',
  'callback'   => 'shortcode_block_comparison'
];

function shortcode_block_comparison($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  $title = Arr::get($data, 'title');
  $txt = Arr::get($data, 'txt');

  ob_start();
?>
  <div class="block block-comparison" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="wrap">
        <div class="comparison__header">
          <?php if ($title) : ?>
            <div class="comparison__title" data-aos="fade-left" data-aos-duration="400">
              <?= $title ?>
            </div>
          <?php endif; ?>
          <?php if ($txt) : ?>
            <div class="comparison__txt" data-aos="fade-left" data-aos-duration="400">
              <?= $txt ?>
            </div>
          <?php endif; ?>
        </div>

        <?php if (!empty($items)) : ?>
          <div class="comparison__table d-none d-lg-block <?= Arr::get($config, 'dual_highlight') ? 'comparison__table--dual-highlight' : ''; ?>" data-aos="fade-up" data-aos-duration="400">
            <table>
              <thead>
                <tr>
                  <th data-aos="fade-left" data-aos-duration="400">
                    <?= Arr::get($config, 'comparison_category') ?>
                  </th>
                  <th data-aos="fade-left" data-aos-duration="400">
                    <?= Arr::get($config, 'col_1_title') ?>
                  </th>
                  <th data-aos="fade-left" data-aos-duration="400">
                    <?= Arr::get($config, 'col_2_title') ?>
                  </th>
                </tr>
              </thead>
              <tbody>
                <?php foreach ($items as $index => $item) : ?>
                  <tr>
                    <th data-aos="fade-left" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <?= Arr::get($item, 'category') ?>
                      </div>
                    </th>
                    <td data-aos="fade-left" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <img
                          src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/comparison/ico-comparison-001.svg'); ?>"
                          alt="comparison" />
                        <div>
                          <?= Arr::get($item, 'col_1'); ?>
                        </div>
                      </div>
                    </td>
                    <td class="highlight" data-aos="fade-left" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <img
                          src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/comparison/ico-comparison-002.svg'); ?>"
                          alt="comparison" />
                        <div>
                          <?= Arr::get($item, 'col_2'); ?>
                        </div>
                      </div>
                    </td>
                  </tr>
                <?php endforeach; ?>
                <tr class="last-row">
                  <td></td>
                  <td></td>
                  <td></td>
                </tr>
              </tbody>
            </table>
          </div>

          <div class="comparison__table d-lg-none">
            <ul class="nav nav-tabs row" role="tablist">
              <li class="nav-item col-6" role="presentation" data-aos="fade-right" data-aos-duration="400">
                <button class="nav-link active" id="col1-tab" data-bs-toggle="tab" data-bs-target="#col1" type="button" role="tab">
                  <?= Arr::get($config, 'col_1_title') ?>
                </button>
              </li>
              <li class="nav-item col-6" role="presentation" data-aos="fade-left" data-aos-duration="400">
                <button class="nav-link nav-link--highlight" id="col2-tab" data-bs-toggle="tab" data-bs-target="#col2" type="button" role="tab">
                  <?= Arr::get($config, 'col_2_title') ?>
                </button>
              </li>
            </ul>

            <!-- Tab panes -->
            <div class="tab-content">
              <div class="tab-pane active" id="col1" role="tabpanel">
                <div class="comparison__table">
                  <table>
                    <tbody>
                      <?php foreach ($items as $index => $item) : ?>
                        <tr>
                          <td class="category" data-aos="fade-up" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                            <?= Arr::get($item, 'category') ?>
                          </td>
                          <td class="content" data-aos="fade-up" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                            <div class="table-item">
                              <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/comparison/ico-comparison-001.svg'); ?>" alt="comparison" />
                              <div><?= Arr::get($item, 'col_1') ?></div>
                            </div>
                          </td>
                        </tr>
                      <?php endforeach; ?>
                    </tbody>
                  </table>
                </div>
              </div>
              <div class="tab-pane" id="col2" role="tabpanel">
                <div class="comparison__table">
                  <table>
                    <tbody>
                      <?php foreach ($items as $index => $item) : ?>
                        <tr>
                          <td class="category" data-aos="fade-up" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                            <?= Arr::get($item, 'category') ?>
                          </td>
                          <td class="content" data-aos="fade-up" data-aos-duration="400" data-aos-delay="<?= $index * 50 ?>">
                            <div class="table-item">
                              <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/comparison/ico-comparison-002.svg'); ?>" alt="comparison" />
                              <div><?= Arr::get($item, 'col_2') ?></div>
                            </div>
                          </td>
                        </tr>
                      <?php endforeach; ?>
                    </tbody>
                  </table>
                </div>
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
