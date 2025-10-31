<?php

class MailHelper
{
  public static function template_mail_contact($title, $content)
  {
    if (!$title || !$content) return false;
    $company_name_vi = theme_options::get_theme_option('contactFinTech', 'company');
    $company_name_jp = theme_options::get_theme_option('contactSolution', 'company');
    $address_01 = theme_options::get_theme_option('contact', 'address');
    $address_02 = theme_options::get_theme_option('contactAI', 'address');
    $address_03 = theme_options::get_theme_option('contactAI', 'address2');
    $address_04 = theme_options::get_theme_option('contactSolution', 'address');
    $phone_vi = theme_options::get_theme_option('contactFinTech', 'hotline');
    $phone_jp = theme_options::get_theme_option('contactSolution', 'hotline');
    $contact_email = theme_options::get_theme_option('contactFinTech', 'email');
    ob_start(); ?>
    <!DOCTYPE html>
    <html>
      <body>
      
        <div style="font-size:14px;line-height:1.4;font-weight:400;margin:0px;background-color:#eeeeee;padding-top:20px">
          <div style="max-width:580px;width:100%;border:0px;margin-right:auto;margin-left:auto;font-weight:500">
            <div style="background-color:#ffffff;font-weight:500">
              <div style="text-align:center;padding:18px 0">
                <a href="<?= home_url(); ?>"><img src="<?= get_theme_mod('custom_logo_header', RESOURCE_HOST . '/assets/img/web/logo.png'); ?>" alt="" width="170"></a>
              </div>
              <div style="background: #14479c; color: #fff; padding: 10px; text-align: center;">
                <p><strong style="font-size: 18px;"><?= $company_name_vi; ?></strong></p>
              </div>
              <div style="padding: 10px;">
                <h2 style="text-align: center; position: relative; margin: 50px 0; color: #000">
                  <?= $title; ?>
                  <span style="height: 8px;display: block;width: 40px;border-radius: 4px;background: #ffe000;margin: 5px auto;"></span>
                </h2>
                <br>
                <?= $content; ?>
              </div>
              <div style="padding: 10px;background: #14479c;color: #fff; margin-top: 30px;">
                <p style="text-align: center; position: relative; padding-bottom: 26px; text-transform: uppercase;">
                  <strong><?= __("Contact Info:", "vietis"); ?></strong>
                  <span style="height: 8px;display: block;width: 40px;border-radius: 4px;background: #ffe000;margin: 5px auto;"></span>
                </p>
                <div>
                  <p style="text-transform: uppercase; color: #fff"><strong><?= __("Vietnam:", "vietis"); ?></strong></p>
                  <ul style="list-style: none;padding: 0;margin: 0;line-height: 22px;">
                    <li style="display: block; color: #fff"><?= __("Headquarters:", "vietis"); ?> <?= $company_name_vi; ?></li>
                    <li style="display: block; color: #fff"><?= $address_01; ?></li>
                    <li style="display: block; color: #fff"><?= $address_02; ?></li>
                    <li style="display: block; color: #fff"><?= $address_03; ?></li>
                    <li style="display: block; color: #fff"><?= $address_04; ?></li>
                    <li style="display: block; color: #fff"><?= __('TEL: ', 'vietis'); ?><a href="tel:<?= $phone_vi; ?>" style="color: #fff"><?= $phone_vi; ?></a></li>
                    <li style="display: block; color: #fff"><?= __('EMAIL: ', 'vietis'); ?> <a style="color: #fff" href="mailto:<?= $contact_email; ?>"><?= $contact_email; ?></a></li>
                  </ul>
                </div>
                <hr style="width: 40%">
                <div>
                  <p style="text-transform: uppercase; color: #fff"><strong><?= __("Japane:", "vietis"); ?></strong></p>
                  <ul style="list-style: none;padding: 0;margin: 0;line-height: 22px;">
                    <li style="display: block; color: #fff"><?= __("Japanese legal entity:", "vietis"); ?> <?= $company_name_jp; ?></li>
                    <li style="display: block; color: #fff"><?= __("TEL：", "vietis"); ?> <a href="tel:<?= $phone_jp; ?>" style="color: #fff"><?= $phone_jp; ?></a></li>
                    <li style="display: block; color: #fff"><?= __("EMAIL:", "vietis"); ?> <a style="color: #fff" href="mailto:<?= $contact_email; ?>"><?= $contact_email; ?></a></li>
                  </ul>
                </div>
                <hr>
                <p style="text-align: center; color: #fff"><?= __('Copyright © 2022 VietIS Corporation. All Rights Reserved.', 'vietis'); ?></p>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
    <?php
    return ob_get_clean();
  }

