import {
  describe, it, expect,
} from 'vitest';
import { SelectComponent } from '#web-components/components/Form/types';
import CustomAutocomplete from '../CustomAutocomplete';

const ITEM = { value: 'Item name' };

describe('CustomAutocomplete', () => {
  function createInstanceCustomAutocomplete(component: SelectComponent) {
    return new CustomAutocomplete(component as SelectComponent, {}, null);
  }

  it('should formatted value when component dataSrc equal url', () => {
    const customAutocomplete = createInstanceCustomAutocomplete({ dataSrc: 'url', multiple: true } as SelectComponent);

    customAutocomplete.optionsService.data$.next({ list: [ITEM], isLoading: false });
    expect(customAutocomplete.getOptions()).toEqual([{ label: ITEM, originalValue: ITEM, value: 'Item name' }]);
  });

  it('should formatted value when component dataSrc equal url with custom filter', () => {
    const customAutocomplete = createInstanceCustomAutocomplete({
      dataSrc: 'url',
      multiple: true,
      customFilter: 'show = +option.date.split(\'-\')[2] % 2;',
      // template: '{{ item.name }}',
      valueProperty: 'date',
    } as unknown as SelectComponent);

    customAutocomplete.optionsService.data$.next({
      list: [
        {
          date: '2022-01-01',
          name: 'New Year',
        },
        {
          date: '2022-08-24',
          name: 'Independence day',
        },
      ],
      isLoading: false,
    });
    expect(customAutocomplete.getOptions()).toEqual([{
      label: {
        date: '2022-01-01',
        name: 'New Year',
      },
      originalValue: {
        date: '2022-01-01',
        name: 'New Year',
      },
      value: '2022-01-01',
    }]);
  });

  it('should formatted value when component dataSrc equal custom', () => {
    const customAutocomplete = createInstanceCustomAutocomplete(
      { dataSrc: 'custom', multiple: true } as SelectComponent,
    );
    customAutocomplete.optionsService.data$.next({ list: [ITEM], isLoading: false });
    expect(customAutocomplete.getOptions()).toEqual([{ label: ITEM, originalValue: ITEM, value: 'Item name' }]);
  });

  it('should formatted value when component dataSrc equal values', () => {
    const customAutocomplete = createInstanceCustomAutocomplete(
      { dataSrc: 'values', data: { values: [ITEM] }, multiple: true } as SelectComponent,
    );
    customAutocomplete.optionsService.data$.next({ list: [ITEM], isLoading: false });
    expect(customAutocomplete.getOptions()).toEqual([{ label: ITEM, originalValue: ITEM, value: 'Item name' }]);
  });
});
