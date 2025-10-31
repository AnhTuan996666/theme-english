import { MediaUpload, RichText } from "@wordpress/block-editor";
import { useState } from "react";
import { BaseLinkControl } from "../../components/control";

import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";

import { arrayMoveImmutable } from "array-move";
import { InspectorControls } from "@wordpress/block-editor";
import { PanelBody, TextControl, TextareaControl } from "@wordpress/components";

export function SolutionCard({
  items = [],
  onChange,
  onDelete,
  onAdd,
  onConfig,
  setAttributes,
  maxItems = 3,
  allowedTypes,
}) {
  const [selectedItem, setSelectedItem] = useState(null);
  const [selectedItemIndex, setSelectedItemIndex] = useState(null);

  const DragHandle = sortableHandle(() => (
    <button type="button" className="btn btn-light btn-sm" title="Sort">
      <span class="dashicons dashicons-move"></span>
    </button>
  ));

  const SortableItem = SortableElement(
    ({ item, id, allowedTypes, onDelete, onConfig, onChange }) => {
      return (
        <div class="col col-12 col-md-6 col-lg-4">
          <div className="solution-item">
            <div className={`item-wrapper ${selectedItemIndex === id ? 'show' : ''}`} >
              <div class="solution-item__controls btn-group btn-group-sm" role="group">
                <DragHandle />
                <MediaUpload
                  onSelect={(media) => {
                    const newItems = [...items];
                    newItems[id] = {
                      ...item,
                      url: media.url,
                      id: media.id
                    };
                    setAttributes({items: newItems});
                    onChange(media, item, id);
                  }}
                  multiple={true}
                  allowedTypes={allowedTypes}
                  gallery={false}
                  value={item?.id}
                  render={({ open }) => (
                    <button
                      type="button"
                      className="btn btn-info btn-modify"
                      title="Change Image"
                      onClick={open}
                    >
                      <span class="dashicons dashicons-format-image"></span>
                    </button>
                  )}
                />
                <button
                  type="button"
                  className={`btn btn-modify ${selectedItemIndex === id ? 'btn-success' : 'btn-primary'}`}
                  title="Edit Content"
                  onClick={() => {
                    if (selectedItemIndex === id) {
                      setSelectedItem(null);
                      setSelectedItemIndex(null);
                    } else {
                      setSelectedItem(item);
                      setSelectedItemIndex(id);
                    }
                  }}
                >
                  <span class={`dashicons ${selectedItemIndex === id ? 'dashicons-saved' : 'dashicons-edit'}`}></span>
                </button>
                
                <button
                  type="button"
                  className="btn btn-danger btn-modify delete"
                  title="Delete"
                  onClick={() => onDelete(item, id)}
                >
                  <span class="dashicons dashicons-trash"></span>
                </button>
              </div>
            
              <div className="image">
                <img src={item.url} alt={item.alt || ''} />
              </div>
              <div className="solution-content">
                <RichText.Content
                  tagName="div"
                  className="title"
                  value={item.title}
                />
                <RichText.Content
                  tagName="div"
                  className="description"
                  value={item.description}
                />
                <div className="btn-readmore">
                  <a 
                    href={item.link?.url} 
                    target={item.link?.isOpenInNewTab ? '_blank' : '_self'}
                    rel={item.link?.isOpenInNewTab ? 'noopener noreferrer' : undefined}
                  >
                    <span class="txt me-2">Read more</span>
                    <img src={variables.RESOURCE_HOST + '/assets/img/web/svg/ico_link_btn.svg'} alt="" />
                  </a>
                  {selectedItemIndex === id && (
                    <BaseLinkControl
                      value={item.link}
                      onChange={(value) => {
                        const newItems = [...items];
                        newItems[id] = {
                          ...item,
                          link: {...value}
                        };
                        setAttributes({items: newItems});
                        setSelectedItem(newItems[id]);
                      }}
                    />
                  )}
                </div>
              </div>
            </div>
          </div>
        </div>
      );
    }
  );

  const SortableList = SortableContainer(
    ({
      items,
      allowedTypes,
      onDelete,
      onAdd,
      onConfig,
      onChange,
    }) => {
      return (
        <div className="solution-list row wrapper-item">
          {
            items &&
            items?.length > 0 &&
            items.map((item, index) => {
              return (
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
              );
            })}

          {(items.length < maxItems) && (
            <MediaUpload
              onSelect={onAdd}
              multiple={true}
              allowedTypes={allowedTypes}
              gallery={false}
              render={({ open }) => (
                <div
                  className={"solution-item solution-item--add col col-12 col-md-6 col-lg-4"}
                  onClick={open}
                >
                  <div className="item-wrapper">
                    <button>
                      <span class="dashicons dashicons-plus-alt"></span>
                    </button>
                  </div>
                </div>
              )}
            />
          )}
        </div>
      );
    }
  );

  const handlerOnSortEnd = ({ oldIndex, newIndex }) => {
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex),
    });
  };

  const BlockControls = () => {
    if (!selectedItem) return null;

    const [tempItem, setTempItem] = useState(selectedItem);

    return (
      <InspectorControls>
        <PanelBody title="Solution Item Settings">
          <div className="components-base-control">
            <label className="components-base-control__label">Title</label>
            <RichText
              value={tempItem.title}
              onChange={(value) => {
                setTempItem({
                  ...tempItem,
                  title: value
                });
              }}
              placeholder="Enter title..."
            />
          </div>

          <div className="components-base-control">
            <label className="components-base-control__label">Description</label>
            <RichText
              value={tempItem.description}
              onChange={(value) => {
                setTempItem({
                  ...tempItem,
                  description: value
                });
              }}
              placeholder="Enter description..."
            />
          </div>

          <BaseLinkControl
            value={tempItem.link}
            onChange={(value) => {
              setTempItem({
                ...tempItem,
                link: {...value}
              });
            }}
          />

          <div style={{ marginTop: '20px', textAlign: 'right' }}>
            <button
              type="button"
              className="components-button is-secondary"
              onClick={() => {
                setSelectedItem(null);
                setSelectedItemIndex(null);
              }}
              style={{ marginRight: '8px' }}
            >
              Cancel
            </button>
            <button
              type="button"
              className="components-button is-primary"
              onClick={() => {
                const newItems = [...items];
                newItems[selectedItemIndex] = tempItem;
                setAttributes({items: newItems});
                setSelectedItem(null);
                setSelectedItemIndex(null);
              }}
            >
              <span className="dashicons dashicons-saved" style={{ marginRight: '5px' }}></span>
              Save Changes
            </button>
          </div>
        </PanelBody>
      </InspectorControls>
    );
  };

  return (
    <>
      <BlockControls />
      <SortableList
        onSortEnd={handlerOnSortEnd}
        axis="xy"
        helperClass="solution-item__dragging"                                               
        useDragHandle
        items={items}
        onDelete={onDelete}
        onAdd={onAdd}
        onConfig={onConfig}
        onChange={onChange}
      />
    </>
  );
}
