import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { setDefaultAttributes } from "../../helpers/functions";
import { ImageVideoSelect } from "../../components/image-video-upload";
import { PanelBody } from "@wordpress/components";


const dataDefault = {
  title_001: '<strong>See How</strong>',
  title_002: '<strong>V-Collab Transforms Teamwork and Productivity with AI</strong>',
};

const powersDefault = [
  {
    icon: variables.RESOURCE_HOST + '/assets/img/web/block/product/kaiva/ico-power-001.svg',
    example: 'V-Collab helps teams save time, reduce inefficiencies, and improve productivity—all in one AI-powered platform',
    notGoods: {
      title: '<strong>Without V-Collab </strong>',
      items: [
        'Scattered emails & chats',
        'Lost documents & hard-to-find files',
        'Repetitive tasks & manual tracking',
        'Time-consuming meetings with no clear action items',
        'No visibility into team productivity',
      ]
    },
    goods: {
      title: '<strong>With V-Collab</strong>',
      items: [
        'AI-powered unified workspace',
        'AI-curated knowledge repository',
        'Smart task automation',
        'AI-generated meeting summaries & action plans',
        ' AI-powered performance insights & reports'
      ]
    },
  },
];

const itemsDefault = [
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/product-transforms/img-001.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/product-transforms/img-002.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/product-transforms/img-003.png',
    type: "image",
  },
];

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;
  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title="Block configuration" initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>
    </>
  );
};

const ComparisonBlock = ({ title, items, icon, type, index, updateItems, setAttributes, attributes }) => {
  const isGood = type === 'good';

  const addNewItem = () => {
    const newPowers = [...attributes.powers];
    const itemsList = isGood ? newPowers[index].goods.items : newPowers[index].notGoods.items;
    itemsList.push('New item');
    setAttributes({ powers: newPowers });
  };

  const removeItem = (itemIndex) => {
    const newPowers = [...attributes.powers];
    const itemsList = isGood ? newPowers[index].goods.items : newPowers[index].notGoods.items;
    itemsList.splice(itemIndex, 1);
    setAttributes({ powers: newPowers });
  };

  return (
    <div className={`${isGood ? 'good-block' : 'not-good-block'}`}>
      <div className="comparison-header">
        <span className="icon">
          <img src={icon} alt={isGood ? 'ai-powered' : 'traditional'} />
        </span>
        <RichText
          tagName="h4"
          value={title}
          onChange={(value) => {
            const newPowers = [...attributes.powers];
            newPowers[index][isGood ? 'goods' : 'notGoods'].title = value;
            setAttributes({ powers: newPowers });
          }}
        />
      </div>
      <div className="block-content">
        {items.map((item, itemIndex) => (
          <div className="item" key={itemIndex}>
            <span className="item-icon">
              <img 
                src={variables.RESOURCE_HOST + `/assets/img/web/block/product/kaiva/ico-${isGood ? 'happy' : 'donot'}.svg`}
                alt={isGood ? 'check' : 'minus'} 
              />
            </span>
            <RichText
              tagName="span"
              className="text"
              value={item}
              onChange={(value) => updateItems(index, itemIndex, value)}
            />
            <button 
              className="remove-item"
              onClick={() => removeItem(itemIndex)}
              aria-label={__("Remove item", "vietis")}
            >
              <span className="dashicons dashicons-no-alt"></span>
            </button>
          </div>
        ))}

        <button 
          className="add-item-button"
          onClick={addNewItem}
        >
          <span className="dashicons dashicons-plus-alt2"></span>
          {__("Add new item", "vietis")}
        </button>
      </div>
    </div>
  );
};

