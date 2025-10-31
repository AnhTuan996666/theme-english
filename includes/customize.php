<?php
class theme_class_customizes
{
  public function __construct()
  {
    add_action('customize_register', [$this, 'addSections']);
  }

  public function addSections($wp_customize)
  {
    $this->_add_section_image($wp_customize, 'custom_logo_header', [
      'default' => RESOURCE_HOST . '/assets/img/web/logo.png',
    ], [
      'label'       => __('Logo Header', 'vietis'),
      'section'     => 'title_tagline',
      'settings'    => 'custom_logo_header',
      'height'      => 142,
      'width'       => 29,
      'flex-height' => true,
      'flex-width'  => true,
      'header-text' => ['site-title', 'site-description'],
      'priority'    => 49,
    ]);

    $this->_add_section_image($wp_customize, 'custom_logo_footer', [
      'default' => RESOURCE_HOST . '/assets/img/web/logo.png',
    ], [
      'label'       => __('Logo Footer', 'vietis'),
      'section'     => 'title_tagline',
      'settings'    => 'custom_logo_footer',
      'height'      => 322,
      'width'       => 65,
      'flex-height' => true,
      'flex-width'  => true,
      'header-text' => ['site-title', 'site-description'],
      'priority'    => 49,
    ]);

    $this->_add_section_color($wp_customize, 'custom_header_color', ['default' => '#454545'], [
      'label'       => __('Màu header', 'VIETIS'),
      'section'     => 'title_tagline',
    ]);

    $this->_add_section_image($wp_customize, 'image_default_banner', [
      'default' => RESOURCE_HOST . '/assets/img/web/banner-default.jpg',
    ], [
      'label'       => __('Ảnh mặc định Banner', 'vietis'),
      'section'     => 'title_tagline',
      'settings'    => 'image_default_banner',
      'flex-height' => true,
      'flex-width'  => true,
      'header-text' => ['site-title', 'site-description'],
      'priority'    => 49,
    ]);
  }

  private function _add_section_image($wp_customize, $name, $setting = [], $control = [])
  {
    $wp_customize->add_setting($name, $setting);
    $wp_customize->add_control(new WP_Customize_Image_Control($wp_customize, $name, $control));
  }

  private function _add_section_color($wp_customize, $name, $setting = [], $control = [])
  {
    $wp_customize->add_setting($name, $setting);
    $wp_customize->add_control(new WP_Customize_Color_Control($wp_customize, $name, $control));
  }
}

new theme_class_customizes();
