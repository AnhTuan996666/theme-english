<?php
  $breadcrumb = Arr::get($args, 'breadcrumb', '');
  $privacy_page_id = theme_options::get_theme_option('pages', 'url_privacy_notice');
  $label = [
    'first_name' => __('First Name', 'vietis'),
    'last_name' => __('Last Name', 'vietis'),
    'email' => __('Email', 'vietis'),
    'phone' => __('Phone', 'vietis'),
    'message' => __('Message', 'vietis'),
    'agree' => str_replace(["{link}"], [get_the_permalink($privacy_page_id)], __('I have read and accept the terms outlined in the <a href="{link}" target="_blank" style="text-decoration: underline;"><strong>Privacy Policy</strong></a>', 'vietis')),
    'button' => __('SEND MESSAGE', 'vietis'),
  ];

  $placeholder = [
    'first_name' => __('Enter your first name', 'vietis'),
    'last_name' => __('Enter your last name', 'vietis'),
    'email' => __('Enter your email address', 'vietis'),
    'phone' => __('Enter your phone number', 'vietis'),
    'message' => __('Type your message here...', 'vietis')
  ];

  $holding_company = theme_options::get_theme_option('contact', 'company');
  $fintech_company = theme_options::get_theme_option('contactFinTech', 'company');
  $holding_phone = theme_options::get_theme_option('contact', 'hotline');
  $holding_email = theme_options::get_theme_option('contact', 'email');
  $holding_address = theme_options::get_theme_option('contact', 'address');
  $holding_map = theme_options::get_theme_option('contact', 'receive_map');

  $info = [];
  $info[] = [
    'title' => $holding_company . ' & ' . $fintech_company,
    'phone' => $holding_phone,
    'email' => $holding_email,
    'address' => [
      [ 'name' => $holding_address, 'map' => $holding_map ]
    ]
  ];

  $ai_company = theme_options::get_theme_option('contactAI', 'company');
  $ai_phone = theme_options::get_theme_option('contactAI', 'hotline');
  $ai_email = theme_options::get_theme_option('contactAI', 'email');
  $ai_address = theme_options::get_theme_option('contactAI', 'address');
  $ai_address_2 = theme_options::get_theme_option('contactAI', 'address2');
  $ai_map = theme_options::get_theme_option('contactAI', 'receive_map');
  $ai_map_2 = theme_options::get_theme_option('contactAI', 'receive_map_2');

  $info[] = [
    'title' => $ai_company,
    'phone' => $ai_phone,
    'email' => $ai_email,
    'address' => [
      [ 'name' => '<strong>Ha Noi Head Office:</strong> ' . $ai_address, 'map' => $ai_map ],
      [ 'name' => '<strong>Da Nang Office:</strong> ' . $ai_address_2, 'map' => $ai_map_2 ],
    ]
  ];

  $solution_company = theme_options::get_theme_option('contactSolution', 'company');
  $solution_phone = theme_options::get_theme_option('contactSolution', 'hotline');
  $solution_email = theme_options::get_theme_option('contactSolution', 'email');
  $solution_address = theme_options::get_theme_option('contactSolution', 'address');
  $solution_map = theme_options::get_theme_option('contactSolution', 'receive_map');

  $info[] = [
    'title' => $solution_company,
    'phone' => $solution_phone,
    'email' => $solution_email,
    'address' => [
      [ 'name' => $solution_address, 'map' => $solution_map ],
    ]
  ];
?>
<div class="block block-contact block-contact-map js-block-contact-map">
  <div class="container">
    <div class="arrow arrow-001"><hr></div>
    <div class="arrow arrow-002"><hr></div>
    
    <?php if ($breadcrumb): ?>
      <div class="breadcrumb"><?= $breadcrumb; ?></div>
    <?php endif; ?>

    <div class="wrap">
      <div class="background"></div>
      <div class="wrapper-item">
        <div class="item left">
          <?php if (isset($info) && !empty($info)): ?>
            <div class="wrapper-info">
            <?php foreach ($info as $key => $value): ?>
              <?php
                $phone = Arr::get($value, 'phone');
                $email = Arr::get($value, 'email');
                $title = Arr::get($value, 'title');
                $address = Arr::get($value, 'address');
              ?>
              <div class="item-info">
                <div class="ttl fs-5" data-aos="fade-right" data-aos-duration="400"><strong><?= $title; ?></strong></div>
                <ul>
                  <li class="andress" data-aos="fade-right" data-aos-duration="500">
                    <span class="icon material-symbols-outlined">location_on</span>
                    <?php foreach ($address as $v): ?>
                      <?php
                        $name = Arr::get($v, 'name');
                        $map = Arr::get($v, 'map');
                        if (!$name) continue;
                      ?>
                      <div><a href="<?= $map ? esc_attr($map) : 'javascript:void(0)'; ?>" class="js-map <?= $holding_map == $map ? 'active' : ''; ?>"><?= $name; ?></a></div>
                    <?php endforeach; ?>
                  </li>
                  
                  <?php if ($phone): ?>
                  <li class="phone" data-aos="fade-right" data-aos-duration="600">
                    <span class="icon material-symbols-outlined">smartphone</span>
                    <a href="tel:<?= esc_attr($phone); ?>"><?= $phone; ?></a>
                  </li>
                  <?php endif; ?>
                  
                  <?php if ($email): ?>
                  <li class="email" data-aos="fade-right" data-aos-duration="700">
                    <span class="icon material-symbols-outlined">alternate_email</span>
                    <a href="mailto:<?= esc_attr($email); ?>"><?= $email; ?></a>
                  </li>
                  <?php endif; ?>
                </ul>
              </div>
            <?php endforeach; ?>
            </div>
          <?php endif; ?>
        </div>
        
        <div class="item right">
          <?php get_template_part('templates/elements/form', 'contact', ['label' => $label, 'placeholder' => $placeholder]); ?>
        </div>
      </div>
      <div class="gooogle-map">
        <iframe class="js-iframe-map" src="<?= $holding_map; ?>" allowfullscreen="" loading="lazy" referrerpolicy="no-referrer-when-downgrade"></iframe>
      </div>
    </div>
  </div>
</div>
