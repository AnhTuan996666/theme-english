import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";

const configDefault = {
  backgroundType: "image",
  backgroundImage: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/product-introduce/kaiva-introduct.png',
    type: "image",
  },
  backgroundSize: "auto",
  backgroundPosition: "center center",
  backgroundRepeat: "no-repeat",
};

const sliderDefault = {};

const dataDefault = {
  title_001: '<strong>Discover how Kaiva</strong>',
  title_002: '<strong> revolutionizes the entire employee journey</strong>',
}; 

const itemsDefault = [
  {
    ttl: "AI-Powered Candidate Interviews",
    txt: "Kaiva conducts and evaluates job interviews using AI, providing unbiased assessments to help recruiters identify the best talent faster.",
  },
  {
    ttl: "AI-Driven Training Plan Creation",
    txt: "Automatically generate personalized training programs based on job roles, employee skills, and company goals.",
  },
  {
    ttl: "Cost-Effective & Scalable",
    txt: "Reduce the high costs of traditional hiring and training while ensuring better efficiency and scalability.",
  },
  {
    ttl: "Continuous Employee Development",
    txt: "Support employees throughout their entire journey with structured, AI-driven learning modules that keep them competitive and engaged.",
  },
  {
    ttl: "Seamless Integration",
    txt: "Easily integrates with existing HR and learning management systems (LMS).",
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

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes, object, data_key } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  const chunkArray = (arr, chunkSize) => {
    return arr.reduce((acc, item, index) => {
      if (!acc[Math.floor(index / chunkSize)]) {
        acc[Math.floor(index / chunkSize)] = [];
      }
      acc[Math.floor(index / chunkSize)].push(item);
      return acc;
    }, []);
  };

  const wrapLists = chunkArray(attributes?.items || [], Math.ceil((attributes?.items?.length || 0) / 3));

  return (
    <Fragment>
      <div class="block block-product-introduce block-product-introduce-admin" style={data?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div class="container">
          <div class="title">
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
          <div class="wrap">
            {wrapLists.map((wrapList, wrapIndex) => (
              <div className="wrap-list" key={wrapIndex}>
                {wrapList.map((object, index) => (
                  <div className="item" key={index}>
                    <RichText
                      tagName="div"
                      className="ttl"
                      value={object?.ttl}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                      placeholder="Title"
                      keepPlaceholderOnFocus={true}
                      onChange={(value) => {
                        const newItems = [...attributes.items];
                        newItems[wrapIndex * Math.ceil(attributes.items.length / 3) + index] = { ...object, ttl: value };
                        setAttributes({ items: newItems });
                      }}
                    />

                    <RichText
                      tagName="div"
                      className="txt"
                      value={object?.txt}
                      allowedFormats={ALLOWED_FORMATS_DEFAULT}
                      placeholder="Description"
                      keepPlaceholderOnFocus={true}
                      onChange={(value) => {
                        const newItems = [...attributes.items];
                        newItems[wrapIndex * Math.ceil(attributes.items.length / 3) + index] = { ...object, txt: value };
                        setAttributes({ items: newItems });
                      }}
                    />
                  </div>
                ))}
              </div>
            ))}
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
        slider: sliderDefault,
        data: dataDefault,
        items: itemsDefault,
      }
    });
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props}></Control>
      <FragmentBlock props={props}></FragmentBlock>
    </div>
  );
}

