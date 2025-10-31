<?php
  $privacy_page_id = theme_options::get_theme_option('pages', 'url_privacy_notice');
  $label = [
    'name' => __('Name', 'vietis'),
    'first_name' => __('First Name', 'vietis'),
    'last_name' => __('Last Name', 'vietis'),
    'email' => __('Work Email', 'vietis'),
    'phone' => __('Phone Number', 'vietis'),
    'company' => __('Company Name', 'vietis'),
    'job' => __('Job Title', 'vietis'),
    'industry' => __('Industry', 'vietis'),
    'product' => __('Product', 'vietis'),
    'agree' => str_replace(["{link}"], [get_the_permalink($privacy_page_id)], __('I have read and accept the terms outlined in the <a href="{link}" target="_blank" style="text-decoration: underline;"><strong>Privacy Policy</strong></a>', 'vietis')),
    'button' => __('SEND REQUEST', 'vietis'),
  ];

  $placeholder = [
    'first_name' => __('Enter your first name', 'vietis'),
    'last_name' => __('Enter your last name', 'vietis'),
    'email' => __('Enter your work email', 'vietis'),
    'phone' => __('Enter your phone number', 'vietis'),
    'company' => __('Enter your company name', 'vietis'),
    'job' => __('Enter your job title', 'vietis'),
    'industry' => __('Select your industry', 'vietis'),
    'product' => __('Select a product', 'vietis'),
  ];

  $industries = [
    [
      'label' => __('Information Technology', 'vietis'),
      'value' => "information_technology",
    ],
    [
      'label' => __('Education', 'vietis'),
      'value' => "education",
    ],
    [
      'label' => __('Finance', 'vietis'),
      'value' => "finance",
    ],
    [
      'label' => __('Healthcare', 'vietis'),
      'value' => "healthcare",
    ],
    [
      'label' => __('Retail', 'vietis'),
      'value' => "retail",
    ],
    [
      'label' => __('Other', 'vietis'),
      'value' => "other",
    ]
    ];

  $products = [
    [
      'label' => __('Kaiva', 'vietis'),
      'value' => "kaiva",
      'logo' => esc_url(get_template_directory_uri() . '/assets/img/web/logo_kaiva.png'),
      'img' => esc_url(get_template_directory_uri() . '/assets/img/web/block/banner/img-001.png'),
    ],
    [
      'label' => __('V-Collab', 'vietis'),
      'value' => "v-collab",
      'logo' => esc_url(get_template_directory_uri() . '/assets/img/web/logo_vcollab.svg'),
      'img' => esc_url(get_template_directory_uri() . '/assets/img/web/block/banner/img-001.png'),
    ]
  ];
?>
<div>
  <?php get_template_part('templates/elements/form', 'demo', ['label' => $label, 'placeholder' => $placeholder, 'industries' => $industries, 'products' => $products]); ?>
</div>
