import React from 'react';
import { withStyles } from '@material-ui/core/styles';
import { Observable } from 'rxjs';
import { AjaxResponse } from 'rxjs/ajax';
import isNumber from 'lodash/isNumber';

import withFormioControl from '#web-components/components/Form/components/WithFormioControl';
import { FormControlError } from '#web-components/types/formControls';
import Map from '#web-components/components/Map';
import { GeometryValue } from '#web-components/components/Map/types';

import { FormI18n } from 'types/form';
import type { MapComponent } from '../../types';
import styles from './CustomMap.styles';

interface Props {
  value: Array<GeometryValue>;
  name: string;
  // eslint-disable-next-line react/no-unused-prop-types
  onChange: (value: unknown) => void;
  loadGeoJSON: (url: string) => Observable<AjaxResponse<unknown>>;
  component: MapComponent;
  // eslint-disable-next-line react/no-unused-prop-types
  error?: FormControlError;
  // eslint-disable-next-line react/no-unused-prop-types
  disabled?: boolean;
  id: string;
  i18n: {
    t: FormI18n['t'],
  };
}

class FormioMap extends React.Component<Props, { hasError: boolean }> {
  constructor(props: Props) {
    super(props);
    this.state = { hasError: false };
  }

  static getDerivedStateFromError() {
    return { hasError: true };
  }

  render() {
    const { hasError } = this.state;
    const {
      value,
      component,
      name,
      disabled,
      loadGeoJSON,
      id,
      onChange,
      error,
      i18n,
    } = this.props;
    const geocodeSearch = component.geocodeSearchUrl ? {
      placeholder: (component.geocodeSearchPlaceholder || '') && i18n.t(component.geocodeSearchPlaceholder),
      url: component.geocodeSearchUrl,
      showRadiusSettings: component.geocodeMarkerRadiusCustom,
    } : undefined;
    let center: [number, number] | undefined;
    if (isNumber(component.mapCenterLatitude) && isNumber(component.mapCenterLongitude)) {
      center = [component.mapCenterLatitude, component.mapCenterLongitude];
    }

    if (hasError) {
      return '';
    }

    return (
      <Map
        value={value}
        name={name}
        disabled={disabled}
        description={component.description && i18n.t(component.description)}
        singleValue={component.singleValue}
        overlaySearchProp={component.overlaySearchProp}
        searchZoom={component.searchZoom}
        mode={component.mode}
        id={id}
        error={error}
        layerConfigList={component.layers}
        overlayConfigList={component.overlays}
        geocodeSearch={geocodeSearch}
        geocodeSearchZoom={component.geocodeSearchZoom}
        geocodeMarkerRadius={component.geocodeMarkerRadius}
        geocodeEnabled={component.geocodeEnabled}
        loadGeoJSON={loadGeoJSON}
        onChange={onChange}
        center={center}
        textPlaceholder={i18n.t('Search...')}
      />
    );
  }
}

export default (withFormioControl(withStyles(styles)(FormioMap)));
