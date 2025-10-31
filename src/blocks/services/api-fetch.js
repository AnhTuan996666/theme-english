import apiFetch from "@wordpress/api-fetch";
import { addQueryArgs } from "@wordpress/url";
import axios from "axios";

export async function axiosFetch(data = {}) {
  return await axios({
    url: variables.URL_AJAX,
    method: "POST",
    credentials: "same-origin",
    headers: {
      "Content-Type": "application/json",
    },
    data: data,
  });
}

export async function apiFetchRoot(config = {}, queryParams = {}) {
  config.path = addQueryArgs(config.path, queryParams);
  if (!config.method) config.method = "GET";
  return await apiFetch(config);
}
