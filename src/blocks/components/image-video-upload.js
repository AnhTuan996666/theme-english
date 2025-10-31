import { MediaUpload } from "@wordpress/block-editor";

import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";

import { arrayMoveImmutable } from "array-move";

export function ImageVideoSingle({
  value = null,
  allowedTypes = ["image", "video"],
  onDelete,
  onConfig,
  onChange,
  setAttributes,
  positionAction = "center-top",
}) {

  const handlerCheckAllowedTypes = function(media, value) {
    if (allowedTypes.includes(media?.type)) {
      onChange(media, value);
      return false;
    }
    alert("The uploaded file is invalid.");
    return false;
  }

  return (
    <MediaUpload
      onSelect={(media) => handlerCheckAllowedTypes(media, value)}
      multiple={false}
      gallery={false}
      allowedTypes={allowedTypes}
      value={value?.id}
      render={({ open }) => (
        <>
          {value?.url && (
            <>
              {value?.type === "image" && (
                <>
                  <img src={value?.url} className="image-video-single-img" />
                  <div className={"image-video-single-control " + positionAction}>
                    <div class="btn-group btn-group-sm" role="group">
                      <button
                          type="button"
                          className="btn btn-primary change"
                          title="Change"
                          onClick={open}
                      >
                        <span className="dashicons dashicons-edit"></span>
                      </button>
                      {onConfig && (
                        <button
                          type="button"
                          className="btn btn-info config"
                          title="Config"
                          onClick={() => onConfig(value)}
                        >
                          <span class="dashicons dashicons-admin-generic"></span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-danger delete"
                        title="Delete"
                        onClick={() => onDelete(value)}
                      >
                        <span class="dashicons dashicons-no-alt"></span>
                      </button>
                    </div>
                  </div>
                </>
              )}
              {value?.type === "video" && (
                <div className="image-video-single-video">
                  <div className="video">
                    <video width="400" controls autoPlay={false}>
                      <source src={value?.url} type={value?.mime}/>
                    </video>
                  </div>
                  <div class="btn-group btn-group-sm" role="group">
                    {onConfig && (
                        <button
                            type="button"
                            className="btn btn-info config"
                            title="Config"
                            onClick={() => onConfig(value)}
                        >
                          <span class="dashicons dashicons-admin-generic"></span>
                        </button>
                    )}
                    <button
                      type="button"
                      className="btn btn-danger delete"
                      title="Delete"
                      onClick={() => onDelete(value)}
                    >
                      <span class="dashicons dashicons-no-alt"></span>
                    </button>
                  </div>
                </div>
              )}
            </>
          )}

          {!value?.url && (
            <>
              <div className="image-video-single-add" onClick={open}>
                <button class="add">
                  {JSON.stringify(allowedTypes) == JSON.stringify(['video'])
                      ?
                      <span className="dashicons dashicons-format-video"></span>
                      :
                      <span className="dashicons dashicons-format-image"></span>
                  }
                </button>
              </div>
            </>
          )}
        </>
      )}
    />
  );
}

export function ImageVideoSelect({
  multiple = false,
  items = null,
  allowedTypes = ["image", "video"],
  onDelete,
  onAdd,
  onConfig,
  onChange,
  setAttributes,
}) {
  const DragHandle = sortableHandle(() => (
    <button type="button" className="btn btn-light btn-sm sort" title="Sắp xếp">
      <span class="dashicons dashicons-move"></span>
    </button>
  ));

  const SortableItem = SortableElement(
    ({ item, id, allowedTypes, onDelete, onConfig, onChange }) => {
      return (
        <MediaUpload
          onSelect={(media) => onChange(media, item, id)}
          multiple={false}
          gallery={false}
          allowedTypes={allowedTypes}
          value={item?.id}
          render={({ open }) => (
            <div className="col-3 item" key={id}>
              {item?.type === "image" && <img src={item?.url} />}
              {item?.type === "video" && (
                <div className="video">
                  <span class="dashicons dashicons-media-video"></span>
                </div>
              )}
              <div className="fs-6 name">
                <span>{item?.filename}</span>
              </div>
              <DragHandle />
              <div
                class="btn-group btn-group-sm"
                role="group"
                aria-label="Basic example"
              >
                <button
                  type="button"
                  className="btn btn-primary change"
                  title="Change"
                  onClick={open}
                >
                  <span class="dashicons dashicons-edit"></span>
                </button>
                {onConfig && (
                  <button
                    type="button"
                    className="btn btn-info config"
                    title="Config"
                    onClick={() => onConfig(item, id)}
                  >
                    <span class="dashicons dashicons-admin-generic"></span>
                  </button>
                )}
                <button
                  type="button"
                  className="btn btn-danger delete"
                  title="Delete"
                  onClick={() => onDelete(item, id)}
                >
                  <span class="dashicons dashicons-no-alt"></span>
                </button>
              </div>
            </div>
          )}
        />
      );
    }
  );

  const SortableList = SortableContainer(
    ({
      multiple,
      items,
      allowedTypes,
      onDelete,
      onAdd,
      onConfig,
      onChange,
    }) => {
      return (
        <div className="wrapper-item row">
          {multiple &&
            items &&
            items?.length > 0 &&
            items.map((item, index) => {
              return (
                <>
                  <SortableItem
                    key={`item-${index}`}
                    index={index}
                    item={item}
                    id={index}
                    allowedTypes={allowedTypes}
                    onDelete={onDelete}
                    onConfig={onConfig}
                    onChange={onChange}
                  />
                </>
              );
            })}

          {!multiple && items && (
            <MediaUpload
              onSelect={(media) => onChange(media, items)}
              multiple={false}
              gallery={false}
              allowedTypes={allowedTypes}
              value={items?.id}
              render={({ open }) => (
                <>
                  <div className="col-12 item">
                    {items?.type === "image" && <img src={items?.url} />}
                    {items?.type === "video" && (
                      // <video width="400" controls>
                      //   <source src={items?.url} type={items?.mime} />
                      // </video>
                      <div className="video">
                        <span class="dashicons dashicons-media-video"></span>
                      </div>
                    )}
                    <div className="fs-6 name">
                      <span>{items?.filename}</span>
                    </div>
                    <div
                      class="btn-group btn-group-sm"
                      role="group"
                      aria-label="Basic example"
                    >
                      <button
                        type="button"
                        className="btn btn-primary change"
                        title="Change"
                        onClick={open}
                      >
                        <span class="dashicons dashicons-edit"></span>
                      </button>
                      {onConfig && (
                        <button
                          type="button"
                          className="btn btn-info config"
                          title="Config"
                          onClick={() => onConfig(items)}
                        >
                          <span class="dashicons dashicons-admin-generic"></span>
                        </button>
                      )}
                      <button
                        type="button"
                        className="btn btn-danger delete"
                        title="Delete"
                        onClick={() => onDelete(items)}
                      >
                        <span class="dashicons dashicons-no-alt"></span>
                      </button>
                    </div>
                  </div>
                </>
              )}
            />
          )}

          {(multiple || (!multiple && !items)) && (
            <MediaUpload
              onSelect={onAdd}
              multiple={multiple}
              allowedTypes={allowedTypes}
              gallery={false}
              render={({ open }) => (
                <div
                  className={"col-" + (multiple ? "3" : "12") + " item add"}
                  onClick={open}
                >
                  <button>
                    <span class="dashicons dashicons-plus-alt"></span>
                  </button>
                </div>
              )}
            />
          )}
        </div>
      );
    }
  );

  const handlerOnSortEnd = ({ oldIndex, newIndex }) => {
    if (!multiple) return;
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex),
    });
  };

  return (
    <>
      <SortableList
        onSortEnd={handlerOnSortEnd}
        axis="xy"
        helperClass="image-video-list-item__dragging"
        // hideSortableGhost={true}
        lockOffset={["100%"]}
        useDragHandle
        multiple={multiple}
        items={items}
        allowedTypes={allowedTypes}
        onDelete={onDelete}
        onAdd={onAdd}
        onConfig={onConfig}
        onChange={onChange}
      />
    </>
  );
}
