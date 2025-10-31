
/**
 * check empty Array or Object
 */
export function isEmpty(value) {
  if (Array.isArray(value)) {
    return value.length === 0;
  } else if (value && typeof value === "object") {
    return Object.keys(value).length === 0;
  }
  return false;
}

/**
 * set default attribute
 */
export function setDefaultAttributes({attributes, setAttributes, dataDefault}) {
  let isUpdate = false;
  Object.entries(attributes).some(([key, value]) => {
    if (!isEmpty(value)) {
      isUpdate = true;
      return true;
    }
  });
  if (!isUpdate) setAttributes(dataDefault);
}

/**
 * process image url
 */
export const processImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http')) {
    return url.replace(variables.RESOURCE_HOST, '');
  }
  return url;
};

export const getFullImageUrl = (url) => {
  if (!url) return '';
  if (url.startsWith('http')) {
    return url;
  }
  return variables.RESOURCE_HOST + url;
}; 