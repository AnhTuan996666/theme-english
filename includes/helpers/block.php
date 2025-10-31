<?php

class BlockHelper
{
  public static function process_config_block($config)
  {
    if (!$config) return [];

    $data = [];
    $data['block'] = [];
    // POSTION
    $position = Arr::get($config, 'position');
    if ($position) $data['block']['position'] = $position;
    if (in_array($position, ['relative', 'absolute', 'fixed'])) {
      $positionValuesTop = Arr::get($config, 'positionValues.top');
      $positionValuesRight = Arr::get($config, 'positionValues.right');
      $positionValuesBottom = Arr::get($config, 'positionValues.bottom');
      $positionValuesLeft = Arr::get($config, 'positionValues.left');
      if ($positionValuesTop) $data['block']['top'] = $positionValuesTop;
      if ($positionValuesRight) $data['block']['right'] = $positionValuesRight;
      if ($positionValuesBottom) $data['block']['bottom'] = $positionValuesBottom;
      if ($positionValuesLeft) $data['block']['left'] = $positionValuesLeft;
    }
    // END: POSTION

    // MARGIN
    $marginTop = Arr::get($config, 'margin.top');
    $marginRight = Arr::get($config, 'margin.right');
    $marginBottom = Arr::get($config, 'margin.bottom');
    $marginLeft = Arr::get($config, 'margin.left');
    if ($marginTop) $data['block']['margin-top'] = $marginTop;
    if ($marginRight) $data['block']['margin-right'] = $marginRight;
    if ($marginBottom) $data['block']['margin-bottom'] = $marginBottom;
    if ($marginLeft) $data['block']['margin-left'] = $marginLeft;
    // END: MARGIN

    // PADDING
    $paddingTop = Arr::get($config, 'padding.top');
    $paddingRight = Arr::get($config, 'padding.right');
    $paddingBottom = Arr::get($config, 'padding.bottom');
    $paddingLeft = Arr::get($config, 'padding.left');
    if ($paddingTop) $data['block']['padding-top'] = $paddingTop;
    if ($paddingRight) $data['block']['padding-right'] = $paddingRight;
    if ($paddingBottom) $data['block']['padding-bottom'] = $paddingBottom;
    if ($paddingLeft) $data['block']['padding-left'] = $paddingLeft;
    // END: PADDING

    // BORDER RADIUS
    $borderRadiusTop = Arr::get($config, 'borderRadius.top');
    $borderRadiusRight = Arr::get($config, 'borderRadius.right');
    $borderRadiusBottom = Arr::get($config, 'borderRadius.bottom');
    $borderRadiusLeft = Arr::get($config, 'borderRadius.left');
    $data['block']['border-radius'] = '';
    $data['block']['border-radius'] .= $borderRadiusTop ? $borderRadiusTop . ' ' : '0 ';
    $data['block']['border-radius'] .= $borderRadiusRight ? $borderRadiusRight . ' ' : '0 ';
    $data['block']['border-radius'] .= $borderRadiusBottom ? $borderRadiusBottom . ' ' : '0 ';
    $data['block']['border-radius'] .= $borderRadiusLeft ? $borderRadiusLeft . ' ' : '0 ';
    // END: BORDER RADIUS

    // BACKGROUND

    $backgroundType = Arr::get($config, 'backgroundType');
    $backgroundColor = Arr::get($config, 'backgroundColor');
    if ($backgroundType === 'color' && $backgroundColor) {
      $data['block']['background-image'] = $backgroundColor;
    }

    $backgroundImage = Arr::get($config, 'backgroundImage');
    if ($backgroundType === 'image' && $backgroundImage) {
      $backgroundSize = Arr::get($config, 'backgroundSize');
      $backgroundPosition = Arr::get($config, 'backgroundPosition');
      $backgroundRepeat = Arr::get($config, 'backgroundRepeat');
      $backgroundImageColor = Arr::get($config, 'backgroundImageColor');
      $data['block']['background-image'] = "url(" . Arr::get($backgroundImage, 'url') . ")";
      if ($backgroundSize) $data['block']['background-size'] = $backgroundSize;
      if ($backgroundPosition) $data['block']['background-position'] = $backgroundPosition;
      if ($backgroundRepeat) $data['block']['background-repeat'] = $backgroundRepeat;
      if ($backgroundImageColor) $data['block']['background-color'] = $backgroundImageColor;
    }
    // END: BACKGROUND

    $block = Arr::get($data, 'block');
    if ($block) {
      $styleBlock = '';
      foreach ($block as $property => $value) {
        $styleBlock .= $property . ': ' . $value . '; ';
      }
      $data['block'] = $styleBlock;
    }

    return $data;
  }

