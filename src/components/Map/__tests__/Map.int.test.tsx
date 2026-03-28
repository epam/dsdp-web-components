import {
  vi, describe, it, expect,
} from 'vitest';
import React from 'react';
import { of } from 'rxjs';

import { waitFor } from '@testing-library/react';
import { fireEvent, render } from '#shared/utils/testUtils';
import Map from '../Map';
import { GeometryType, MapMode } from '../types';

describe('Map', () => {
  const layerConfigList = [{ url: 'url', name: '', maxZoom: 9 }];

  it('should render leaflet', () => {
    const { container } = render(<Map
      overlaySearchProp="name"
      id="id"
      name="name"
      loadGeoJSON={() => of({} as any)}
      searchZoom={10}
      layerConfigList={layerConfigList}
    />);
    expect(container.getElementsByClassName('leaflet-container').length).toBeTruthy();
  });

  describe('value', () => {
    it('should render passed marker', () => {
      const { container } = render(<Map
        value={[{ geometry: { longitude: '31.004398', latitude: '50.485474', type: GeometryType.point } }]}
        overlaySearchProp="name"
        id="id"
        name="name"
        loadGeoJSON={() => of({} as any)}
        searchZoom={10}
        layerConfigList={layerConfigList}
      />);
      expect(container.getElementsByClassName('leaflet-marker-icon').length).toBeTruthy();
    });

    it('should call onChange', () => {
      const onChange = vi.fn();
      const defaultPoint = { geometry: { longitude: '31.004398', latitude: '50.485474', type: GeometryType.point } };
      const { container, getByTitle } = render(<Map
        value={[defaultPoint]}
        overlaySearchProp="name"
        id="id"
        name="name"
        loadGeoJSON={() => of({} as any)}
        onChange={onChange}
        searchZoom={10}
        layerConfigList={layerConfigList}
      />);
      const markerDrawControl = getByTitle('Draw a marker');
      const leafletContainer = container.getElementsByClassName('leaflet-container')[0];

      markerDrawControl.click();
      fireEvent(leafletContainer, new MouseEvent('click', {
        bubbles: true,
        cancelable: true,
      }));

      expect(onChange).toHaveBeenCalledWith([
        defaultPoint,
        expect.objectContaining({ geometry: expect.objectContaining({ type: GeometryType.point }) }),
      ]);
    });

    // TODO: understand why tests fail
    it.skip('should select point from server', async () => {
      const onChange = vi.fn();
      const mockGeoResponse = {
        type: 'FeatureCollection',
        totalFeatures: 1,
        features: [
          {
            type: 'Feature',
            id: 'test_id',
            geometry: {
              type: 'Point',
              coordinates: [
                32.003174,
                50.000678,
              ],
            },
            geometry_name: 'geom',
            properties: {
              vid: 1,
            },
          },
        ],
        crs: {
          type: 'name',
          properties: {
            name: 'urn:ogc:def:crs:EPSG::4326',
          },
        },
      };
      const { container } = render(<Map
        mode={MapMode.select}
        overlaySearchProp="name"
        id="id"
        name="name"
        loadGeoJSON={() => of({ response: mockGeoResponse } as any)}
        onChange={onChange}
        searchZoom={10}
        layerConfigList={layerConfigList}
        overlayConfigList={[{
          url: 'url', type: 'type', name: 'name', detailsTitlePath: 'path',
        }]}
      />);

      await waitFor(() => expect(container.getElementsByClassName('leaflet-marker-icon').length).toBeTruthy());

      fireEvent.click(container.getElementsByClassName('leaflet-marker-icon')[0]);

      expect(onChange).toHaveBeenCalledWith({
        geometry: {
          latitude: '50.000678',
          longitude: '32.003174',
          type: 'point',
        },
        properties: {
          vid: 1,
        },
      });
    });

    it('should render description', () => {
      const wrapper = render(<Map
        value={[{ geometry: { longitude: '31.004398', latitude: '50.485474', type: GeometryType.point } }]}
        overlaySearchProp="name"
        id="id"
        name="name"
        loadGeoJSON={() => of({} as any)}
        searchZoom={10}
        description="description"
        layerConfigList={layerConfigList}
      />);
      expect(wrapper.getByText('description')).toBeInTheDocument();
    });
  });
});
