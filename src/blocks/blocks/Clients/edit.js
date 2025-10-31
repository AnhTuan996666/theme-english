import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSelect } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import "./editor.scss";

const configDefault = {};
const sliderDefault = {};
const dataDefault = {
  title: '<strong>Trusted by Our Leading Clients</strong>'
};
const itemsDefault = [
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-01.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-02.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-03.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-04.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-05.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-06.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-07.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-08.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-09.png',
    type: "image",
  },
];
const items2Default = [
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-01.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-02.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-03.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-04.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-05.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-06.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-07.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-08.png',
    type: "image",
  },
  {
    url: variables.RESOURCE_HOST + '/assets/img/web/block/clients/img-09.png',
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

const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;
  let data = processConfigBlock({
    config: attributes?.config || {},
  });
  return (
    <Fragment>
      <div className="block block-clients" style={data?.block || {}}>
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div className="ttl fs-headline">
            <RichText
              tagName="span"
              className=""
              placeholder="Nhập nội dung..."
              value={attributes?.data?.title || ""}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title: value } });
              }}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
            />
          </div>
          <div className="image-video-list-item row">
            <div className="col-6">
            <h3>Ảnh slider 01</h3>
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
                let values = media.map((item) => ({
                  id: item?.id,
                  url: item?.url,
                  alt: item?.title,
                  type: item?.type,
                  filename: item?.filename,
                  mime: item?.mime,
                }));
                let newItems = [...attributes?.items, ...values];
                setAttributes({ items: newItems });
              }}
              onDelete={(item, index) => {
                const newItems = attributes?.items.filter((_, i) => i !== index);
                setAttributes({ items: newItems });
              }}
              setAttributes={setAttributes}
            />
            </div>
            <div className="col-6">
            <h4>Ảnh slider 02</h4>
            <ImageVideoSelect
              multiple={true}
              items={attributes?.items2 || []}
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
                const newItems = [...attributes?.items2];
                newItems[index] = value;
                setAttributes({ items2: newItems });
              }}
              onAdd={(media) => {
                let values = media.map((item) => ({
                  id: item?.id,
                  url: item?.url,
                  alt: item?.title,
                  type: item?.type,
                  filename: item?.filename,
                  mime: item?.mime,
                }));
                let newItems = [...attributes?.items2, ...values];
                setAttributes({ items2: newItems });
              }}
              onDelete={(item, index) => {
                const newItems = attributes?.items2.filter((_, i) => i !== index);
                setAttributes({ items2: newItems });
              }}
              setAttributes={setAttributes}
            />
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
        config: configDefault,
        slider: sliderDefault,
        data: dataDefault,
        items: itemsDefault,
        items2: items2Default,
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