  public static function process_config_video_background($config)
  {
    $backgroundType = Arr::get($config, 'backgroundType');
    if ($backgroundType !== 'video') return '';

    $backgroundVideoUrl = Arr::get($config, 'backgroundVideo.url');
    if (!$backgroundVideoUrl) return '';

    $style = '';
    $style .= 'position: absolute;';
    $style .= 'top: 0;';
    $style .= 'left: 0;';
    $style .= 'width: 100%;';
    $style .= 'height: 100%;';
    $style .= 'z-index: 0;';

    $backgroundVideoMime = Arr::get($config, 'backgroundVideo.mime');
    $videoObjectFit = Arr::get($config, 'videoObjectFit');
    if ($videoObjectFit) $style .= 'object-fit: ' . $videoObjectFit . ';';
    $html = '<video class="block-background-video" autoplay="autoplay" loop="loop" playsinline muted="muted" width="100%" style="' . esc_attr($style) . '">';
    $html .= '<source src="' . $backgroundVideoUrl . '" type="' . ($backgroundVideoMime ? $backgroundVideoMime : 'video/mp4') . '">';
    $html .= '</video>';
    return $html;
  }

  public static function process_config_swiper_all($slider, $default = [], $code = '')
  {

    // 1920, 1280, 768, 375
    $config = [];
    $swiper = [];
    $common = self::process_config_swiper($slider);
    $commonConfig = (array)Arr::get($common, 'config');
    $commonSwiper = Arr::get($common, 'swiper');
    $config = $commonConfig ? array_merge($config, $commonConfig) : [];
    $swiper['common'] = $commonSwiper ? $commonSwiper : '';

    $config['breakpoints'] = [];
    $desktop = Arr::get($slider, '1920');
    $laptop = Arr::get($slider, '1280');
    $tablet = Arr::get($slider, '768');
    $mobile = Arr::get($slider, '375');

    $pointMobile = self::process_config_swiper($mobile);
    $configMobile = Arr::get($pointMobile, 'config');
    $swiperMobile = Arr::get($pointMobile, 'swiper');

    $pointDesktop = self::process_config_swiper($desktop);
    $configDesktop = Arr::get($pointDesktop, 'config');
    $swiperDesktop = Arr::get($pointDesktop, 'swiper');
    if ($configDesktop) $config['breakpoints']['1920'] = $configDesktop;
    if ($swiperDesktop) $swiper['1920'] = $swiperDesktop;

    $pointLaptop = self::process_config_swiper($laptop);
    $configLaptop = Arr::get($pointLaptop, 'config');
    $swiperLaptop = Arr::get($pointLaptop, 'swiper');
    if ($configLaptop) $config['breakpoints']['1280'] = $configLaptop;
    if ($swiperLaptop) $swiper['1280'] = $swiperLaptop;

    $pointTablet = self::process_config_swiper($tablet);
    $configTablet = Arr::get($pointTablet, 'config');
    $swiperTablet = Arr::get($pointTablet, 'swiper');
    if ($configTablet) $config['breakpoints']['768'] = $configTablet;
    if ($swiperTablet) $swiper['768'] = $swiperTablet;

    if ($configMobile) $config = array_merge($config, $configMobile);
    if ($configMobile) $config['breakpoints']['375'] = $configMobile;
    if ($swiperMobile) $swiper['common'] .= $swiperMobile;

    if ($swiper) {
      $styleSwiper = '';
      foreach ($swiper as $key => $value) {
        if ($key == 'common') {
          $styleSwiper .= '.js-swiper-' . $code . ' {';
          $styleSwiper .= $value;
          $styleSwiper .= '}';
          continue;
        }

        $styleSwiper .= '@media screen and (max-width: ' . $key . 'px) {';
        $styleSwiper .= '.js-swiper-' . $code . ' {';
        $styleSwiper .= $value;
        $styleSwiper .= '}';
        $styleSwiper .= '}';
      }
      $swiper = $styleSwiper;
    }

    return [
      'config' => array_merge($config, $default),
      'swiper' => $swiper,
    ];
  }

