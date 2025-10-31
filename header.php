<!DOCTYPE html>
<html <?php language_attributes(); ?> <?= CommonHelper::schema_type(); ?>>

<head>
  <?= theme_options::get_theme_option('embed', 'head_before'); ?>
  <meta charset="<?php bloginfo('charset'); ?>" />
  <meta name="viewport" content="width=device-width, initial-scale=1, maximum-scale=1, user-scalable=no">
  <meta content="IE=edge" http-equiv="X-UA-Compatible">
  <link rel="preconnect" href="https://fonts.googleapis.com">
  <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>

  <?php get_template_part('templates/elements/style', 'head'); ?>
  <?php wp_head(); ?>
  <?= theme_options::get_theme_option('embed', 'head_after'); ?>
</head>

<body <?php body_class(Arr::get($args, 'class_body', '')); ?>>
  <?php wp_body_open(); ?>
  <?= theme_options::get_theme_option('embed', 'body_before'); ?>

  <header class="block-header js-header">
    <div class="container">
      <div class="wrap">
        <div class="logo">
          <a href="<?= home_url(); ?>">
            <img src="<?= get_theme_mod('custom_logo_header', RESOURCE_HOST . '/assets/img/web/logo.png'); ?>" alt="VIETIS" />
          </a>
        </div><!-- .logo -->

        <div class="menu">
          <?php CommonHelper::nav_menu('main-menu', 'js-main-menu'); ?>
          <div class="hover-item js-hover-item"></div>
        </div><!-- .menu -->

        <div class="cta">
          <?php CommonHelper::nav_menu('main-menu-contact', 'js-main-menu-contact'); ?>
        </div><!-- .button -->

        <a class="toggle js-toggle-menu" href="javascript:void(0);">
          <div class="line"></div>
          <div class="line"></div>
          <div class="line"></div>
        </a>
      </div><!-- .wrap -->

      <div class="header-sp js-header-sp">
        <div class="wrapper">
          <div class="head">
            <div class="logo">
              <a href="<?= home_url(); ?>">
                <img src="<?= get_theme_mod('custom_logo_header', RESOURCE_HOST . '/assets/img/web/logo.png'); ?>" alt="VIETIS" />
              </a>
            </div>
            <div class="cta">
              <?php CommonHelper::nav_menu('main-menu-contact', 'js-main-menu-contact'); ?>
            </div><!-- .button -->
            <a class="toggle js-toggle-menu" href="javascript:void(0);">
              <div class="line"></div>
              <div class="line"></div>
              <div class="line"></div>
            </a>
          </div>

          <div class="header-sp-wrapper">
            <?php CommonHelper::nav_menu('main-menu', 'js-main-menu header-sp-menu'); ?>
          </div>
          <div class="contact">
            <div class="cta">
              <?php CommonHelper::nav_menu('main-menu-contact', 'js-main-menu-contact'); ?>
            </div><!-- .button -->
          </div>
        </div>
      </div>
    </div>
  </header><!-- .block-header -->

  <!-- Modal Bootstrap -->
  <div class="modal modal-demo fade" id="modalRequestDemo" tabindex="-1" aria-labelledby="exampleModalLabel" aria-hidden="true">
    <div class="modal-dialog container">
      <div class="modal-content">
        <div class="modal-header">
          <button type="button" class="btn-close" data-bs-dismiss="modal" aria-label="Close"></button>
        </div>
        <div class="modal-body">
          <?php get_template_part('templates/block/block-form-demo', 'demo'); ?>
        </div>
      </div>
    </div>
  </div>
