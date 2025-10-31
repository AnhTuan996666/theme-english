<?php

class class_register_post_type_technology
{
  public function __construct()
  {
    add_action('init', [$this, 'register'], 0);
    add_action('init', [$this, 'register_taxonomy'], 0);
  }

  public function register()
  {
    $labels = [
      'name'                  => _x('Technologies', 'Post Type General Name', 'vietis'),
      'singular_name'         => _x('Technologies', 'Post Type Singular Name', 'vietis'),
      'menu_name'             => __('Technologies', 'vietis'),
      'name_admin_bar'        => __('Technologies', 'vietis'),
      'archives'              => __('Item Archives', 'vietis'),
      'attributes'            => __('Item Attributes', 'vietis'),
      'parent_item_colon'     => __('Parent Item:', 'vietis'),
      'all_items'             => __('All Items', 'vietis'),
      'add_new_item'          => __('Add New Item', 'vietis'),
      'add_new'               => __('Add New', 'vietis'),
      'new_item'              => __('New Item', 'vietis'),
      'edit_item'             => __('Edit Item', 'vietis'),
      'update_item'           => __('Update Item', 'vietis'),
      'view_item'             => __('View Item', 'vietis'),
      'view_items'            => __('View Items', 'vietis'),
      'search_items'          => __('Search Item', 'vietis'),
      'not_found'             => __('Not found', 'vietis'),
      'not_found_in_trash'    => __('Not found in Trash', 'vietis'),
      'featured_image'        => __('Featured Image', 'vietis'),
      'set_featured_image'    => __('Set featured image', 'vietis'),
      'remove_featured_image' => __('Remove featured image', 'vietis'),
      'use_featured_image'    => __('Use as featured image', 'vietis'),
      'insert_into_item'      => __('Insert into item', 'vietis'),
      'uploaded_to_this_item' => __('Uploaded to this item', 'vietis'),
      'items_list'            => __('Items list', 'vietis'),
      'items_list_navigation' => __('Items list navigation', 'vietis'),
      'filter_items_list'     => __('Filter items list', 'vietis'),
    ];

    $args = [
      'label'                 => __('Technologies', 'vietis'),
      'description'           => __('Technologies', 'vietis'),
      'labels'                => $labels,
      'supports'              => ['title', 'editor', 'thumbnail'],
      'taxonomies'            => [TAXONOMY_TAG_TECHNOLOGY, TAXONOMY_CATEGORY_TECHNOLOGY],
      'hierarchical'          => false,
      'public'                => true,
      'show_ui'               => true,
      'show_in_menu'          => true,
      'menu_position'         => 5,
      'menu_icon'             => 'dashicons-reddit',
      'show_in_admin_bar'     => true,
      'show_in_nav_menus'     => true,
      'can_export'            => true,
      'has_archive'           => true,
      'exclude_from_search'   => true,
      'publicly_queryable'    => true,
      'rewrite'               => true,
      'capability_type'       => 'page',
      'show_in_rest'          => true,
      'rewrite'               => ['slug' => 'post-type-technologies'],
    ];

    register_post_type(POST_TYPE_TECHNOLOGY, $args);
  }

  public function register_taxonomy ()
  {
    $labels = array(
      'name'                       => _x('Technology Category', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Categories', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Categories', 'vietis'),
      'all_items'                  => __('All Items', 'vietis'),
      'parent_item'                => __('Parent Item', 'vietis'),
      'parent_item_colon'          => __('Parent Item:', 'vietis'),
      'new_item_name'              => __('New Item Name', 'vietis'),
      'add_new_item'               => __('Add New Item', 'vietis'),
      'edit_item'                  => __('Edit Item', 'vietis'),
      'update_item'                => __('Update Item', 'vietis'),
      'view_item'                  => __('View Item', 'vietis'),
      'separate_items_with_commas' => __('Separate items with commas', 'vietis'),
      'add_or_remove_items'        => __('Add or remove items', 'vietis'),
      'choose_from_most_used'      => __('Choose from the most used', 'vietis'),
      'popular_items'              => __('Popular Items', 'vietis'),
      'search_items'               => __('Search Items', 'vietis'),
      'not_found'                  => __('Not Found', 'vietis'),
      'no_terms'                   => __('No items', 'vietis'),
      'items_list'                 => __('Items list', 'vietis'),
      'items_list_navigation'      => __('Items list navigation', 'vietis'),
    );
    $args = array(
      'labels'                     => $labels,
      'hierarchical'               => true,
      'public'                     => true,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_CATEGORY_TECHNOLOGY, [POST_TYPE_TECHNOLOGY], $args);

    $labels = array(
      'name'                       => _x('Technology Tags', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Tags', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Tags', 'vietis'),
      'all_items'                  => __('All Items', 'vietis'),
      'parent_item'                => __('Parent Item', 'vietis'),
      'parent_item_colon'          => __('Parent Item:', 'vietis'),
      'new_item_name'              => __('New Item Name', 'vietis'),
      'add_new_item'               => __('Add New Item', 'vietis'),
      'edit_item'                  => __('Edit Item', 'vietis'),
      'update_item'                => __('Update Item', 'vietis'),
      'view_item'                  => __('View Item', 'vietis'),
      'separate_items_with_commas' => __('Separate items with commas', 'vietis'),
      'add_or_remove_items'        => __('Add or remove items', 'vietis'),
      'choose_from_most_used'      => __('Choose from the most used', 'vietis'),
      'popular_items'              => __('Popular Items', 'vietis'),
      'search_items'               => __('Search Items', 'vietis'),
      'not_found'                  => __('Not Found', 'vietis'),
      'no_terms'                   => __('No items', 'vietis'),
      'items_list'                 => __('Items list', 'vietis'),
      'items_list_navigation'      => __('Items list navigation', 'vietis'),
    );
    $args = array(
      'labels'                     => $labels,
      'hierarchical'               => false,
      'public'                     => true,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_TAG_TECHNOLOGY, [POST_TYPE_TECHNOLOGY], $args);
  }
}

new class_register_post_type_technology();
