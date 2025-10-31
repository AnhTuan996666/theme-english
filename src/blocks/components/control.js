import { __ } from "@wordpress/i18n";
import {
  ColorPaletteControl,
  __experimentalLinkControl as LinkControl,
} from "@wordpress/block-editor";
// import { useState, useEffect } from "@wordpress/element";
import {
  Button,
  Dropdown,
  GradientPicker,
  FormToggle,
} from "@wordpress/components";

export function BaseColorControl(props) {
  const { onChange, value, position, colors } = props;

  return (
    <div
      className="admin-control admin-color-control"
      style={{ "--color": value }}
    >
      <Dropdown
        contentClassName="admin-wrap"
        position={position ? position : "bottom right"}
        renderToggle={({ isOpen, onToggle }) => {
          return (
            <button
              type="button"
              className="btn btn-success button-color"
              onClick={onToggle}
              aria-expanded={isOpen}
            >
              <span class="dashicons dashicons-color-picker"></span>
            </button>
          );
        }}
        renderContent={() => (
          <ColorPaletteControl
            colors={colors}
            value={value}
            onChange={(value) => onChange(value)}
          />
        )}
      />
    </div>
  );
}

export function BaseLinkControl(props) {
  const { onChange, onRemove, value, position, valueModal, onChangeModal } =
    props;

  return (
    <div className="admin-control admin-link-control">
      <Dropdown
        contentClassName="admin-wrap"
        position={position ? position : "bottom right"}
        renderToggle={({ isOpen, onToggle }) => {
          return (
            <button
              type="button"
              className="btn btn-primary"
              onClick={onToggle}
              aria-expanded={isOpen}
            >
              <span className="dashicons dashicons-admin-links"></span>
            </button>
          );
        }}
        renderContent={() => (
          <>
            <LinkControl
              searchInputPlaceholder="Link"
              value={value || ""}
              settings={[
                {
                  id: "newTab",
                  title: "New tab?",
                },
              ]}
              forceIsEditingLink={true}
              onRemove={() => onRemove()}
              onChange={(value) => onChange(value)}
              withCreateSuggestion={false}
              createSuggestion={(value) => {
                console.log(value, "createSuggestion");
              }}
              createSuggestionButtonText={(value) => {
                return "add new link: " + value;
              }}
            />
            <br />
            {onChangeModal && (
              <div className="row mb-3">
                <div className="col-4">
                  <label>{__("Open Modal", "vietis")}</label>
                </div>
                <div className="col-8">
                  <FormToggle
                    checked={valueModal || false}
                    onChange={(value) => onChangeModal(value)}
                  />
                </div>
              </div>
            )}
          </>
        )}
      />
    </div>
  );
}

export function BaseGradientControl(props) {
  const { onChange, value, position } = props;

  const BACKGROUND_GRADIENT = [
    {
      name: "Màu 1",
      gradient: "linear-gradient(135deg, #96deda 0%, #50c9c3 100%)",
      slug: "mau-01",
    },
    {
      name: "Màu 2",
      gradient: "linear-gradient(315deg, #4481eb 0%, #04befe 100%)",
      slug: "mau-02",
    },
    {
      name: "Màu 3",
      gradient:
        "linear-gradient(-225deg, #FFE29F 0%, #FFA99F 48%, #FF719A 100%)",
      slug: "mau-03",
    },
    {
      name: "Màu 4",
      gradient: "linear-gradient(90deg, #92fe9d 0%, #00c9ff 100%)",
      slug: "mau-04",
    },
    {
      name: "Màu 5",
      gradient: "linear-gradient(315deg, #fb8000 0%, #8100dd 100%)",
      slug: "mau-05",
    },
    {
      name: "Màu 6",
      gradient: "linear-gradient(315deg, #ff303c 18%, #ff8200 100%)",
      slug: "mau-06",
    },
    {
      name: "Màu 7",
      gradient: "linear-gradient(0deg, #0fd850 0%, #9ee316 100%)",
      slug: "mau-07",
    },
  ];

  return (
    <div
      className="admin-control admin-gradient-control"
      style={{ "--color": value }}
    >
      <Dropdown
        contentClassName="admin-wrap"
        position={position ? position : "bottom right"}
        renderToggle={({ isOpen, onToggle }) => {
          return (
            <button
              type="button"
              className="btn btn-success button-gradient"
              onClick={onToggle}
              aria-expanded={isOpen}
            >
              <span class="dashicons dashicons-admin-appearance"></span>
            </button>
          );
        }}
        renderContent={() => (
          <GradientPicker
            __nextHasNoMargin
            value={value || ""}
            gradients={BACKGROUND_GRADIENT}
            onChange={(value) => onChange(value)}
          />
        )}
      />
    </div>
  );
}

export function BaseModalControl(props) {
  const { onChange, value, position, children } = props;

  return (
    <div
      className="admin-control admin-modal-control"
      style={{ "--color": value }}
    >
      <Dropdown
        contentClassName="admin-wrap"
        position={position ? position : "bottom right"}
        renderToggle={({ isOpen, onToggle }) => {
          return (
            <button
              type="button"
              className="btn btn-info button-gradient"
              onClick={onToggle}
              aria-expanded={isOpen}
            >
              <span class="dashicons dashicons-vault"></span>
            </button>
          );
        }}
        renderContent={() => (
          <>
            <div className="block-modal-control">{children}</div>
          </>
        )}
      />
    </div>
  );
}
