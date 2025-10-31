<?php
global $registerBlock;
$registerBlock[] = [
  'block_type' => 'create-block/workflow',
  'callback' => 'shortcode_block_workflow'
];

function shortcode_block_workflow($atts, $content)
{
  $config = Arr::get($atts, 'config',  []);
  $styleBlock = Arr::get(BlockHelper::process_config_block($config), 'block',  '');
  $videoBackground = BlockHelper::process_config_video_background($config);
  $data = Arr::get($atts, 'data',  []);
  $title = Arr::get($data, 'ttl');
  $txt = Arr::get($data, 'txt');
  $items = Arr::get($atts, 'items',  []);
  ob_start(); ?>

  <div class="block block-work-flow" style="<?= esc_attr($styleBlock); ?>">
    <?= $videoBackground; ?>
    <div class="container">
      <?php if($title) : ?>
        <div data-aos='fade-left'><h3 class='title text-center fs-1' data-aos='fade-right' data-aos-duration='400'><?= $title ?></h3></div>
      <?php endif; ?>
      <?php if($txt) : ?>
          <div data-aos='fade-left'><h3 class='txt text-center fs-4' data-aos='fade-right' data-aos-duration='400'><?= $txt ?></h3></div>
      <?php endif; ?>
      <div class="work-flow-box">
        <div class="border-between">
          <?php if ($items): ?>
            <?php foreach ($items as $key => $item): ?>
              <?php
              $ttl = Arr::get($item, 'ttl');
              $color = Arr::get($item, 'color');
              $txt = Arr::get($item, 'txt');
              $notes = Arr::get($item, 'note', []);
              ?>
              <div class="item" data-aos="flip-up" data-aos-duration="<?= 400 + (((int)$key + 1) * 100); ?>">
                <div class="step">
                  <span>Step</span>
                  <span class="number"><?= ($key + 1 < 10) ? '0' . ($key + 1) : ($key + 1) ?></span>
                </div>
                <div class="work-flow-item" <?php if($color) : ?> style="background: <?= $color ?>" <?php endif; ?> >
                  <div class="slug">
                  <?php if(!empty($ttl)) : ?>
                      <h4 class='ttl'><?= $ttl ?></h4>
                    <?php endif; ?>
                    <?php if(!empty($txt)) : ?>
                      <p class='txt'><?= $txt ?></p>
                    <?php endif; ?>
                      <?php if (!empty($notes)): ?>
                        <ul class="slug-list">
                          <?php foreach ($notes as $note): ?>
                            <li><?= $note ?></li>
                          <?php endforeach; ?>
                        </ul>
                      <?php endif; ?>
                  </div>
                </div>
              </div>
            <?php endforeach; ?>
          <?php endif; ?>
        </div>
      </div>
    </div>
  </div><!-- .block-banner -->
<?php
  return ob_get_clean();
}
