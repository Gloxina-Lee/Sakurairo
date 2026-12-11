<?php if ( ! defined( 'ABSPATH' ) ) { die; } // Cannot access directly.
/**
 *
 * Field: code_editor
 *
 * @since 1.0.0
 * @version 1.0.0
 *
 */
if ( ! class_exists( 'CSF_Field_code_editor' ) ) {
  class CSF_Field_code_editor extends CSF_Fields {

    public function __construct( $field, $value = '', $unique = '', $where = '', $parent = '' ) {
      parent::__construct( $field, $value, $unique, $where, $parent );
    }

    public function render() {

      $default_settings = array(
        'tabSize'       => 2,
        'lineNumbers'   => true,
        'theme'         => 'default',
        'mode'          => 'htmlmixed',
      );

      $settings = ( ! empty( $this->field['settings'] ) ) ? $this->field['settings'] : array();
      $settings = wp_parse_args( $settings, $default_settings );

      echo $this->field_before();
      echo '<textarea name="'. esc_attr( $this->field_name() ) .'"'. $this->field_attributes() .' data-editor="'. esc_attr( json_encode( $settings ) ) .'">'. $this->value .'</textarea>';
      echo $this->field_after();

    }

    public function enqueue() {

      $page = ( ! empty( $_GET[ 'page' ] ) ) ? sanitize_text_field( wp_unslash( $_GET[ 'page' ] ) ) : '';

      // Do not loads CodeMirror in revslider page.
      if ( in_array( $page, array( 'revslider' ) ) ) { return; }

      // 使用 WordPress 内置 wp-codemirror（已打包 htmlmixed/css/js/xml 等模式，无需外部 CDN）
      if ( ! wp_script_is( 'wp-codemirror' ) ) {
        wp_enqueue_script( 'wp-codemirror' );
        wp_add_inline_script(
          'wp-codemirror',
          'if (window.wp && window.wp.CodeMirror) { window.CodeMirror = window.CodeMirror || window.wp.CodeMirror; window.CodeMirror.autoLoadMode = function () {}; }',
          'after'
        );
      }

      if ( ! wp_style_is( 'wp-codemirror' ) ) {
        wp_enqueue_style( 'wp-codemirror' );
      }

    }

  }
}
