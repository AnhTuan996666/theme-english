<?php

class NumberHelper
{

  /**
   * The current default locale.
   *
   * @var string
   */
  protected static $locale = 'en';

  /**
   * Format the given number according to the current locale.
   *
   * @param   $number
   * @param  int|null  $precision
   * @param  int|null  $maxPrecision
   * @param  string|null  $locale
   * @return string|false
   */
  public static function format($number, $precision = null, $maxPrecision = null, $locale = null)
  {
    static::ensureIntlExtensionIsInstalled();

    $formatter = new NumberFormatter($locale ?? static::$locale, NumberFormatter::DECIMAL);

    if (!is_null($maxPrecision)) {
      $formatter->setAttribute(NumberFormatter::MAX_FRACTION_DIGITS, $maxPrecision);
    } elseif (!is_null($precision)) {
      $formatter->setAttribute(NumberFormatter::FRACTION_DIGITS, $precision);
    }

    return $formatter->format($number);
  }

  /**
   * Spell out the given number in the given locale.
   *
   * @param   $number
   * @param  string|null  $locale
   * @param  int|null  $after
   * @param  int|null  $until
   * @return string
   */
  public static function spell($number, $locale = null, $after = null, $until = null)
  {
    static::ensureIntlExtensionIsInstalled();

    if (!is_null($after) && $number <= $after) {
      return static::format($number, $locale);
    }

    if (!is_null($until) && $number >= $until) {
      return static::format($number, $locale);
    }

    $formatter = new NumberFormatter($locale ?? static::$locale, NumberFormatter::SPELLOUT);

    return $formatter->format($number);
  }

  /**
   * Convert the given number to ordinal form.
   *
   * @param   $number
   * @param  string|null  $locale
   * @return string
   */
  public static function ordinal($number, $locale = null)
  {
    static::ensureIntlExtensionIsInstalled();

    $formatter = new NumberFormatter($locale ?? static::$locale, NumberFormatter::ORDINAL);

    return $formatter->format($number);
  }

  /**
   * Convert the given number to its percentage equivalent.
   *
   * @param   $number
   * @param  int  $precision
   * @param  int|null  $maxPrecision
   * @param  string|null  $locale
   * @return string|false
   */
  public static function percentage($number, int $precision = 0, $maxPrecision = null, $locale = null)
  {
    static::ensureIntlExtensionIsInstalled();

    $formatter = new NumberFormatter($locale ?? static::$locale, NumberFormatter::PERCENT);

    if (!is_null($maxPrecision)) {
      $formatter->setAttribute(NumberFormatter::MAX_FRACTION_DIGITS, $maxPrecision);
    } else {
      $formatter->setAttribute(NumberFormatter::FRACTION_DIGITS, $precision);
    }

    return $formatter->format($number / 100);
  }

  /**
   * Convert the given number to its currency equivalent.
   *
   * @param   $number
   * @param  string  $in
   * @param  string|null  $locale
   * @return string|false
   */
  public static function currency($number, string $in = 'USD', $locale = null)
  {
    static::ensureIntlExtensionIsInstalled();

    $formatter = new NumberFormatter($locale ?? static::$locale, NumberFormatter::CURRENCY);

    return $formatter->formatCurrency($number, $in);
  }

  /**
   * Convert the given number to its file size equivalent.
   *
   * @param   $bytes
   * @param  int  $precision
   * @param  int|null  $maxPrecision
   * @return string
   */
  public static function fileSize($bytes, $precision = 0, $maxPrecision = null)
  {
    $units = ['B', 'KB', 'MB', 'GB', 'TB', 'PB', 'EB', 'ZB', 'YB'];

    for ($i = 0; ($bytes / 1024) > 0.9 && ($i < count($units) - 1); $i++) {
      $bytes /= 1024;
    }

    return sprintf('%s %s', static::format($bytes, $precision, $maxPrecision), $units[$i]);
  }

  /**
   * Convert the number to its human-readable equivalent.
   *
   * @param   $number
   * @param  int  $precision
   * @param  int|null  $maxPrecision
   * @return bool|string
   */
  public static function abbreviate($number, $precision = 0, $maxPrecision = null)
  {
    return static::forHumans($number, $precision, $maxPrecision, true);
  }

  /**
   * Convert the number to its human-readable equivalent.
   *
   * @param   $number
   * @param  int  $precision
   * @param  int|null  $maxPrecision
   * @param  bool  $abbreviate
   * @return bool|string
   */
  public static function forHumans($number, $precision = 0, $maxPrecision = null, $abbreviate = false)
  {
    return static::summarize($number, $precision, $maxPrecision, $abbreviate ? [
      3 => 'K',
      6 => 'M',
      9 => 'B',
      12 => 'T',
      15 => 'Q',
    ] : [
      3 => ' thousand',
      6 => ' million',
      9 => ' billion',
      12 => ' trillion',
      15 => ' quadrillion',
    ]);
  }

  /**
   * Convert the number to its human-readable equivalent.
   *
   * @param   $number
   * @param  int  $precision
   * @param  int|null  $maxPrecision
   * @param  array  $units
   * @return string|false
   */
  protected static function summarize($number, $precision = 0, $maxPrecision = null, $units = [])
  {
    if (empty($units)) {
      $units = [
        3 => 'K',
        6 => 'M',
        9 => 'B',
        12 => 'T',
        15 => 'Q',
      ];
    }

    switch (true) {
      case floatval($number) === 0.0:
        return $precision > 0 ? static::format(0, $precision, $maxPrecision) : '0';
      case $number < 0:
        return sprintf('-%s', static::summarize(abs($number), $precision, $maxPrecision, $units));
      case $number >= 1e15:
        return sprintf('%s' . end($units), static::summarize($number / 1e15, $precision, $maxPrecision, $units));
    }

    $numberExponent = floor(log10($number));
    $displayExponent = $numberExponent - ($numberExponent % 3);
    $number /= pow(10, $displayExponent);

    return trim(sprintf('%s%s', static::format($number, $precision, $maxPrecision), $units[$displayExponent] ?? ''));
  }

  /**
   * Clamp the given number between the given minimum and maximum.
   *
   * @param   $number
   * @param   $min
   * @param   $max
   * @return int|float
   */
  public static function clamp($number, $min, $max)
  {
    return min(max($number, $min), $max);
  }

  /**
   * Set the default locale.
   *
   * @param  string  $locale
   * @return void
   */
  public static function useLocale(string $locale)
  {
    static::$locale = $locale;
  }

  /**
   * Ensure the "intl" PHP extension is installed.
   *
   * @return void
   */
  protected static function ensureIntlExtensionIsInstalled()
  {
    if (!extension_loaded('intl')) {
      $method = debug_backtrace(DEBUG_BACKTRACE_IGNORE_ARGS, 2)[1]['function'];

      throw new RuntimeException('The "intl" PHP extension is required to use the [' . $method . '] method.');
    }
  }
}