  public static function process_config_swiper($slider, $default = [])
  {
    $swiper = [];
    $config = [];

    $pagination = Arr::get($slider, 'pagination');
    if ($pagination) {
      $config['pagination'] = [
        'el' => '.swiper-pagination',
        'clickable' => true,
      ];

      $paginationStyle = Arr::get($slider, 'paginationStyle');
      if ($paginationStyle) {
        switch ($paginationStyle) {
          case 'bullets':
            $config['pagination']['dynamicBullets'] = true;
            break;
          default:
            $config['pagination']['type'] = $paginationStyle;
            break;
        }
      }
    }

    $navigation = Arr::get($slider, 'navigation');
    if ($navigation) {
      $config['navigation'] = [
        'nextEl' => '.swiper-button-next',
        'prevEl' => '.swiper-button-prev',
      ];
    }

    $autoHeight = Arr::get($slider, 'autoHeight');
    if ($autoHeight) $config['autoHeight'] = true;

    $centeredSlides = Arr::get($slider, 'centeredSlides');
    if ($centeredSlides) {
      $config['centeredSlides'] = true;
    }

    $speed = Arr::get($slider, 'speed', false);
    if ($speed !== false) {
      $config['speed'] = $speed >= 0 ? $speed : 300;
    }

    $slidesPerView = Arr::get($slider, 'slidesPerView');
    if ($slidesPerView) $config['slidesPerView'] = $slidesPerView;

    $spaceBetween = (int)Arr::get($slider, 'spaceBetween');
    if ($spaceBetween >= 0) $config['spaceBetween'] = $spaceBetween;

    $rows = (int)Arr::get($slider, 'rows');
    if ($rows) $config['grid']['rows'] = $rows;

    $loop = Arr::get($slider, 'loop');
    if ($loop) $config['loop'] = true;

    $effect = Arr::get($slider, 'effect');
    if ($effect) {
      if ($effect === 'marquee') {
        $config['allowTouchMove'] = true;
        $config['disableOnInteraction'] = true;
        unset($config['navigation']);
      } else {
        $config['effect'] = $effect;
      }
    }

    $autoplay = Arr::get($slider, 'autoplay');
    if ($autoplay) {
      $autoplayDelay = (int) Arr::get($slider, 'autoplayDelay');

      $config['autoplay'] = [
        'delay' => $autoplayDelay >= 0 ? $autoplayDelay : 2500,
        'disableOnInteraction' => false,
      ];

      $pauseOnMouseEnter = Arr::get($slider, 'pauseOnMouseEnter');
      if ($pauseOnMouseEnter) {
        $config['autoplay']['pauseOnMouseEnter'] = true;
      }
    }

    $objectFitItem = Arr::get($slider, 'objectFitItem');
    if ($objectFitItem) {
      $swiper['--swiper-object-fit-item'] = $objectFitItem;
    }

    $paddingTop = Arr::get($slider, 'paddingItem.top');
    $paddingRight = Arr::get($slider, 'paddingItem.right');
    $paddingBottom = Arr::get($slider, 'paddingItem.bottom');
    $paddingLeft = Arr::get($slider, 'paddingItem.left');
    if ($paddingTop) $swiper['--swiper-padding-top-item'] = $paddingTop;
    if ($paddingRight) $swiper['--swiper-padding-right-item'] = $paddingRight;
    if ($paddingBottom) $swiper['--swiper-padding-bottom-item'] = $paddingBottom;
    if ($paddingLeft) $swiper['--swiper-padding-left-item'] = $paddingLeft;

    $height = Arr::get($slider, 'height');
    if ($height) {
      $swiper['--swiper-height-item'] = $height;
    }

    $borderRadiusItem = Arr::get($slider, 'borderRadiusItem');
    if ($borderRadiusItem) {
      $swiper['--swiper-border-radius-item'] = $borderRadiusItem;
    }

    $borderItem = Arr::get($slider, 'borderItem');
    if ($borderItem) {
      $color = Arr::get($borderItem, 'color');
      $style = Arr::get($borderItem, 'style');
      $width = Arr::get($borderItem, 'width');
      $swiper['--swiper-border-color-item'] = $color;
      $swiper['--swiper-border-style-item'] = $style;
      $swiper['--swiper-border-width-item'] = $width;
    }

    $color = Arr::get($slider, 'color');
    if ($color && ($pagination || $navigation)) {
      $swiper['--swiper-navigation-color'] = $color;
      $swiper['--swiper-theme-color'] = $color;
    }

    if ($swiper) {
      $styleSwiper = '';
      foreach ($swiper as $property => $value) {
        $styleSwiper .= $property . ': ' . $value . '; ';
      }
      $swiper = $styleSwiper;
    }

    return [
      'config' => array_merge($default, $config),
      'swiper' => $swiper,
    ];
  }

  public static function get_image($image = null, $class = '')
  {
    $url = Arr::get($image, 'url');
    if ($url) {
      $alt = Arr::get($image, 'alt', '');
      $html = '<img src="' . $url . '" alt="' . $alt . '" class="'. $class .'">';
      return $html;
    }

    return CommonHelper::get_image_default();
  }

  public static function get_link_attr($link = null, $class = '')
  {
    $html = '';
    $url = Arr::get($link, 'url', '#');
    if ($url) $html .= ' href="' . esc_attr($url) . '" ';

    $newTab = Arr::get($link, 'newTab', false);
    if ($newTab) $html .= ' target="_blank" ';

    $modal = Arr::get($link, 'modal', false);
    if ($modal) $class .= ' js-modal';
    $html .= ' class="' . esc_attr($class) . '" ';

    return $html;
  }
}