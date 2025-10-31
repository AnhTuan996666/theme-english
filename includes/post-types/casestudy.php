<?php

class class_register_post_type_case_study
{
  public function __construct()
  {
    add_action('init', [$this, 'register'], 0);
    add_action('init', [$this, 'register_taxonomy'], 0);
  }

  public function register()
  {
    $labels = [
      'name'                  => _x('Case Study', 'Post Type General Name', 'vietis'),
      'singular_name'         => _x('Case Study', 'Post Type Singular Name', 'vietis'),
      'menu_name'             => __('Case Study', 'vietis'),
      'name_admin_bar'        => __('Case Study', 'vietis'),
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
      'label'                 => __('Case Study', 'vietis'),
      'description'           => __('Case Study', 'vietis'),
      'labels'                => $labels,
      'supports'              => ['title', 'editor', 'thumbnail'],
      'taxonomies'            => [TAXONOMY_TAG_CASE_STUDY, TAXONOMY_CATEGORY_CASE_STUDY],
      'hierarchical'          => false,
      'public'                => true,
      'show_ui'               => true,
      'show_in_menu'          => true,
      'menu_position'         => 5,
      'menu_icon'             => 'dashicons-welcome-widgets-menus',
      'show_in_admin_bar'     => true,
      'show_in_nav_menus'     => true,
      'can_export'            => true,
      'has_archive'           => false,
      'exclude_from_search'   => true,
      'publicly_queryable'    => true,
      'rewrite'               => true,
      'capability_type'       => 'page',
      'show_in_rest'          => true,
      'rewrite'               => ['slug' => 'case-study', 'with_front' => false],
    ];

    register_post_type(POST_TYPE_CASE_STUDY, $args);
  }

  public function register_taxonomy ()
  {
    $labels = array(
      'name'                       => _x('Case Study Category', 'Taxonomy General Name', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_CATEGORY_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);

    $labels = array(
      'name'                       => _x('Case Study Tags', 'Taxonomy General Name', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_TAG_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);

    $labels = array(
      'name'                       => _x('Case Study Technologies', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Technologies', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Technologies', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true
    );
    register_taxonomy(TAXONOMY_TECHNOLOGY_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);

    $labels = array(
      'name'                       => _x('Case Study Scopes', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Scopes', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Scopes', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_SCOPE_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);

    $labels = array(
      'name'                       => _x('Case Study Platforms', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Platforms', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Platforms', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_WORK_PLATFORM_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);

    $labels = array(
      'name'                       => _x('Case Study Locations', 'Taxonomy General Name', 'vietis'),
      'singular_name'              => _x('Locations', 'Taxonomy Singular Name', 'vietis'),
      'menu_name'                  => __('Locations', 'vietis'),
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
      'public'                     => false,
      'show_ui'                    => true,
      'show_admin_column'          => true,
      'show_in_menu'               => true,
      'show_in_nav_menus'          => true,
      'show_in_quick_edit'         => true,
      'show_tagcloud'              => false,
      'show_in_rest'               => true,
    );
    register_taxonomy(TAXONOMY_WORK_LOCATION_CASE_STUDY, [POST_TYPE_CASE_STUDY], $args);
  }
}

new class_register_post_type_case_study();
