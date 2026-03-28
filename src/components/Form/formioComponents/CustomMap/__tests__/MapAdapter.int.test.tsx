import React from 'react';
import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';
import { render, screen } from '#shared/utils/testUtils';

import MapAdapter from '../MapAdapter';

const store = vi.hoisted(() => ({
  lastMapProps: null as any,
  shouldThrow: false,
}));

vi.mock('@material-ui/core/styles', () => ({
  __esModule: true,
  withStyles:
    () => (Comp: any) => Comp,
}));

vi.mock('#web-components/components/Form/components/WithFormioControl', () => ({
  __esModule: true,
  default:
    (Comp: any) => function (props: any) {
      return <Comp {...props} />;
    },
}));

vi.mock('#web-components/components/Map', () => ({
  __esModule: true,
  default: (props: any) => {
    if (store.shouldThrow) {
      throw new Error('boom');
    }
    store.lastMapProps = props;
    return <div data-xpath="map" />;
  },
}));

vi.mock('types/form', () => ({ __esModule: true }));
vi.mock('../../types', () => ({ __esModule: true }));

describe('MapAdapter', () => {
  beforeEach(() => {
    store.lastMapProps = null;
    store.shouldThrow = false;
  });

  it('passes props to Map and computes geocodeSearch, center and textPlaceholder', () => {
    const i18n = { t: (s: string) => `t:${s}` };
    const component = {
      description: 'desc.key',
      singleValue: false,
      overlaySearchProp: 'prop',
      searchZoom: 10,
      mode: 'draw',
      layers: [{ id: 1 }],
      overlays: [{ id: 'o' }],
      geocodeSearchUrl: '/geo',
      geocodeSearchPlaceholder: 'geo.placeholder',
      geocodeMarkerRadiusCustom: true,
      geocodeSearchZoom: 13,
      geocodeMarkerRadius: 100,
      geocodeEnabled: true,
      mapCenterLatitude: 50,
      mapCenterLongitude: 30,
      key: 'map',
    } as any;

    render(
      <MapAdapter
        value={[{ type: 'Point', coordinates: [0, 0] }] as any}
        name="m1"
        disabled
        id="id-1"
        error={{} as any}
        onChange={vi.fn()}
        loadGeoJSON={vi.fn()}
        component={component}
        i18n={i18n as any}
      />,
    );

    expect(screen.getByTestId('map')).toBeInTheDocument();
    const p = store.lastMapProps!;
    expect(p.value).toEqual([{ type: 'Point', coordinates: [0, 0] }]);
    expect(p.name).toBe('m1');
    expect(p.disabled).toBe(true);
    expect(p.id).toBe('id-1');
    expect(p.error).toBeTruthy();

    expect(p.description).toBe('t:desc.key');
    expect(p.singleValue).toBe(false);
    expect(p.overlaySearchProp).toBe('prop');
    expect(p.searchZoom).toBe(10);
    expect(p.mode).toBe('draw');
    expect(p.layerConfigList).toEqual(component.layers);
    expect(p.overlayConfigList).toEqual(component.overlays);

    expect(p.geocodeSearch).toEqual({
      placeholder: 't:geo.placeholder',
      url: '/geo',
      showRadiusSettings: true,
    });
    expect(p.geocodeSearchZoom).toBe(13);
    expect(p.geocodeMarkerRadius).toBe(100);
    expect(p.geocodeEnabled).toBe(true);

    expect(typeof p.loadGeoJSON).toBe('function');
    expect(typeof p.onChange).toBe('function');
    expect(p.center).toEqual([50, 30]);
    expect(p.textPlaceholder).toBe('t:Search...');
  });

  it('omits geocodeSearch and center when not provided', () => {
    const i18n = { t: (s: string) => `t:${s}` };
    const component = {
      description: '',
      key: 'map',
    } as any;

    render(
      <MapAdapter
        value={[] as any}
        name="m2"
        id="id-2"
        onChange={vi.fn()}
        loadGeoJSON={vi.fn()}
        component={component}
        i18n={i18n as any}
      />,
    );

    const p = store.lastMapProps!;
    expect(p.geocodeSearch).toBeUndefined();
    expect(p.center).toBeUndefined();
    expect(p.description).toBe('');
  });

  // Extra case: error boundary returns empty string when child throws
  it('renders empty string on error via getDerivedStateFromError', () => {
    store.shouldThrow = true;
    const i18n = { t: (s: string) => s };
    const { container } = render(
      <MapAdapter
        value={[] as any}
        name="m3"
        id="id-3"
        onChange={vi.fn()}
        loadGeoJSON={vi.fn()}
        component={{ key: 'map' } as any}
        i18n={i18n as any}
      />,
    );
    expect(screen.queryByTestId('map')).toBeNull();
    expect(container.textContent).toBe('');
  });
});
