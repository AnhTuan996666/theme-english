import { apiFetchRoot } from "./api-fetch";

export async function getCategories(config = {}) {
  const response = await apiFetchRoot(config);
  return response;
}

export async function getListCategories(config = {}) {
  const response = await getCategories(config);
  if (response.length === 0) return [];
  let data = [];
  response.forEach((item) => {
    data.push({
      value: item.id,
      label: item.name,
    });
  });
  return data;
}
