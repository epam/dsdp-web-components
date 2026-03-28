import { GeometryObject } from 'geojson';

import { convertFromGeometry, getGeometryValue } from '../utils';
import { GeometryType } from '../types';

describe('Map utils', () => {
  describe('convertFromGeometry', () => {
    it('should convert point', () => {
      const leafletGeo = {
        features: [
          {
            geometry: {
              type: 'Point',
              coordinates: [25, 27.7],
            } as GeometryObject,
          },
        ],
      };
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.point,
            longitude: '25',
            latitude: '27.7',
          },
        },
      ];

      expect(convertFromGeometry(leafletGeo)).toEqual(formattedGeometry);
    });

    it('should convert line', () => {
      const leafletGeo = {
        features: [
          {
            geometry: {
              type: 'LineString',
              coordinates: [
                [25, 27.7],
                [24, 25.7],
              ],
            } as GeometryObject,
          },
        ],
      };
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.line,
            dots: [
              {
                longitude: '25',
                latitude: '27.7',
              },
              {
                longitude: '24',
                latitude: '25.7',
              },
            ],
          },
        },
      ];

      expect(convertFromGeometry(leafletGeo)).toEqual(formattedGeometry);
    });

    it('should convert polygon', () => {
      const leafletGeo = {
        features: [
          {
            geometry: {
              type: 'Polygon',
              coordinates: [
                [
                  [25, 27.7],
                  [24, 25.7],
                  [25, 27.7],
                ],
              ],
            } as GeometryObject,
          },
        ],
      };
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.polygon,
            dots: [
              {
                longitude: '25',
                latitude: '27.7',
              },
              {
                longitude: '24',
                latitude: '25.7',
              },
              {
                longitude: '25',
                latitude: '27.7',
              },
            ],
          },
        },
      ];

      expect(convertFromGeometry(leafletGeo)).toEqual(formattedGeometry);
    });

    it('should ignore unknown type', () => {
      const leafletGeo = {
        features: [
          {
            geometry: {
              type: 'MultiPoint',
              coordinates: [
                [25, 27.7],
                [24, 25.7],
                [25, 27.7],
              ],
            } as GeometryObject,
          },
        ],
      };
      const formattedGeometry: Array<never> = [];

      expect(convertFromGeometry(leafletGeo)).toEqual(formattedGeometry);
    });
  });

  describe('getGeometryValue', () => {
    it('should convert point', () => {
      const leafletGeo = [
        {
          type: 'Point',
          coordinates: [25, 27.7],
        } as GeometryObject,
      ];
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.point,
            longitude: '25',
            latitude: '27.7',
          },
        },
      ];

      expect(getGeometryValue(formattedGeometry)).toEqual(leafletGeo);
    });

    it('should convert line', () => {
      const leafletGeo = [
        {
          type: 'LineString',
          coordinates: [
            [25, 27.7],
            [24, 25.7],
          ],
        } as GeometryObject,
      ];
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.line,
            dots: [
              {
                longitude: '25',
                latitude: '27.7',
              },
              {
                longitude: '24',
                latitude: '25.7',
              },
            ],
          },
        },
      ];

      expect(getGeometryValue(formattedGeometry)).toEqual(leafletGeo);
    });

    it('should convert polygon', () => {
      const leafletGeo = [
        {
          type: 'Polygon',
          coordinates: [
            [
              [25, 27.7],
              [24, 25.7],
              [25, 27.7],
            ],
          ],
        } as GeometryObject,
      ];
      const formattedGeometry = [
        {
          geometry: {
            type: GeometryType.polygon,
            dots: [
              {
                longitude: '25',
                latitude: '27.7',
              },
              {
                longitude: '24',
                latitude: '25.7',
              },
              {
                longitude: '25',
                latitude: '27.7',
              },
            ],
          },
        },
      ];

      expect(getGeometryValue(formattedGeometry)).toEqual(leafletGeo);
    });
  });
});
