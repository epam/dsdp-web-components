import {
  describe, it, expect, vi, beforeEach,
} from 'vitest';

// Import the settings factory after mocking
import settingsFactory from '../CustomMapSettings';

const store = vi.hoisted(() => ({
  baseArgs: null as any,
  restArgs: null as any,
}));

// Mock the base component form factory so it returns and captures the passed schema.
vi.mock('formiojs/components/_classes/component/Component.form', () => ({
  __esModule: true,
  default: (schema: any, ...rest: any[]) => {
    store.baseArgs = schema;
    store.restArgs = rest;
    return schema;
  },
}));

describe('CustomMapSettings', () => {
  beforeEach(() => {
    store.baseArgs = null;
    store.restArgs = null;
  });

  it('returns top-level sections including display, data, validation, api, logic, layout and conditional', () => {
    const form = settingsFactory();
    expect(Array.isArray(form)).toBe(true);

    const keys = form.map((s: any) => s.key);
    expect(keys).toContain('display');
    expect(keys).toContain('data');
    expect(keys).toContain('validation');
    expect(keys).toContain('api');
    expect(keys).toContain('logic');
    expect(keys).toContain('layout');
    expect(keys).toContain('conditional');

    // ensure base factory was invoked and captured the schema
    expect(store.baseArgs).toBeDefined();
    expect(store.baseArgs[0].key).toBe('display');
  });

  it('data contains mode select and singleValue checkbox with expected defaults', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');
    expect(data).toBeDefined();

    const mode = data.components.find((c: any) => c.key === 'mode');
    expect(mode).toBeDefined();
    expect(mode.type).toBe('select');
    expect(mode.data).toBeDefined();
    expect(Array.isArray(mode.data.values)).toBe(true);
    // ensure values contain Edit and Select items
    const labels = mode.data.values.map((v: any) => v.label);
    expect(labels).toContain('Edit');
    expect(labels).toContain('Select');
    // defaultValue should match one of the provided values
    const hasDefaultInValues = mode.data.values.some((v: any) => v.value === mode.defaultValue);
    expect(hasDefaultInValues).toBe(true);

    const singleValue = data.components.find((c: any) => c.key === 'singleValue');
    expect(singleValue).toBeDefined();
    expect(singleValue.type).toBe('checkbox');
    expect(singleValue.defaultValue).toBe(true);
  });

  it('contains overlays editgrid and mapCenter fieldset with expected defaults', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');

    const overlays = data.components.find((c: any) => c.key === 'overlays');
    expect(overlays).toBeDefined();
    expect(overlays.type).toBe('editgrid');
    expect(Array.isArray(overlays.components)).toBe(true);

    const mapCenter = data.components.find((c: any) => c.key === 'mapCenter' && c.type === 'fieldset');
    expect(mapCenter).toBeDefined();
    // drill into nested columns to find latitude and longitude defaults
    const columns = mapCenter.components.find((c: any) => c.type === 'columns');
    expect(columns).toBeDefined();
    const latitude = columns.columns[0].components.find((c: any) => c.key === 'mapCenterLatitude');
    const longitude = columns.columns[1].components.find((c: any) => c.key === 'mapCenterLongitude');
    expect(latitude.defaultValue).toBe(50);
    expect(longitude.defaultValue).toBe(32);
  });

  it('geocode fields use conditional JSON depending on geocodeEnabled', () => {
    const form = settingsFactory();
    const data = form.find((s: any) => s.key === 'data');

    const geocodeEnabled = data.components.find((c: any) => c.key === 'geocodeEnabled');
    expect(geocodeEnabled).toBeDefined();

    const geocodeSearchPlaceholder = data.components.find((c: any) => c.key === 'geocodeSearchPlaceholder');
    expect(geocodeSearchPlaceholder).toBeDefined();
    expect(geocodeSearchPlaceholder.conditional).toBeDefined();
    expect(geocodeSearchPlaceholder.conditional.json).toEqual({ '===': [{ var: 'data.geocodeEnabled' }, true] });

    const geocodeSearchUrl = data.components.find((c: any) => c.key === 'geocodeSearchUrl');
    expect(geocodeSearchUrl).toBeDefined();
    expect(geocodeSearchUrl.conditional.json).toEqual({ '===': [{ var: 'data.geocodeEnabled' }, true] });

    const geocodeMarkerRadius = data.components.find((c: any) => c.key === 'geocodeMarkerRadius');
    expect(geocodeMarkerRadius).toBeDefined();
    expect(geocodeMarkerRadius.conditional.json).toEqual({ '===': [{ var: 'data.geocodeEnabled' }, true] });
  });

  it('logic and layout sections are marked as ignored', () => {
    const form = settingsFactory();
    const logic = form.find((s: any) => s.key === 'logic');
    const layout = form.find((s: any) => s.key === 'layout');
    expect(logic).toBeDefined();
    expect(layout).toBeDefined();
    expect(logic.ignore).toBe(true);
    expect(layout.ignore).toBe(true);
  });
});
