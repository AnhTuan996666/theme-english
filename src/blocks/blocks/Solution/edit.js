import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { SolutionCard } from "./solution-card";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";

import "./editor.scss";

const configDefault = {
  maxItems: 3,
}

const dataDefault = {
  title: '<strong>Along With Our Cutting-Edge</strong> Solutions',
};

const itemsDefault = [
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/img-001.png',
    type: "image",
    title: '<strong>AI Integration</strong>',
    description: 'Develop AI applications, AI Agents, and AI Chatbots based on the GPT platform. \n' +
      'Our engineering team will use GPT APIs to create new applications or enhance existing customer applications with AI capabilities.' +
      'Digital transformation (DX) will now be more powerful with the potential of generative AI.',
    link: {
      url: "/ai-integration",
      newTab: true,
    }
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/img-002.png',
    type: "image",
    title: '<strong>AI - Labo R&D</strong>',
    description: 'With extensive experience working with leading AI products such as GPT, Llama, Gemini, and Claude, we can collaborate with customers to conduct AI R&D laboratories.',
    link: {
      url: "/ai-labo-rd",
      newTab: true,
    }
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/solution/img-003.png',
    type: "image",
    title: '<strong>AI - Private LLM</strong>',
    description: 'Building Private LLM systems for customers with high security requirements and large volumes of private data. \n' +
      'Private LLM includes the following key features: \n' +
      ' • Fine-tuning according to the customer\'s business domain \n' +
      ' • RAG training on customer data \n' +
      ' • Dedicated chatbot system \n' +
      ' • Complete system management',
    link: {
      url: "/ai-private-llm",
      newTab: true,
    }
  },
];


const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  const onChangeImage = (media, item, index) => {
    let value = {
      ...item,
      id: media[0]?.id,
      url: media[0]?.url,
      alt: media[0]?.title,
      type: media[0]?.type,
      filename: media[0]?.filename,
      mime: media[0]?.mime,
    };
    const newItems = [...attributes?.items];
    newItems[index] = value;
    setAttributes({ items: newItems });
  }

  const onAddImage = (media) => {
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
    let newItems = [...attributes?.items, ...values].slice(0, attributes?.config?.maxItems || configDefault.maxItems);
    setAttributes({ items: newItems });
  }

  const onDeleteImage = (item, index) => {
    const newItems = attributes?.items.filter(
      (item, i) => i != index
    );
    setAttributes({ items: newItems });
  }

  return (
    <Fragment>
      <InspectorControls>
        <PanelBody title={__("Settings", "vietis")} initialOpen={true}>
          <div className="components-base-control">
            <label className="components-base-control__label">
              {__("Block ID", "vietis")}
            </label>
            <input
              type="text"
              className="components-text-control__input"
              value={attributes?.config?.blockId || ''}
              onChange={(e) => {
                setAttributes({
                  config: { ...attributes?.config, blockId: e.target.value },
                });
              }}
            />
          </div>
          <div className="components-base-control">
            <label className="components-base-control__label">
              {__("Maximum Items", "vietis")}
            </label>
            <input
              type="number"
              className="components-text-control__input"
              value={attributes?.config?.maxItems || configDefault.maxItems}
              onChange={(e) => {
                const value = parseInt(e.target.value) || configDefault.maxItems;
                setAttributes({
                  config: { ...attributes?.config, maxItems: value },
                });
              }}
              min={1}
            />
          </div>
        </PanelBody>
        <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
      </InspectorControls>

      <div className="block block-solution" style={data?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <RichText
            tagName="div"
            className="block-title"
            placeholder="Nhập nội dung..."
            value={attributes?.data?.title || ""}
            onChange={(value) => {
              setAttributes({ data: { ...attributes?.data, title: value } });
            }}
            allowedFormats={ALLOWED_FORMATS_DEFAULT}
          />
          <div className="solution-list">
            <SolutionCard
              items={(attributes?.items || []).slice(0, attributes?.config?.maxItems || configDefault.maxItems)}
              maxItems={attributes?.config?.maxItems || configDefault.maxItems}
              allowedTypes={["image"]}
              onChange={(media, item, index) => onChangeImage(media, item, index)}
              onAdd={(media) => onAddImage(media)}
              onDelete={(item, index) => onDeleteImage(item, index)}
              setAttributes={setAttributes}
            />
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
        config: configDefault,
        data: dataDefault,
        items: itemsDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}
