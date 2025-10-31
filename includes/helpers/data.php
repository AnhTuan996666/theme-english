<?php

class DataHelper
{
  public static function get_list_phone_countries($key = null) {
    $countries = [
      ["name" => "Afghanistan", "code" => "+93", "flag" => "https://flagcdn.com/w40/af.png", "language" => "ps"],
      ["name" => "Albania", "code" => "+355", "flag" => "https://flagcdn.com/w40/al.png", "language" => "sq"],
      ["name" => "Algeria", "code" => "+213", "flag" => "https://flagcdn.com/w40/dz.png", "language" => "ar"],
      ["name" => "Andorra", "code" => "+376", "flag" => "https://flagcdn.com/w40/ad.png", "language" => "ca"],
      ["name" => "Angola", "code" => "+244", "flag" => "https://flagcdn.com/w40/ao.png", "language" => "pt"],
      ["name" => "Argentina", "code" => "+54", "flag" => "https://flagcdn.com/w40/ar.png", "language" => "es"],
      ["name" => "Armenia", "code" => "+374", "flag" => "https://flagcdn.com/w40/am.png", "language" => "hy"],
      ["name" => "Australia", "code" => "+61", "flag" => "https://flagcdn.com/w40/au.png", "language" => "en"],
      ["name" => "Austria", "code" => "+43", "flag" => "https://flagcdn.com/w40/at.png", "language" => "de"],
      ["name" => "Azerbaijan", "code" => "+994", "flag" => "https://flagcdn.com/w40/az.png", "language" => "az"],
      ["name" => "Bangladesh", "code" => "+880", "flag" => "https://flagcdn.com/w40/bd.png", "language" => "bn"],
      ["name" => "Belgium", "code" => "+32", "flag" => "https://flagcdn.com/w40/be.png", "language" => "nl"],
      ["name" => "Brazil", "code" => "+55", "flag" => "https://flagcdn.com/w40/br.png", "language" => "pt"],
      ["name" => "Canada", "code" => "+1", "flag" => "https://flagcdn.com/w40/ca.png", "language" => "en"],
      ["name" => "China", "code" => "+86", "flag" => "https://flagcdn.com/w40/cn.png", "language" => "zh"],
      ["name" => "Denmark", "code" => "+45", "flag" => "https://flagcdn.com/w40/dk.png", "language" => "da"],
      ["name" => "Egypt", "code" => "+20", "flag" => "https://flagcdn.com/w40/eg.png", "language" => "ar"],
      ["name" => "France", "code" => "+33", "flag" => "https://flagcdn.com/w40/fr.png", "language" => "fr"],
      ["name" => "Germany", "code" => "+49", "flag" => "https://flagcdn.com/w40/de.png", "language" => "de"],
      ["name" => "India", "code" => "+91", "flag" => "https://flagcdn.com/w40/in.png", "language" => "hi"],
      ["name" => "Indonesia", "code" => "+62", "flag" => "https://flagcdn.com/w40/id.png", "language" => "id"],
      ["name" => "Italy", "code" => "+39", "flag" => "https://flagcdn.com/w40/it.png", "language" => "it"],
      ["name" => "Japan", "code" => "+81", "flag" => "https://flagcdn.com/w40/jp.png", "language" => "ja"],
      ["name" => "Kazakhstan", "code" => "+7", "flag" => "https://flagcdn.com/w40/kz.png", "language" => "kk"],
      ["name" => "Malaysia", "code" => "+60", "flag" => "https://flagcdn.com/w40/my.png", "language" => "ms"],
      ["name" => "Mexico", "code" => "+52", "flag" => "https://flagcdn.com/w40/mx.png", "language" => "es"],
      ["name" => "Netherlands", "code" => "+31", "flag" => "https://flagcdn.com/w40/nl.png", "language" => "nl"],
      ["name" => "Pakistan", "code" => "+92", "flag" => "https://flagcdn.com/w40/pk.png", "language" => "ur"],
      ["name" => "Philippines", "code" => "+63", "flag" => "https://flagcdn.com/w40/ph.png", "language" => "tl"],
      ["name" => "Poland", "code" => "+48", "flag" => "https://flagcdn.com/w40/pl.png", "language" => "pl"],
      ["name" => "Portugal", "code" => "+351", "flag" => "https://flagcdn.com/w40/pt.png", "language" => "pt"],
      ["name" => "Russia", "code" => "+7", "flag" => "https://flagcdn.com/w40/ru.png", "language" => "ru"],
      ["name" => "Saudi Arabia", "code" => "+966", "flag" => "https://flagcdn.com/w40/sa.png", "language" => "ar"],
      ["name" => "South Africa", "code" => "+27", "flag" => "https://flagcdn.com/w40/za.png", "language" => "en"],
      ["name" => "South Korea", "code" => "+82", "flag" => "https://flagcdn.com/w40/kr.png", "language" => "ko"],
      ["name" => "Spain", "code" => "+34", "flag" => "https://flagcdn.com/w40/es.png", "language" => "es"],
      ["name" => "Sweden", "code" => "+46", "flag" => "https://flagcdn.com/w40/se.png", "language" => "sv"],
      ["name" => "Thailand", "code" => "+66", "flag" => "https://flagcdn.com/w40/th.png", "language" => "th"],
      ["name" => "Turkey", "code" => "+90", "flag" => "https://flagcdn.com/w40/tr.png", "language" => "tr"],
      ["name" => "Ukraine", "code" => "+380", "flag" => "https://flagcdn.com/w40/ua.png", "language" => "uk"],
      ["name" => "United Kingdom", "code" => "+44", "flag" => "https://flagcdn.com/w40/gb.png", "language" => "en"],
      ["name" => "United States", "code" => "+1", "flag" => "https://flagcdn.com/w40/us.png", "language" => "en"],
      ["name" => "Vietnam", "code" => "+84", "flag" => "https://flagcdn.com/w40/vn.png", "language" => "vi"]
    ];  
    return $countries;
  }

  public static function get_status($key = null)
  {
    $data = [];
    $data[STATUS_PENDING] = 'Chưa xử lý';
    $data[STATUS_DONE] = 'Đã xử lý';

    if ($key !== null) {
      return Arr::get($data, $key, '');
    }
    return $data;
  }

  public static function get_products($key = null)
  {
    $data = [
      "kaiva" =>__('Kaiva', 'vietis'),
      "vcollab" =>__('V-Collab', 'vietis'),
    ];

    if ($key !== null) {
      return Arr::get($data, $key, '');
    }
    return $data;
  }
}
