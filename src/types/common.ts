interface I18nValue {
  key: string;
  params?: Record<string, unknown>;
}

export interface ErrorInfo {
  message?: string | I18nValue;
  componentProps?: {
    title?: string | I18nValue;
    description?: string | I18nValue;
    backLink?: string;
    backLinkTitle?: string | I18nValue;
    hasRefreshBtn?: boolean;
    hideNavigation?: boolean;
  };
}
