<?php

/**
 * Create A Simple Theme Options Panel
 *
 */

// Exit if accessed directly
if (!defined('ABSPATH')) {
  exit;
}

// Start Class
if (!class_exists('theme_options')) {
  class theme_options
  {

    /**
     * Start things up
     *
     * @since 1.0.0
     */
    public function __construct()
    {
      if (is_admin()) {
        add_action('admin_menu', array('theme_options', 'add_admin_menu'));
        add_action('admin_init', array('theme_options', 'register_settings'));
      }
    }

    /**
     * Returns all theme options
     *
     * @since 1.0.0
     */
    public static function get_theme_options($group)
    {
      return get_option($group);
    }

    /**
     * Returns single theme option
     *
     * @since 1.0.0
     */
    public static function get_theme_option($group, $id, $default = '')
    {
      $options = self::get_theme_options($group);
      if (isset($options[$id])) {
        return $options[$id] === '' ? $default : $options[$id];
      }
    }

    /**
     * Add sub menu page
     *
     * @since 1.0.0
     */
    public static function add_admin_menu()
    {
      add_submenu_page('themes.php', __('Theme options', 'vietis'), __('Theme options', 'vietis'), 'manage_options', 'theme-option', ['theme_options', 'create_admin_page'], 1);
    }

    /**
     * Register a setting and its sanitization callback.
     *
     * We are only registering 1 setting so we can store all options in a single option as
     * an array. You could, however, register a new setting for each option
     *
     * @since 1.0.0
     */
    public static function register_settings()
    {
      register_setting('theme_general', 'theme_general', array('theme_options', 'sanitize'));
      register_setting('contact', 'contact', array('theme_options', 'sanitize'));
      register_setting('contactAI', 'contactAI', array('theme_options', 'sanitize'));
      register_setting('contactSolution', 'contactSolution', array('theme_options', 'sanitize'));
      register_setting('contactEDU', 'contactEDU', array('theme_options', 'sanitize'));
      register_setting('contactFinTech', 'contactFinTech', array('theme_options', 'sanitize'));
      register_setting('embed', 'embed', array('theme_options', 'sanitize'));
      register_setting('color', 'color', array('theme_options', 'sanitize'));
      register_setting('pages', 'pages', array('theme_options', 'sanitize'));
      register_setting('social', 'social', array('theme_options', 'sanitize'));
    }

    /**
     * Sanitization callback
     *
     * @since 1.0.0
     */
    public static function sanitize($options)
    {
      if ($options) {
        if (!empty($options['page_register_member_id'])) {
          $options['page_register_member_id'] = sanitize_text_field($options['page_register_member_id']);
        }
      }
      return $options;
    }

    public static function options()
    {
      $general = [];
      $general['receive_mail'] = [
        'title' => __('Mail configuration', 'vietis'),
        'type' => 'textarea',
        'note' => 'Each mail should be separated by a comma "," or a separate line.<br><em><strong>Example 1: </strong> contact.001@gmail.com, contact.002@gmail.com</em><br><em><strong>Example 2: </strong><br>contact.001@gmail.com<br>contact.002@gmail.com</em>',
      ];
      $general['chatbot'] = [
        'title' => __('Link nhúng Chatbot', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];
      $general['kaiva'] = [
        'title' => __('Link Demo Kavai', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];
      $general['vcollab'] = [
        'title' => __('Link Demo V-collab', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      // VIETIS HOLDING
      $contact = [];
      $contact['company'] = [
        'title' => __('Company Name', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contact['intro'] = [
        'title' => __('Short introduction:', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contact['hotline'] = [
        'title' => __('Hotline', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contact['email'] = [
        'title' => __('Email', 'vietis'),
        'type' => 'email',
        'note' => '',
      ];

      $contact['address'] = [
        'title' => __('Address', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contact['receive_map'] = [
        'title' => __('Google map configuration', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      // VIETIS AI & TECH., JSC
      $contactAI = [];
      $contactAI['company'] = [
        'title' => __('Company Name', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];
      $contactAI['hotline'] = [
        'title' => __('Hotline', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contactAI['email'] = [
        'title' => __('Email', 'vietis'),
        'type' => 'email',
        'note' => '',
      ];

      $contactAI['address'] = [
        'title' => __('Address Hà Nội', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contactAI['address2'] = [
        'title' => __('Address Đà Nẵng', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contactAI['receive_map'] = [
        'title' => __('Google map configuration Hà Nội', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      $contactAI['receive_map_2'] = [
        'title' => __('Google map configuration Đà Nẵng', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      // VIETIS EDU
      $contactEDU = [];
      $contactEDU['company'] = [
        'title' => __('Company Name', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];
      $contactEDU['hotline'] = [
        'title' => __('Hotline', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contactEDU['email'] = [
        'title' => __('Email', 'vietis'),
        'type' => 'email',
        'note' => '',
      ];

      $contactEDU['address'] = [
        'title' => __('Address', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contactEDU['receive_map'] = [
        'title' => __('Google map configuration', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      // VIETIS SOLUTION
      $contactSolution = [];
      $contactSolution['company'] = [
        'title' => __('Company Name', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];
      $contactSolution['hotline'] = [
        'title' => __('Hotline', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contactSolution['email'] = [
        'title' => __('Email', 'vietis'),
        'type' => 'email',
        'note' => '',
      ];

      $contactSolution['address'] = [
        'title' => __('Address', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contactSolution['receive_map'] = [
        'title' => __('Google map configuration', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      // VIETIS FinTech
      $contactFinTech = [];
      $contactFinTech['company'] = [
        'title' => __('Company Name', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];
      $contactFinTech['hotline'] = [
        'title' => __('Hotline', 'vietis'),
        'type' => 'text',
        'note' => '',
      ];

      $contactFinTech['email'] = [
        'title' => __('Email', 'vietis'),
        'type' => 'email',
        'note' => '',
      ];

      $contactFinTech['address'] = [
        'title' => __('Address', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      $contactFinTech['receive_map'] = [
        'title' => __('Google map configuration', 'vietis'),
        'type' => 'textarea',
        'note' => 'URL google map.<br>Step 1: You can create your own map by clicking <a href="https://www.google.com/mymaps" target="_blank">here</a>.<br>Step 2: After creating map,  Click Menu &gt; Embed this map &gt; Copy iframe content &gt; Insert content into below input.',
      ];

      $embed_script = [];
      $embed_script['head_before'] = [
        'title' => __('Insert code at the beginning of head tag', 'vietis'),
        'type' => 'textarea',
        'note' => __('Insert code at the beginning of <head> tag', 'vietis'),
      ];

      $embed_script['head_after'] = [
        'title' => __('Insert code at the end of head tag', 'vietis'),
        'type' => 'textarea',
        'note' => __('Insert code at the end of <head> tag', 'vietis'),
      ];

      $embed_script['body_before'] = [
        'title' => __('Insert code at the beginning of body tag', 'vietis'),
        'type' => 'textarea',
        'note' => __('Insert code at the end of <body> tag', 'vietis'),
      ];

      $embed_script['body_after'] = [
        'title' => __('Insert code at the end of body tag', 'vietis'),
        'type' => 'textarea',
        'note' => __('Insert code at the end of <body> tag', 'vietis'),
      ];

      $list_pages = Arr::pluck(get_pages(), 'post_title', 'ID');
      $pages = [];

      $pages['url_request_demo'] = [
        'title' => __('URL Request a Demo', 'vietis'),
        'type' => 'url'
      ];

      $pages['url_contact_us'] = [
        'title' => __('URL Contact US', 'vietis'),
        'type' => 'select',
        'items' => $list_pages,
      ];

      $pages['url_blogs'] = [
        'title' => __('URL Blogs', 'vietis'),
        'type' => 'select',
        'items' => $list_pages,
      ];

      $pages['url_technology'] = [
        'title' => __('URL Technology', 'vietis'),
        'type' => 'select',
        'items' => $list_pages,
      ];

      $social = [];
      $social['facebook'] = [
        'title' => __('URL Facebook', 'vietis'),
        'type' => 'url'
      ];
      $social['youtube'] = [
        'title' => __('URL Youtube', 'vietis'),
        'type' => 'url'
      ];
      $social['tiktok'] = [
        'title' => __('URL Tiktok', 'vietis'),
        'type' => 'url'
      ];
      $social['instagram'] = [
        'title' => __('URL Instagram', 'vietis'),
        'type' => 'url'
      ];
      $social['linkedin'] = [
        'title' => __('URL Linkedin', 'vietis'),
        'type' => 'url'
      ];
      $social['twitter'] = [
        'title' => __('URL Twitter', 'vietis'),
        'type' => 'url'
      ];
      $social['clutch'] = [
        'title' => __('URL Clutch', 'vietis'),
        'type' => 'url'
      ];
      $social['goodfirms'] = [
        'title' => __('URL Goodfirms', 'vietis'),
        'type' => 'url'
      ];
      $social['intro'] = [
        'title' => __('Follow intro:', 'vietis'),
        'type' => 'textarea',
        'note' => '',
      ];

      return [
        'theme_general' => ['label' => __('General', 'vietis'), 'option' => $general],
        'embed' => ['label' => __('Embedded Javascript', 'vietis'), 'option' => $embed_script],
        'contact' => ['label' => __('VIETIS HOLDING', 'vietis'), 'option' => $contact],
        'contactAI' => ['label' => __('VIETIS AI & TECH., JSC', 'vietis'), 'option' => $contactAI],
        'contactSolution' => ['label' => __('VIETIS SOLUTION', 'vietis'), 'option' => $contactSolution],
        'contactEDU' => ['label' => __('VIETIS EDUCATION', 'vietis'), 'option' => $contactEDU],
        'contactFinTech' => ['label' => __('VietIS FinTech', 'vietis'), 'option' => $contactFinTech],
        'pages' => ['label' => __('Pages', 'vietis'), 'option' => $pages],
        'social' => ['label' => __('Social', 'vietis'), 'option' => $social],
      ];
    }



    /**
     * Settings page output
     *
     * @since 1.0.0
     */
    public static function create_admin_page()
    {
      $options = self::options();
      $group = isset($_GET['tab']) && $_GET['tab'] && isset($options[$_GET['tab']]) ? $_GET['tab'] : 'theme_general';
      $optionsActive = isset($options[$group]['option']) ? $options[$group]['option'] : [];
      global $pagenow;
?>
      <div class="wrap">
        <h1><?php esc_html_e('Theme options', 'vietis'); ?></h1>
        <nav class="nav-tab-wrapper wp-clearfix" aria-label="Menu thứ hai">
          <?php foreach ($options as $key => $option) : ?>
            <a href="<?= $pagenow; ?>?page=theme-option&tab=<?= $key; ?>" class="nav-tab <?= $group == $key ? 'nav-tab-active' : ''; ?>"><?= $option['label']; ?></a>
          <?php endforeach; ?>
        </nav>
        <form method="post" action="options.php">
          <?php if ($optionsActive) : ?>
            <?php settings_fields($group); ?>
            <table class="form-table wpex-custom-admin-login-table">
              <?php foreach ($optionsActive as $key => $option) : ?>
                <?php
                $value = self::get_theme_option($group, $key);
                if ($value === null) {
                  $value = isset($option['value']) ? $option['value'] : '';
                }
                $class = isset($option['class']) ? $option['class'] : '';
                ?>
                <?php if (in_array($option['type'], ['email', 'text', 'color', 'url', 'tel'])) : ?>
                  <tr valign="top">
                    <th scope="row"><?= isset($option['title']) ? $option['title'] : 'No title'; ?></th>
                    <td>
                      <input type="<?= $option['type']; ?>" name="<?= $group; ?>[<?= $key; ?>]" value="<?= esc_attr($value); ?>" placeholder="<?= isset($option['title']) ? $option['title'] : ''; ?>" class="regular-text <?= $class; ?>">
                      <?php if (is_super_admin()) : ?>
                        <br><code>[theme-option group="<?= $group; ?>" id="<?= $key; ?>"]</code><br>
                      <?php endif; ?>
                      <?php if (isset($option['note']) && $option['note']) : ?>
                        <p class="description"><?= $option['note']; ?></p>
                      <?php endif; ?>
                    </td>
                  </tr>
                <?php elseif ($option['type'] == 'textarea') : ?>
                  <tr valign="top">
                    <th scope="row"><?= isset($option['title']) ? $option['title'] : 'No title'; ?></th>
                    <td>
                      <textarea placeholder="<?= isset($option['title']) ? $option['title'] : ''; ?>" name="<?= $group; ?>[<?= $key; ?>]" rows="3" class="regular-text"><?= esc_attr($value); ?></textarea>
                      <?php if (is_super_admin()) : ?>
                        <br><code>[theme-option group="<?= $group; ?>" id="<?= $key; ?>"]</code><br>
                      <?php endif; ?>
                      <?php if (isset($option['note']) && $option['note']) : ?>
                        <p class="description"><?= $option['note']; ?></p>
                      <?php endif; ?>
                    </td>
                  </tr>
                <?php elseif ($option['type'] == 'select') : ?>
                  <tr valign="top">
                    <th scope="row"><?= isset($option['title']) ? $option['title'] : 'No title'; ?></th>
                    <td>
                      <?php
                      $items = Arr::get($option, 'items',  []);;
                      ?>
                      <select name="<?= $group; ?>[<?= $key; ?>]">
                        <option value=""><?= __('Select a page', 'vietis') ?></option>
                        <?php if ($items) : ?>
                          <?php foreach ($items as $key_item => $name) : ?>
                            <option value="<?= $key_item; ?>" <?php selected(esc_attr($value), $key_item); ?>><?= $name; ?></option>
                          <?php endforeach; ?>
                        <?php endif; ?>
                      </select>
                      <?php if (is_super_admin()) : ?>
                        <br><code>[theme-option group="<?= $group; ?>" id="<?= $key; ?>"]</code><br>
                      <?php endif; ?>
                      <?php if (isset($option['note']) && $option['note']) : ?>
                        <p class="description"><?= $option['note']; ?></p>
                      <?php endif; ?>
                    </td>
                  </tr>
                <?php elseif ($option['type'] == 'img') : ?>
                  <tr valign="top">
                    <th scope="row"><?= isset($option['title']) ? $option['title'] : 'No title'; ?></th>
                    <td>
                      <?php
                      $image_url = wp_get_attachment_url($value);
                      ?>
                      <div class="block-term-field-image block-field-image-theme-option js-term-field-image <?= $value ? 'active' : ''; ?>">
                        <div class="wrap">

                          <div class="img"><?= $image_url ? '<img src="' . $image_url . '" alt="" />' : ''; ?></div>
                          <input name="<?= $group; ?>[<?= $key; ?>]" class="input" type="hidden" value="<?= $value; ?>" />
                          <button type="button" class="btn-close" aria-label="Close"></button>
                        </div>
                      </div>
                      <?php if (is_super_admin()) : ?>
                        <br><code>[theme-option group="<?= $group; ?>" id="<?= $key; ?>"]</code><br>
                      <?php endif; ?>
                      <?php if (isset($option['note']) && $option['note']) : ?>
                        <p class="description"><?= $option['note']; ?></p>
                      <?php endif; ?>
                    </td>
                  </tr>
                <?php endif; ?>
              <?php endforeach; ?>
            </table>
          <?php endif; ?>
          <?php submit_button(); ?>
        </form>

      </div><!-- .wrap -->
<?php }
  }
}
new theme_options();

function shortcode_theme_option($atts)
{
  extract(shortcode_atts([
    'group' => 'theme_general',
    'id' => '',
  ], $atts));
  return theme_options::get_theme_option($group, $id);
}
add_shortcode('theme-option', 'shortcode_theme_option'); 

// echo do_shortcode('[theme-option group="contact" id="hotline"]'); die;
// theme_options::get_theme_option('contact', 'hotline');
