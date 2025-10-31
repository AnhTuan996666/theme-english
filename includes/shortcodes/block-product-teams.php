<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/product-teams',
  'callback'   => 'shortcode_block_product_teams'
];

function shortcode_block_product_teams($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $items = Arr::get($atts, 'items', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');

  $title = Arr::get($data, 'title');

  ob_start();
?>
  <div class="block block-product-teams" style="<?php echo esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="wrap">
        <div class="teams__header">
          <?php if ($title) : ?>
            <div class="teams__title" 1>
              <?= $title ?>
            </div>
          <?php endif; ?>
        </div>

        <?php if (!empty($items)) : ?>
          <div class="teams__table" data-aos="fade-up" data-aos-duration="400">
            <table>
              <thead>
                <tr>
                  <th 1>
                    <?= Arr::get($config, 'teams_category') ?>
                  </th>
                  <th 1>
                    <?= Arr::get($config, 'col_1_title') ?>
                  </th>
                  <th 1>
                    <?= Arr::get($config, 'col_2_title') ?>
                  </th>
                  <th 1>
                    <?= Arr::get($config, 'col_3_title') ?>
                  </th>
                </tr>
              </thead>
              <tbody>
                <?php foreach ($items as $index => $item) : ?>
                  <tr>
                    <th 1 data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <?= Arr::get($item, 'category') ?>
                      </div>
                    </th>
                    <td 1 data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <div>
                          <?= Arr::get($item, 'col_1'); ?>
                        </div>
                      </div>
                    </td>
                    <td 1 data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <img
                          src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/block/comparison/ico-comparison-002.svg'); ?>"
                          alt="teams" />
                        <div>
                          <?= Arr::get($item, 'col_2'); ?>
                        </div>
                      </div>
                    </td>
                    <td 1 data-aos-delay="<?= $index * 50 ?>">
                      <div class="table-item">
                        <div>
                          <?= Arr::get($item, 'col_3'); ?>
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
