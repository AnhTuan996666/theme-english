import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect, useState } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { processImageUrl, getFullImageUrl } from "../../helpers/functions";
import defaultItems from "./defaultItems";
import "./editor.scss";

const {
  overviews: overviewDefaultItems,
  details: detailDefaultItems,
} = defaultItems;

const dataDefault = {
  title: 'Results | <br class="d-inline d-md-none"><strong>VietIS By The Numbers</strong>',
  backgroundImage: {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/result/img-result-overview.png',
    type: "image",
    alt: 'result overview',
  }
};

const Control = function ({ props }) {
  const { attributes, setAttributes } = props;
  return (
    <>
      <InspectorControls key="settting">
        <PanelBody title={__("Block configuration", "vietis")} initialOpen={true}>
          <ConfigBlock
            config={attributes?.config || {}}
            setAttributes={setAttributes}
            name="config"
          />
        </PanelBody>
        <PanelBody title={__("Background", "vietis")} initialOpen={true}>
          <div className="block-sidebar-image">
            <div className="label">Background:</div>
            <div className="wrap">
              <ImageVideoSingle
                value={attributes?.data?.backgroundImage || {}}
                className="background"
                allowedTypes={["image"]}
                onChange={(media) => {
                  if (!media?.id) return;
                  const image = {
                    ...media,
                    url: media.url,
                  };
                  setAttributes({
                    data: {
                      ...attributes?.data,
                      backgroundImage: image
                    },
                  });
                }}
                onDelete={() => {
                  setAttributes({ 
                    data: {
                      ...attributes?.data,
                      backgroundImage: {
                        ...dataDefault.backgroundImage,
                      }
                    },
                  });
                }}
              />
            </div>
          </div>
        </PanelBody>
      </InspectorControls>
    </>
  );
};

const FragmentBlock = function ({ props }) {
  const { attributes } = props;
  const { data, config } = attributes;

  const blockData = processConfigBlock({
    config: attributes?.config || {},
  });
  
  const overviews = attributes?.overviews?.length > 0 
    ? attributes.overviews 
    : overviewDefaultItems;

  const details = attributes?.details?.length > 0 
    ? attributes.details 
    : detailDefaultItems;

  const handleUpdateOverview = (index, field, value) => {
    const newOverviews = [...overviews];
    newOverviews[index] = {
      ...newOverviews[index],
      [field]: value
    };
    props.setAttributes({
      overviews: newOverviews
    });
  };

  const handleUpdateDetail = (sectionIndex, itemIndex, field, value) => {
    const newDetails = [...details];
    newDetails[sectionIndex] = {
      ...newDetails[sectionIndex],
      contents: newDetails[sectionIndex].contents.map((item, idx) => {
        if (idx === itemIndex) {
          return {
            ...item,
            [field]: value
          };
        }
        return item;
      })
    };
    props.setAttributes({
      details: newDetails
    });
  };

  const handleUpdateSectionTitle = (sectionIndex, value) => {
    const newDetails = [...details];
    newDetails[sectionIndex] = {
      ...newDetails[sectionIndex],
      title: value
    };
    props.setAttributes({
      details: newDetails
    });
  };

  return (
    <div className="block block-result" style={blockData?.block || {}}>
      <div className="container">
        <div className="wrap">
          <div className="block-result__title">
            <RichText
              tagName="span"
              className=""
              placeholder="Enter title..."
              value={data?.title || dataDefault.title}
              onChange={(value) => {
                props.setAttributes({ 
                  data: { 
                    ...attributes?.data || dataDefault, 
                    title: value 
                  } 
                });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
          </div>
          <div className="row">
            <div className="col-12 col-lg-6">
              <div className="block-result__overview">
                <div className="background-image">
                  {attributes?.data?.backgroundImage?.url && <img 
                    src={attributes?.data?.backgroundImage?.url} 
                    alt={attributes?.data?.backgroundImage?.alt}
                  />}
                </div>
                <div className="result-overview">
                  <div className="result-overview__stats">
                    {overviews.map((item, index) => (
                      <div className="stat-item" key={index}>
                        <div className="stat-icon">
                          <img src={item.icon} alt={item.alt} />
                        </div>
                        <RichText
                          tagName="div"
                          className="stat-number"
                          value={item.number || ''}
                          onChange={(value) => handleUpdateOverview(index, 'number', value)}
                          placeholder="..."
                        />
                        <div className="stat-desc-wrapper">
                          <textarea
                            className="stat-desc custom-textarea"
                            value={item.desc || ''}
                            onChange={(e) => handleUpdateOverview(index, 'desc', e.target.value)}
                            placeholder="..."
                          />
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              </div>
            </div>
            <div className="col-12 col-lg-6">
              <div className="block-result__content">
                {details.map((section, sectionIndex) => (
                  <div className="result-section" key={sectionIndex}>
                    <div className="result-section__header">
                      <img src={section.icon} alt={section.title} />
                      <RichText
                        tagName="h4"
                        value={section.title}
                        onChange={(value) => handleUpdateSectionTitle(sectionIndex, value)}
                        placeholder="Enter title..."
                      />
                    </div>
                    <div className="result-section__stats">
                      {section.contents.map((item, itemIndex) => (
                        <div className="stat-item" key={`${sectionIndex}-${itemIndex}`}>
                          <RichText
                            tagName="div"
                            className="stat-number"
                            value={item.number || ''}
                            onChange={(value) => handleUpdateDetail(sectionIndex, itemIndex, 'number', value)}
                            placeholder="..."
                          />
                          <div className="stat-desc-wrapper">
                            <textarea
                              className="stat-desc custom-textarea"
                              value={item.desc || ''}
                              onChange={(e) => handleUpdateDetail(sectionIndex, itemIndex, 'desc', e.target.value)}
                              placeholder="..."
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default function Edit(props) {
  const { attributes, setAttributes } = props;

  useEffect(() => {
    if (!attributes.data?.title && !attributes.overviews?.length && !attributes.details?.length) {
      const newAttributes = {
        data: dataDefault,
        overviews: overviewDefaultItems,
        details: detailDefaultItems
      };
      
      setAttributes(newAttributes);
    }
  }, []);

  return (
    <div {...useBlockProps()}>
      <Control props={props} />
      <FragmentBlock props={props} />
    </div>
  );
}