  public static function template_mail_contact_demo($title, $content)
  {
    if (!$content) return false;
    $company_name_vi = theme_options::get_theme_option('contact', 'company');
    $company_name_jp = theme_options::get_theme_option('contactSolution', 'company');
    $address_01 = theme_options::get_theme_option('contact', 'address');
    $address_02 = theme_options::get_theme_option('contactAI', 'address');
    $address_03 = theme_options::get_theme_option('contactAI', 'address2');
    $address_04 = theme_options::get_theme_option('contactSolution', 'address');
    $phone_vi = theme_options::get_theme_option('contact', 'hotline');
    $phone_jp = theme_options::get_theme_option('contactSolution', 'hotline');
    $contact_email = theme_options::get_theme_option('contact', 'email');
    ob_start(); ?>
    <!DOCTYPE html>
    <html>
      <body>
      
        <div style="font-size:14px;line-height:1.4;font-weight:400;margin:0px;background-color:#eeeeee;padding-top:20px">
          <div style="max-width:580px;width:100%;border:0px;margin-right:auto;margin-left:auto;font-weight:500">
            <div style="background-color:#ffffff;font-weight:500">
              <?php if(empty($title)): ?>
              <div style="text-align: center; padding: 18px 0; background-color: #f5f5f5; margin-bottom: 50px;">
              <?php else: ?>
              <div style="text-align:center;padding:18px 0;">
              <?php endif; ?>
                <a href="<?= home_url(); ?>"><img src="<?= get_theme_mod('custom_logo_header', RESOURCE_HOST . '/assets/img/web/logo.png'); ?>" alt="" width="170"></a>
              </div>
              <div style="padding: 10px;">
                <?php if(!empty($title)): ?>
                <h2 style="text-align: center; position: relative; margin: 50px 0; color: #000">
                  <?= $title; ?>
                  <span style="height: 8px;display: block;width: 40px;border-radius: 4px;background: #ffe000;margin: 5px auto;"></span>
                </h2>
                <br>
                <?php endif; ?>
                <?= $content; ?>
              </div>
              <div style="padding: 10px;background: #14479c;color: #fff; margin-top: 30px;">
                <p style="text-align: center; position: relative; padding-bottom: 26px; text-transform: uppercase;">
                  <strong><?= __("Contact Info:", "vietis"); ?></strong>
                  <span style="height: 8px;display: block;width: 40px;border-radius: 4px;background: #ffe000;margin: 5px auto;"></span>
                </p>
                <div>
                  <p style="text-transform: uppercase; color: #fff"><strong><?= __("Vietnam:", "vietis"); ?></strong></p>
                  <ul style="list-style: none;padding: 0;margin: 0;line-height: 22px;">
                    <li style="display: block; color: #fff"><?= __("Headquarters:", "vietis"); ?> <?= $company_name_vi; ?></li>
                    <li style="display: block; color: #fff"><?= $address_01; ?></li>
                    <li style="display: block; color: #fff"><?= $address_02; ?></li>
                    <li style="display: block; color: #fff"><?= $address_03; ?></li>
                    <li style="display: block; color: #fff"><?= $address_04; ?></li>
                    <li style="display: block; color: #fff"><?= __('TEL: ', 'vietis'); ?><a href="tel:<?= $phone_vi; ?>" style="color: #fff"><?= $phone_vi; ?></a></li>
                    <li style="display: block; color: #fff"><?= __('EMAIL: ', 'vietis'); ?> <a style="color: #fff" href="mailto:<?= $contact_email; ?>"><?= $contact_email; ?></a></li>
                  </ul>
                </div>
                <hr style="width: 40%">
                <div>
                  <p style="text-transform: uppercase; color: #fff"><strong><?= __("Japane:", "vietis"); ?></strong></p>
                  <ul style="list-style: none;padding: 0;margin: 0;line-height: 22px;">
                    <li style="display: block; color: #fff"><?= __("Japanese legal entity:", "vietis"); ?> <?= $company_name_jp; ?></li>
                    <li style="display: block; color: #fff"><?= __("TEL：", "vietis"); ?> <a href="tel:<?= $phone_jp; ?>" style="color: #fff"><?= $phone_jp; ?></a></li>
                    <li style="display: block; color: #fff"><?= __("EMAIL:", "vietis"); ?> <a style="color: #fff" href="mailto:<?= $contact_email; ?>"><?= $contact_email; ?></a></li>
                  </ul>
                </div>
                <hr>
                <p style="text-align: center; color: #fff"><?= __('Copyright © 2022 VietIS Corporation. All Rights Reserved.', 'vietis'); ?></p>
              </div>
            </div>
          </div>
        </div>
      </body>
    </html>
    <?php
    return ob_get_clean();
  }
}
