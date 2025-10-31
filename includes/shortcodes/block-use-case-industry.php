<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/use-case-industry',
  'callback' => 'shortcode_block_use_case_industry'
];

function shortcode_block_use_case_industry($atts, $content)
{
  $data = Arr::get($atts, 'data', []);
  $title = Arr::get($data, 'title', '');
  $tableHeaders = Arr::get($data, 'tableHeaders', ['Use Case', 'Key Benefits', 'Application']);
  $industries = Arr::get($atts, 'industries', []);
  $config = Arr::get($atts, 'config', []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block', '');

  ob_start(); ?>
  <div class="block block-case-use-industry" style="<?= esc_attr($styleBlock); ?>">
    <div class="container">
      <div class="industry-label" data-aos="fade-up" data-aos-duration="400">Industry</div>
      <h2 class="block-title" data-aos="fade-up" data-aos-duration="400">
        <?php echo wp_kses_post($title); ?>
      </h2>

      <div class="case-use-tabs row">
        <div class="col-12 col-lg-4">
          <ul class="nav nav-tabs" role="tablist">
            <?php foreach ($industries as $index => $industry) : ?>
              <li class="nav-item" role="presentation" data-aos="fade-right" data-aos-duration="400" data-aos-delay="<?= $index * 100; ?>">
                <button
                  class="nav-link <?= ($index === 0) ? 'active' : ''; ?>"
                  data-bs-toggle="tab"
                  data-bs-target="#use-case-tab-<?= $index; ?>"
                  type="button"
                  role="tab">
                  <?php if (!empty(Arr::get($industry, 'icon'))) : ?>
                    <img src="<?= esc_url(Arr::get($industry, 'icon')); ?>" alt="industry-icon">
                  <?php endif; ?>
                  <span class="nav-link-text"><?= Arr::get($industry, 'name', ''); ?></span>
                </button>
              </li>
            <?php endforeach; ?>
          </ul>
        </div>
        <div class="col-12 col-lg-8">
          <div class="tab-content" data-aos="fade-left" data-aos-duration="400">
            <?php foreach ($industries as $index => $industry) : ?>
              <div
                class="tab-pane fade <?= ($index === 0) ? 'show active' : ''; ?>"
                id="use-case-tab-<?= $index; ?>"
                role="tabpanel">
                <h3 class="table-title"><?= Arr::get($industry, 'name', ''); ?></h3>
                <div class="table-responsive">
                  <table class="table">
                    <thead>
                      <tr>
                        <?php foreach ($tableHeaders as $header) : ?>
                          <th><?= $header ?></th>
                        <?php endforeach; ?>
                      </tr>
                    </thead>
                    <tbody>
                      <?php 
                      $cases = Arr::get($industry, 'cases', []);
                      if (!empty($cases)) : 
                      ?>
                        <?php foreach ($cases as $case) : ?>
                          <tr>
                            <td><?= Arr::get($case, 'useCase', ''); ?></td>
                            <td>
                              <div class="benefit-content">
                                <span class="check-icon">
                                  <img src="<?= esc_url(RESOURCE_HOST . '/assets/img/web/svg/ico-check.svg'); ?>" alt="icon check">
                                </span>
                                <?= Arr::get($case, 'benefits', ''); ?>
                              </div>
                            </td>
                            <td><?= Arr::get($case, 'application', ''); ?></td>
                          </tr>
                        <?php endforeach; ?>
                      <?php endif; ?>
                    </tbody>
                  </table>
                </div>
              </div>
            <?php endforeach; ?>
          </div>
        </div>
      </div>
    </div>
  </div>
<?php
  return ob_get_clean();
}