const ComparisonBlocks = ({ power, index, updateNotGoodItems, updateGoodItems, setAttributes, attributes }) => {
  return (
    <div className="comparison-blocks comparison-blocks-admin">
      <ComparisonBlock
        title={power.notGoods.title}
        items={power.notGoods.items}
        icon={variables.RESOURCE_HOST + '/assets/img/web/block/product-transforms/icon-002.svg'}
        type="notGood"
        index={index}
        updateItems={updateNotGoodItems}
        setAttributes={setAttributes}
        attributes={attributes}
      />

      <div className="img">
          <ImageVideoSelect
              multiple={true}
              items={attributes?.items || []}
              allowedTypes={["image"]}
              onChange={(media, item, index) => {
                let value = {
                  ...item,
                  id: media?.id,
                  url: media?.url,
                  alt: media?.title,
                  type: media?.type,
                  filename: media?.filename,
                  mime: media?.mime,
                };
                const newItems = [...attributes?.items];
                newItems[index] = value;
                setAttributes({ items: newItems });
              }}
              onAdd={(media) => {
                let values = [];
                media.map((item) => {
                  let value = {
                    id: item?.id,
                    url: item?.url,
                    alt: item?.title,
                    type: item?.type,
                    filename: item?.filename,
                    mime: item?.mime,
                  };
                  values.push(value);
                });
                let newItems = [...attributes?.items, ...values];
                setAttributes({ items: newItems });
              }}
              onDelete={(item, index) => {
                const newItems = attributes?.items.filter(
                  (item, i) => i != index
                );
                setAttributes({ items: newItems });
              }}
              setAttributes={setAttributes}
            />
      </div>

      <ComparisonBlock
        title={power.goods.title}
        items={power.goods.items}
        icon={variables.RESOURCE_HOST + '/assets/img/web/block/product-transforms/icon-001.svg'}
        type="good"
        index={index}
        updateItems={updateGoodItems}
        setAttributes={setAttributes}
        attributes={attributes}
      />
    </div>
  );
};

const PowerTabContent = ({ power, index, setAttributes, attributes, updateNotGoodItems, updateGoodItems }) => {
  return (
    <div
      className={`tab-pane fade ${(index === 0) ? 'show active' : ''}`}
      id={`tab-${index}`}
      role="tabpanel"
    >
      <div className="power-content">
        <h3 className="content-title">
          <RichText
            value={power.title}
            onChange={(value) => {
              const newPowers = [...attributes.powers];
              newPowers[index].title = value;
              setAttributes({ powers: newPowers });
            }}
          />
        </h3>

        <div className="row">
          <div className={`col col-12`}>
            <ComparisonBlocks 
              power={power}
              index={index}
              updateNotGoodItems={updateNotGoodItems}
              updateGoodItems={updateGoodItems}
              setAttributes={setAttributes}
              attributes={attributes}
            />
          </div>
        </div>

        {power.example && (
          <div className="example">
            <RichText
              tagName="div"
              value={power.example}
              onChange={(value) => {
                const newPowers = [...attributes.powers];
                newPowers[index].example = value;
                setAttributes({ powers: newPowers });
              }}
            />
          </div>
        )}
      </div>
    </div>
  );
};

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;


  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });

  const updateNotGoodItems = (index, itemIndex, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index].notGoods.items[itemIndex] = value;
    setAttributes({ powers: newPowers });
  };

  const updateGoodItems = (index, itemIndex, value) => {
    const newPowers = [...attributes.powers];
    newPowers[index].goods.items[itemIndex] = value;
    setAttributes({ powers: newPowers });
  };


  return (
    <Fragment>
      <div className="block block-product-transforms" style={blockData?.block}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="title">
            <RichText
              tagName="div"
              className="ttl_001 fs-0"
              data-aos="fade-up"
              data-aos-duration="400"
              value={attributes?.data?.title_001 || ''}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title_001: value } });
              }}
            />
            <RichText
              tagName="div"
              className="ttl_002 fs-0"
              data-aos="fade-up"
              data-aos-duration="400"
              value={attributes?.data?.title_002 || ''}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title_002: value } });
              }}
            />
          </div>

          <div className="product-transforms-tabs">
            <div className="tab-content">
              {attributes?.powers?.map((power, index) => (
                <PowerTabContent
                  key={index}
                  power={power}
                  index={index}
                  setAttributes={setAttributes}
                  attributes={attributes}
                  updateNotGoodItems={updateNotGoodItems}
                  updateGoodItems={updateGoodItems}
                />
              ))}
            </div>
          </div>
        </div>
      </div>
    </Fragment>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    setDefaultAttributes({
      attributes,
      setAttributes,
      dataDefault: {
        data: dataDefault,
        powers: powersDefault,
        items: itemsDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props} />
    </div>
  );
}