<?php
  //VIETIS HOLDING
  $information = theme_options::get_theme_option('contact', 'intro');
  $phone = theme_options::get_theme_option('contact', 'hotline');
  $address = theme_options::get_theme_option('contact', 'address');
  $company = theme_options::get_theme_option('contact', 'company');
  //VIETIS AI & TECH., JSC
  $phoneAI = theme_options::get_theme_option('contactAI', 'hotline');
  $addressAI01 = theme_options::get_theme_option('contactAI', 'address');
  $addressAI02 = theme_options::get_theme_option('contactAI', 'address2');
  $companyAI = theme_options::get_theme_option('contactAI', 'company');
  //VIETIS SOLUTION
  $phoneSolution = theme_options::get_theme_option('contactSolution', 'hotline');
  $addressSolution = theme_options::get_theme_option('contactSolution', 'address');
  $companySolution = theme_options::get_theme_option('contactSolution', 'company');
  //VIETIS EDUCATION
  $phoneEDU = theme_options::get_theme_option('contactEDU', 'hotline');
  $addressEDU = theme_options::get_theme_option('contactEDU', 'address');
  $companyEDU = theme_options::get_theme_option('contactEDU', 'company');
  //VIETIS  FinTech
  $phoneFintech = theme_options::get_theme_option('contactFinTech', 'hotline');
  $addressFinTech = theme_options::get_theme_option('contactFinTech', 'address');
  $companyFinTech = theme_options::get_theme_option('contactFinTech', 'company');
  //Social
  $link_clutch = theme_options::get_theme_option('social', 'clutch');
  $link_goodfirms = theme_options::get_theme_option('social', 'goodfirms');
  $link_facebook = theme_options::get_theme_option('social', 'facebook');
  $link_instagram = theme_options::get_theme_option('social', 'instagram');
  $link_linkedin = theme_options::get_theme_option('social', 'linkedin');
  $link_tiktok = theme_options::get_theme_option('social', 'tiktok');
  $link_twitter = theme_options::get_theme_option('social', 'twitter');
  $link_youtube = theme_options::get_theme_option('social', 'youtube');
  $follow_intro = theme_options::get_theme_option('social', 'intro');
  // General
  $link_chatbot = theme_options::get_theme_option('theme_general', 'chatbot');
?>

<div class="block-loading js-block-loading"></div>

