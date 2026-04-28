export const embeddedCheckoutAppearance = {
  variables: {
    borderRadius: "10px",
    colors: {
      backgroundPrimary: "#171717",
      textPrimary: "#FFFFFF",
      textSecondary: "#ffffff4d",
      borderPrimary: "#27272a",
      accent: "#FAFAFA",
      danger: "#F05656",
      warning: "#F59E0B",
    },
  },
  rules: {
    Label: {
      font: { weight: "700", size: "0.75rem" },
      colors: { text: "#ffffff4d" },
    },
    Input: {
      borderRadius: "10px",
      font: { size: "14px" },
      colors: {
        text: "#FFFFFF",
        background: "#171717",
        border: "#27272a",
        placeholder: "#a1a1aa",
      },
      hover: { colors: { border: "#3f3f46" } },
      focus: {
        colors: { border: "#FAFAFA", boxShadow: "0 0 0 1px #FAFAFA" },
      },
    },
    Tab: {
      colors: { text: "#FFFFFF", background: "#171717", border: "#27272a" },
      hover: { colors: { background: "#27272a" } },
      selected: { colors: { text: "#171717", background: "#FFFFFF" } },
    },
    PrimaryButton: {
      borderRadius: "10px",
      colors: { text: "#262626", background: "#FAFAFA" },
      hover: { colors: { background: "#e4e4e7" } },
      disabled: { colors: { background: "#27272a", text: "#71717a" } },
    },
    DestinationInput: { display: "hidden" },
    ReceiptEmailInput: { display: "hidden" },
  },
} as const;
