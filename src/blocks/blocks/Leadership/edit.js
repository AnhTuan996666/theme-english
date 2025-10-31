import { __ } from "@wordpress/i18n";
import { useBlockProps, InspectorControls, RichText } from "@wordpress/block-editor";
import { PanelBody } from "@wordpress/components";
import { Fragment, useEffect } from "@wordpress/element";
import { ConfigBlock, processConfigBlock, ProcessConfigVideo } from "../../components/config-block";
import { ImageVideoSingle, ImageVideoSelect } from "../../components/image-video-upload";
import { ALLOWED_FORMATS_DEFAULT } from "../../config/define";
import { setDefaultAttributes } from "../../helpers/functions";
import { arrayMoveImmutable } from "array-move";
import {
  SortableContainer,
  SortableElement,
  sortableHandle,
} from "react-sortable-hoc";

const dataDefault = {
  title: '<strong>Meet Our Leadership Team</strong>'
};

const itemsDefault = [
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img01.png',
      type: "image",
    },
    title: "<strong>Dang Dieu Linh</strong>",
    desc: "VIETIS President & CEO",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img02.png',
      type: "image",
    },
    title: "<strong>Nguyen Ngoc Tan</strong>",
    desc: "VIETIS Vice-Director & VIETIS Solution President",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img03.png',
      type: "image",
    },
    title: "<strong>Nguyen Truong Giang</strong>",
    desc: "VIETIS CPO & VIETIS Solution CEO",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img04.png',
      type: "image",
    },
    title: "<strong>Tran Tri Dung</strong>",
    desc: "VIETIS COO & QA Manage",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img05.png',
      type: "image",
    },
    title: "<strong>Le Tuan Anh</strong>",
    desc: "VIETIS BU2 Director",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img06.png',
      type: "image",
    },
    title: "<strong>Hoang Van Viet</strong>",
    desc: "VIETIS President & CEO",
  },
  {
    image: {
      url: variables.RESOURCE_HOST + '/assets/img/web/block/leadership/leadership_img07.png',
      type: "image",
    },
    title: "<strong>Doan Van Dung</strong>",
    desc: "VIETIS BU6 Director",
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

const DragHandle = sortableHandle(() => (
  <span className="admin-buttom-move-item btn-about-move">
    <span class="dashicons dashicons-move"></span>
  </span>
));

const SortableItem = SortableElement((props) => {
  const { object, data_key, attributes, setAttributes, handlerDelete } = props;

  return (
    <div class="item">
      <DragHandle />
        <button
            onClick={() => handlerDelete(data_key)}
            className="admin-buttom-delete-item"
          >
            <span class="dashicons dashicons-no"></span>
        </button>
      <div class="wrap">
          <ImageVideoSingle
            value={object?.image || {}}
            className="background"
            allowedTypes={["image"]}
            onChange={(value) => {
              let items = [...attributes?.items];
              let item = { ...object, image: value };
              items[data_key] = item;
              setAttributes({ items: items });
            }}
            onDelete={() => {
              let items = [...attributes?.items];
              let item = { ...items[data_key], image: {} };
              items[data_key] = item;
              setAttributes({ items });
            }}
          />
      </div>
      <div class="content">
        <RichText
          tagName="h4"
          className="ttl"
          value={object?.title}
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
          placeholder="Họ và tên"
          keepPlaceholderOnFocus={true}
          onChange={(value) => {
            let items = [...attributes?.items];
            let item = { ...object, title: value };
            items[data_key] = item;
            setAttributes({ items: items });
          }}
        />
        <RichText
          tagName="p"
          className="txt"
          value={object?.desc}
          allowedFormats={ALLOWED_FORMATS_DEFAULT}
          placeholder="Mô tả"
          keepPlaceholderOnFocus={true}
          onChange={(value) => {
            let items = [...attributes?.items];
            let item = { ...object, desc: value };
            items[data_key] = item;
            setAttributes({ items: items });
          }}
        />
      </div>
    </div>
  );
});

const SortableList = SortableContainer((props) => {
  const { items, attributes, setAttributes, handlerAdd, handlerDelete } = props;

  return (
    <div className="wrapper-item">
      {items &&
        items.map(function (object, index) {
          return (
            <SortableItem
              key={`item-${index}`}
              value={object}
              object={object}
              index={index}
              data_key={index}
              attributes={attributes}
              setAttributes={setAttributes}
              handlerDelete={handlerDelete}
            />
          );
        })}
      <div className="col-4">
        <div className="add item">
          <button
            onClick={() => handlerAdd()}
            className="admin-buttom-add-item"
          >
            <span class="dashicons dashicons-plus-alt2"></span>
          </button>
        </div>
      </div>
    </div>
  );
});


const FragmentBlock = function ({ props }) {
  const { attributes, setAttributes } = props;

  let data = processConfigBlock({
    config: attributes?.config || {},
  });

  const handlerAdd = function () {
    let datas = [...attributes.items];
    datas.push({
      image: {
        url: variables.RESOURCE_HOST + '/assets/img/web//image-default.png',
        type: "image",
      },
      title: "<strong>Dang Dieu Linh</strong>",
      desc: "VIETIS President & CEO",
    });
    setAttributes({ items: datas });
  };

  const handlerDelete = function (index) {
    let datas = [...attributes.items];
    datas.splice(index, 1);
    setAttributes({ items: datas });
  };

  const handlerOnSortEnd = ({ oldIndex, newIndex }) => {
    let items = [...attributes?.items];
    setAttributes({
      items: arrayMoveImmutable(items, oldIndex, newIndex),
    });
  };

  return (
    <Fragment>
      <div
        className="block block-leadership-new block-leadership-new-admin style={data?.block || {}}>"
        style={data?.block || {}}
      >
        <ProcessConfigVideo config={attributes?.config || {}} />
        <div className="container">
          <div class="title text-center">
            <RichText
              tagName="h3"
              className="ttl"
              value={attributes?.data?.title || ""}
              allowedFormats={ALLOWED_FORMATS_DEFAULT}
              placeholder="Title"
              keepPlaceholderOnFocus={true}
              onChange={(value) => {
                setAttributes({ data: { ...attributes?.data, title: value } });
              }}
            />
          </div>
          <SortableList
            items={attributes?.items}
            onSortEnd={handlerOnSortEnd}
            axis="xy"
            helperClass="hold-item-leadership"
            hideSortableGhost={true}
            lockOffset={["100%"]}
            useDragHandle
            attributes={attributes}
            setAttributes={setAttributes}
            handlerAdd={handlerAdd}
            handlerDelete={handlerDelete}
          />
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