<footer class="footer">
  <div class="container footer-inner">
    <div class="wrap">
      <div class="footer-info">
        <div class="logo">
          <a href="<?= home_url(); ?>"><img src="<?= get_theme_mod('custom_logo_header', RESOURCE_HOST . '/assets/img/web/logo.png'); ?>" alt="VIETIS"></a>
        </div>
        <?php if($information): ?>
          <div class="footer-info-desc"><?= $information ?></div>
        <?php endif; ?>
        <div class="footer-info-review">
          <?php if($link_clutch): ?>
            <div class="box">
              <div class="footer-star">
                <div class="footer-star-list">
                  <div class="item">
                    <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                  </div>
                  <div class="item">
                    <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                  </div>
                  <div class="item">
                    <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                  </div>
                  <div class="item">
                    <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                  </div>
                  <div class="item">
                    <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                  </div>
                </div>
              </div>

              <a href="<?= $link_clutch ?>" class="footer-info-review-lnk">
                <div class="img"><img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_review01.svg" alt="" /></div>
              </a>
            </div>
          <?php endif; ?>

          <?php if($link_goodfirms): ?>
            <div class="box">
              <div class="footer-star">
                <div class="footer-star-list">
                    <div class="item">
                      <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                    </div>
                    <div class="item">
                      <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                    </div>
                    <div class="item">
                      <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                    </div>
                    <div class="item">
                      <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                    </div>
                    <div class="item">
                      <img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_star.svg" alt="" />
                    </div>
                </div>
              </div>

              <a href="<?= $link_goodfirms ?>" class="footer-info-review-lnk">
                <div class="img"><img class="img" src="<?= RESOURCE_HOST ?>/assets/img/web/svg/ico_review02.svg" alt="" /></div>
              </a>
            </div>
          <?php endif; ?>
            <div class="box box-social">
              <p class="ttl">Follow</p>
              <ul id="menu-social-menu" class="media-list">
                <?php if($link_facebook): ?>
                <li class="menu-item menu-item-type-custom"><a href="<?= $link_facebook ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-facebook-f"></i></span></a></li>
                <?php endif; ?>
                <?php if($link_instagram): ?>
                <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_instagram ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-instagram"></i></span></a></li>
                <?php endif; ?>
                <?php if($link_linkedin): ?>
                <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_linkedin ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-linkedin-in"></i></span></a></li>
                <?php endif; ?>
                <?php if($link_tiktok): ?>
                <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_tiktok ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-tiktok"></i></span></a></li>
                <?php endif; ?>
                <?php if($link_twitter): ?>
                <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_twitter ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-twitter"></i></span></a></li>
                <?php endif; ?>
                <?php if($link_youtube): ?>
                <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_youtube ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-youtube"></i></span></a></li>
                <?php endif; ?>
              </ul>
              <?php if($follow_intro): ?>
                <div class="box-social-intro"><?= $follow_intro ?></div>
              <?php endif; ?>
            </div>
        </div>
      </div>

      <div class="footer-company-lnk">
        <?php
          if(wp_get_nav_menu_object("footer-menu-about-us")):
        ?>
        <div class="footer-company-lnk-item">
          <p class="ttl"><?= __('Insights', 'vietis') ?></p>
          <?php CommonHelper::nav_menu('footer-menu-about-us', 'media-list'); ?>
        </div>
        <?php endif; ?>
        <?php
          if(wp_get_nav_menu_object("footer-menu-product")):
        ?>
        <div class="footer-company-lnk-item">
          <p class="ttl"><?= __('Our Products', 'vietis') ?></p>
          <?php CommonHelper::nav_menu('footer-menu-product', 'media-list'); ?>
        </div>
        <?php endif; ?>
        <?php
          if(wp_get_nav_menu_object("footer-menu-solutions")):
        ?>
        <div class="footer-company-lnk-item">
          <p class="ttl"><?= __('Our Solutions', 'vietis') ?></p>
          <?php CommonHelper::nav_menu('footer-menu-solutions', 'media-list'); ?>
        </div>
        <?php endif; ?>
      </div>

      <div class="footer-company-lnk footer-company-lnk-company">
        <div class="footer-company-lnk-item">
          <p class="ttl">Contact us</p>
          <ul class="media-list">
            <li class="menu-item">
              <p class="menu-item-ttl"><?= $company ?></p>
              <?php if ($phone) : ?>
                <a href="tel:<?= $phone ?>" class="lnk"><strong><?= $phone ?></strong></a><br>
              <?php endif; if ($address) : ?>
                <p class="info-text"><?= __($address, "vietis") ?></p>
              <?php endif ?>
            </li>
            <li class="menu-item">
              <p class="menu-item-ttl"><?= $companyAI ?></p>
              <?php if ($addressAI01) : ?>
                <p class="menu-item-address">
                  <strong class="menu-item-subttl"><span>Ha Noi Head Office :</span></strong><br>
                  <span class="info-text"><?= __($addressAI01, "vietis") ?></span>
                </p>
              <?php endif; if ($addressAI02) : ?>
                <p class="menu-item-address">
                  <strong class="menu-item-subttl"><span>Da Nang Office:</span></strong><br>
                  <span class="info-text"><?= __($addressAI02, "vietis") ?></span>
                </p>
              <?php endif; ?>
            </li>
            <li class="menu-item">
              <p class="menu-item-ttl"><?= $companySolution ?></p>
              <?php if ($phoneSolution) : ?>
                <a href="tel:<?= $phoneSolution ?>" class="lnk"><strong><?= $phoneSolution ?></strong></a><br>
              <?php endif; if ($addressSolution) : ?>
                <span class="info-text"><?= __($addressSolution, "vietis") ?></span>
              <?php endif; ?>
            </li>
            <li class="menu-item">
              <p class="menu-item-ttl"><?= $companyEDU ?></p>
              <?php if ($phoneEDU) : ?>
                <a href="tel:<?= $phoneEDU ?>" class="lnk"><strong><?= $phoneEDU ?></strong></a><br>
              <?php endif; if ($addressEDU) : ?>
                <span class="info-text"><?= __($addressEDU, "vietis") ?></span>
              <?php endif; ?>
            </li>
            <li class="menu-item">
              <p class="menu-item-ttl"><?= $companyFinTech ?></p>
              <?php if ($phoneFintech) : ?>
                <a href="tel:<?= $phoneFintech ?>" class="lnk"><strong><?= $phoneFintech ?></strong></a><br>
              <?php endif; if ($addressFinTech) : ?>
                <span class="info-text"><?= __($addressFinTech, "vietis") ?></span>
              <?php endif; ?>
            </li>
          </ul>
        </div>
      </div>
    </div>

    <div class="footer-social">
      <div class="box-social">
        <p class="ttl">Follow</p>
        <ul id="menu-social-menu" class="media-list">
          <?php if($link_facebook): ?>
          <li class="menu-item menu-item-type-custom"><a href="<?= $link_facebook ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-facebook-f"></i></span></a></li>
          <?php endif; ?>
          <?php if($link_instagram): ?>
          <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_instagram ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-instagram"></i></span></a></li>
          <?php endif; ?>
          <?php if($link_linkedin): ?>
          <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_linkedin ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-linkedin-in"></i></span></a></li>
          <?php endif; ?>
          <?php if($link_tiktok): ?>
          <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_tiktok ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-tiktok"></i></span></a></li>
          <?php endif; ?>
          <?php if($link_twitter): ?>
          <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_twitter ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-twitter"></i></span></a></li>
          <?php endif; ?>
          <?php if($link_youtube): ?>
          <li class="menu-item menu-item-type-custom menu-item-object-custom"><a href="<?= $link_youtube ?>" itemprop="url"><span class="icon"><i class="fa-brands fa-youtube"></i></span></a></li>
          <?php endif; ?>
        </ul>
      </div>
    </div>
  </div>
  <div class="footer-end">
    <div class="container">
      <p class="text-copyright">© 2016 - <?= date("Y"); ?>, vietis</p>
      <?php CommonHelper::nav_menu('footer-menu-policy', 'media-list'); ?>
    </div>
  </div>
  <div class="chat js-chat">
    <a class="chat-btn js-chat-btn" href="javascript:void(0)">
      <span class="material-symbols-outlined ico-chat">chat_bubble</span>
      <span class="material-symbols-outlined ico-close">close</span>
    </a>
    <div class="content js-content-chat">
      <iframe src="<?= $link_chatbot; ?>"></iframe>
    </div>
  </div>
</footer>

<!-- ./footer -->
<?php wp_footer(); ?>
<?= theme_options::get_theme_option('embed', 'body_after'); ?>
</body>

</html>
