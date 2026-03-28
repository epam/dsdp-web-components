import {
  describe, it, expect, vi,
} from 'vitest';
import { ButtonComponent, FormComponent, FormSubmission } from '../types';
import {
  disableComponentDataCache,
  prepareFileSubmission,
  prepareSubmissions,
  isFileComponent,
  numberToString,
  modifySelectRowData,
  parseValueToNumber,
  findComponents,
  isNavigationButton,
  checkRefresh,
  transformTextCase,
  filterComponents,
  transformComponents,
  getTypeOfValue,
  prepareNavigationPath,
} from '../utils';
import { SELECTION_FIELD, ACTION_SELECTION_FIELD } from '../constants';

describe('Form utils', () => {
  it('should add noCache option to existing filer', () => {
    const component = {
      filter: 'test=test',
    } as FormComponent;
    const result = disableComponentDataCache(component);

    expect(result.filter && result.filter.indexOf('&noCache=') > 0).toBeTruthy();
  });

  it('should create filter with noCache', () => {
    const component = {} as FormComponent;
    const result = disableComponentDataCache(component);

    expect(result.filter && result.filter.indexOf('noCache=') === 0).toBeTruthy();
  });

  it('should clear from file submission all except id and hash', () => {
    const components = [
      {
        type: 'file',
        key: 'file',
      } as FormComponent,
    ];
    const submissions = {
      data: {
        file: [{
          size: 12345,
          name: 'someFileName.doc',
          data: {
            id: 'someId',
            checksum: 'someHash',
            name: 'someName',
            size: 12345,
          },
        }],
      },
    } as FormSubmission;
    expect(prepareFileSubmission(components, submissions)).toStrictEqual({
      data: {
        file: [{
          id: 'someId',
          checksum: 'someHash',
        }],
      },
    });
  });

  it('should clear file data inside fieldsetLatest to short format', () => {
    const components = [
      {
        type: 'fieldsetLatest',
        key: 'fieldsetLatest',
        components: [
          {
            type: 'fileLatest',
            key: 'fileInFieldset',
          },
        ],
      } as unknown as FormComponent,
    ];
    const submissions = {
      data: {
        fileInFieldset: [{
          size: 99999,
          name: 'document.pdf',
          data: {
            id: 'fileId123',
            checksum: 'abc123hash',
            name: 'document.pdf',
            size: 99999,
          },
        }],
      },
    } as FormSubmission;
    expect(prepareFileSubmission(components, submissions)).toStrictEqual({
      data: {
        fileInFieldset: [{
          id: 'fileId123',
          checksum: 'abc123hash',
        }],
      },
    });
  });

  it('should clear file data inside columns inside fieldsetLatest to short format', () => {
    const components = [
      {
        type: 'fieldsetLatest',
        key: 'fieldsetLatest',
        components: [
          {
            type: 'columnsLatest',
            key: 'columnsLatest',
            columns: [
              {
                components: [
                  {
                    type: 'fileLatest',
                    key: 'fileInColumnsInFieldset',
                  },
                ],
              },
            ],
          },
        ],
      } as unknown as FormComponent,
    ];
    const submissions = {
      data: {
        fileInColumnsInFieldset: [{
          size: 55555,
          name: 'nested-file.pdf',
          data: {
            id: 'nestedFileId',
            checksum: 'nestedHash',
            name: 'nested-file.pdf',
            size: 55555,
          },
        }],
      },
    } as FormSubmission;
    expect(prepareFileSubmission(components, submissions)).toStrictEqual({
      data: {
        fileInColumnsInFieldset: [{
          id: 'nestedFileId',
          checksum: 'nestedHash',
        }],
      },
    });
  });

  describe('prepareSubmissions', () => {
    describe('Day component', () => {
      it('should correct format date Day component with isFormData', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
            dayFirst: false,
          } as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '03/12/2021',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            dateTime: '2021-03-12',
          },
        });
      });
      it('should correct format date Day component with isFormData and dayFirst', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
            dayFirst: true,
          } as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '12/03/2021',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            dateTime: '2021-03-12',
          },
        });
      });

      it('should correct format date Day component', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
          } as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '2021-03-12',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions)).toStrictEqual({
          data: {
            dateTime: '03/12/2021',
          },
        });
      });
      it('should correct format date Day component with dayFirst', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
            dayFirst: true,
          } as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '2021-03-12',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions)).toStrictEqual({
          data: {
            dateTime: '12/03/2021',
          },
        });
      });
      it('should return undefined', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
            dayFirst: true,
          } as FormComponent,
        ];
        const submissions = undefined;
        expect(prepareSubmissions(components, submissions)).toBe(undefined);
      });

      it('should return null on empty form io value', () => {
        const components = [
          {
            type: 'day',
            key: 'dateTime',
            dayFirst: true,
          } as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '00/00/0000',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toEqual({
          data: {
            dateTime: null,
          },
        });
      });
    });

    describe('Fieldset', () => {
      it('should format components inside fieldset', () => {
        const components = [
          {
            type: 'fieldsetLatest',
            components: [
              {
                type: 'day',
                key: 'dateTime',
                dayFirst: false,
              } as FormComponent,
            ],
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            dateTime: '03/12/2021',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            dateTime: '2021-03-12',
          },
        });
      });
    });

    describe('EditGrid', () => {
      it('should leave only selected values', () => {
        const components = [
          {
            type: 'editgridLatest',
            key: 'editgridLatest',
            components: [
              {
                type: 'textfield',
                key: 'texfield',
              } as FormComponent,
            ],
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            editgridLatest: [
              { textfield: 'test1' },
              { textfield: 'test2', [SELECTION_FIELD]: true },
              { textfield: 'test3', [SELECTION_FIELD]: true },
            ],
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            editgridLatest: [
              { textfield: 'test2' },
              { textfield: 'test3' },
            ],
          },
        });
      });

      it('should leave only value with action', () => {
        const components = [
          {
            type: 'editgridLatest',
            key: 'editgridLatest',
            components: [
              {
                type: 'textfield',
                key: 'texfield',
              } as FormComponent,
            ],
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            editgridLatest: [
              { textfield: 'test1' },
              { textfield: 'test2', [ACTION_SELECTION_FIELD]: true },
              { textfield: 'test3' },
            ],
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            editgridLatest: [
              { textfield: 'test2' },
            ],
          },
        });
      });

      it('should filter out selection fields', () => {
        const components = [
          {
            type: 'editgridLatest',
            key: 'editgridLatest',
            components: [
              {
                type: 'textfield',
                key: 'texfield',
              } as FormComponent,
            ],
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            editgridLatest: [
              { textfield: 'test1' },
              { textfield: 'test2', [ACTION_SELECTION_FIELD]: true },
              { textfield: 'test3' },
            ],
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions)).toStrictEqual({
          data: {
            editgridLatest: [
              { textfield: 'test1' },
              { textfield: 'test2' },
              { textfield: 'test3' },
            ],
          },
        });
      });
    });

    describe('Textfield', () => {
      it('should trim spaces', () => {
        const components = [
          {
            type: 'textfieldLatest',
            key: 'textfield',
            trimSpaces: true,
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            textfield: '   text   ',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            textfield: 'text',
          },
        });
      });

      it('should trim spaces inside columns', () => {
        const components = [
          {
            type: 'columnsLatest',
            key: 'col',
            columns: [
              {
                width: '6',
                components: [
                  {
                    type: 'textfieldLatest',
                    key: 'textfield',
                    trimSpaces: true,
                  },
                ],
              },
            ],
          },
        ] as unknown as Array<FormComponent>;
        const submissions = {
          data: {
            textfield: '   text   ',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            textfield: 'text',
          },
        });
      });

      it('should trim spaces inside table', () => {
        const components = [
          {
            type: 'tableLatest',
            key: 'tab',
            numRows: 3,
            numCols: 3,
            rows: [
              [
                {
                  components: [
                    {
                      type: 'textfieldLatest',
                      key: 'textfield',
                      trimSpaces: true,
                    },
                  ],
                },
                { components: [] },
                { components: [] },
              ],
              [
                { components: [] },
                { components: [] },
                { components: [] },
              ],
              [
                { components: [] },
                { components: [] },
                { components: [] },
              ],
            ],
          },
        ] as unknown as Array<FormComponent>;
        const submissions = {
          data: {
            textfield: '   text   ',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            textfield: 'text',
          },
        });
      });

      it('should leave only numbers on phone input', () => {
        const components = [
          {
            type: 'textfieldLatest',
            key: 'textfield',
            phoneInput: true,
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            textfield: '+38(044)9992233',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: true })).toStrictEqual({
          data: {
            textfield: '380449992233',
          },
        });
      });

      it('should correctly interpret mask on phone input', () => {
        const components = [
          {
            type: 'textfieldLatest',
            key: 'textfield',
            phoneInput: true,
            inputMask: '+38(099)999-99-99',
          } as unknown as FormComponent,
        ];
        const submissions = {
          data: {
            textfield: '380449992233',
          },
        } as FormSubmission;
        expect(prepareSubmissions(components, submissions, { isFormData: false })).toStrictEqual({
          data: {
            textfield: '+38(044)999-22-33',
          },
        });
      });
    });
  });

  describe('isFileComponent', () => {
    it('should return true', () => {
      expect(isFileComponent('file')).toEqual(true);
    });
    it('should return false', () => {
      expect(isFileComponent('text')).toEqual(false);
    });
  });

  describe('numberToString', () => {
    it('should convert number to string', () => {
      expect(numberToString(43)).toEqual('43');
    });
    it('shouldn\'t convert value', () => {
      expect(numberToString('text')).toEqual('text');
    });
  });

  describe('modifySelectRowData', () => {
    it('should return unmodified row', () => {
      expect(modifySelectRowData({} as any, {} as any, { select: 'some value' })).toEqual({ select: 'some value' });
    });
    it('should return unmodified row, because type of componet is not equal select', () => {
      const component = { conditional: { when: 'textfield' } } as unknown as FormComponent;
      const root = { form: { components: [{} as FormComponent] }, options: {} };
      expect(modifySelectRowData(
        component,
        root,
        { select: 'some value' },
      )).toEqual({ select: 'some value' });
    });
    it('should return modified row', () => {
      const component = { conditional: { when: 'select' } } as unknown as FormComponent;
      const root = {
        form: {
          components: [
            { key: 'select', type: 'select', valueProperty: 'title' } as FormComponent],
        },
        options: {},
      };
      expect(modifySelectRowData(
        component,
        root,
        { select: { title: 'some value' } },
      )).toEqual({ select: 'some value' });
    });
  });

  describe('parseValueToNumber', () => {
    it('should parse value with comma to Number', () => {
      expect(parseValueToNumber('55,25')).toEqual(55.25);
    });
    it('should parse value with spaces to Number', () => {
      expect(parseValueToNumber('35 945 959')).toEqual(35945959);
    });
    it('should parse value with zero to Number', () => {
      expect(parseValueToNumber('0')).toEqual(0);
    });
  });

  describe('findComponents', () => {
    it('should return undefined', () => {
      const components = [
        {
          type: 'button',
          label: 'Submit',
        },
      ] as FormComponent[];

      const columnsComponets = [
        {
          label: 'Columns',
          columns: [
            {
              components: [{
                label: 'Text Field',
                key: 'textField',
                type: 'textfield',
              }],
            },
            {
              components: [],
            },
          ],
        },
      ];

      const tableComponent = [
        {
          label: 'Table',
          key: 'table',
          type: 'table',
          numRows: 1,
          numCols: 2,
          rows: [
            [
              {
                components: [],
              },
              {
                components: [],
              },
            ],
          ],
        },
      ];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);

      expect(findComponents<ButtonComponent>(
        [],
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);

      expect(findComponents<ButtonComponent>(
        {} as FormComponent[],
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);

      expect(findComponents<ButtonComponent>(
        null as unknown as FormComponent[],
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);

      expect(findComponents<ButtonComponent>(
        columnsComponets as unknown as FormComponent[],
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);

      expect(findComponents<ButtonComponent>(
        tableComponent as unknown as FormComponent[],
        (component) => isNavigationButton(component.action),
      )).toEqual(undefined);
    });

    it('should return array of one button with navigation action', () => {
      const components = [
        {
          type: 'button',
          label: 'Submit',
          action: 'navigation',
        },
      ] as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual(components);
    });

    it('should return array of two button with navigation action from columns component', () => {
      const components = [
        {
          label: 'Columns',
          columns: [
            {
              components: [
                {
                  type: 'button',
                  label: 'Submit 1',
                  action: 'navigation',
                },
              ],
            },
            {
              components: [
                {
                  type: 'button',
                  label: 'Submit 2',
                  action: 'navigation',
                },
              ],
            },
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          action: 'submit',
        },
      ] as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 2',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of four button with navigation action from columns component with nested columns', () => {
      const components = [
        {
          label: 'Columns',
          columns: [
            {
              components: [
                {
                  label: 'Columns',
                  columns: [
                    {
                      components: [
                        {
                          type: 'button',
                          label: 'Submit 1',
                          action: 'navigation',
                        },
                      ],
                    },
                    {
                      components: [
                        {
                          type: 'button',
                          label: 'Submit 2',
                          action: 'navigation',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
            {
              components: [
                {
                  label: 'Columns',
                  columns: [
                    {
                      components: [
                        {
                          type: 'button',
                          label: 'Submit 3',
                          action: 'navigation',
                        },
                      ],
                    },
                    {
                      components: [
                        {
                          type: 'button',
                          label: 'Submit 4',
                          action: 'navigation',
                        },
                      ],
                    },
                  ],
                },
              ],
            },
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          action: 'submit',
        },
      ] as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 2',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 3',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 4',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of one button with navigation action from columns component with nested editgrid', () => {
      const components = [
        {
          label: 'Columns',
          columns: [
            {
              components: [
                {
                  label: 'Edit Grid',
                  type: 'editgrid',
                  components: [
                    {
                      type: 'button',
                      label: 'Submit 1',
                      action: 'navigation',
                    },
                  ],
                },
              ],

            },
            {
              components: [],
            },
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
        },
      ] as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of one button with navigation action from editgrid', () => {
      const components = [
        {
          label: 'Edit Grid',
          key: 'editGrid',
          type: 'editgrid',
          components: [
            {
              label: 'Submit 1',
              type: 'button',
              action: 'navigation',
            },
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
        },
      ] as unknown as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of two button with navigation action from table', () => {
      const components = [
        {
          label: 'Table',
          type: 'table',
          numRows: 1,
          numCols: 2,
          rows: [
            [
              {
                components: [
                  {
                    type: 'button',
                    label: 'Submit 1',
                    action: 'navigation',
                  },
                ],
              },
              {
                components: [
                  {
                    type: 'button',
                    label: 'Submit 2',
                    action: 'navigation',
                  },
                ],
              },
            ],
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
        },
      ] as unknown as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 2',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of two button with navigation action from nested table', () => {
      const components = [
        {
          label: 'Table',
          key: 'table',
          type: 'table',
          numRows: 1,
          numCols: 2,
          rows: [
            [
              {
                components: [
                  {
                    label: 'Table',
                    key: 'table1',
                    type: 'table',
                    numRows: 1,
                    numCols: 2,
                    rows: [
                      [
                        {
                          components: [
                            {
                              label: 'Submit 1',
                              type: 'button',
                              action: 'navigation',
                            },
                          ],
                        },
                        {
                          components: [
                            {
                              label: 'Submit 2',
                              type: 'button',
                              action: 'navigation',
                            },
                          ],
                        },
                      ],
                    ],
                  },
                ],
              },
              {
                components: [],
              },
            ],
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
        },
      ] as unknown as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 2',
          action: 'navigation',
        },
      ]);
    });

    it('should return array of two button with navigation action from nested editgrid', () => {
      const components = [
        {
          label: 'Table',
          key: 'table',
          type: 'table',
          numRows: 1,
          numCols: 2,
          rows: [
            [
              {
                components: [
                  {
                    label: 'Edit Grid',
                    key: 'editGrid',
                    type: 'editgrid',
                    components: [
                      {
                        label: 'Submit 1',
                        type: 'button',
                        action: 'navigation',
                      },
                      {
                        label: 'Submit 2',
                        type: 'button',
                        action: 'navigation',
                      },
                    ],
                  },
                ],
              },
              {
                components: [],
              },
            ],
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
        },
      ] as unknown as FormComponent[];
      expect(findComponents<ButtonComponent>(
        components,
        (component) => isNavigationButton(component.action),
      )).toEqual([
        {
          type: 'button',
          label: 'Submit 1',
          action: 'navigation',
        },
        {
          type: 'button',
          label: 'Submit 2',
          action: 'navigation',
        },
      ]);
    });
  });

  describe('checkRefresh', () => {
    it('should refresh taking parent into account', () => {
      const componentInstance = {
        refresh: vi.fn(),
        inContext: () => true,
      };

      checkRefresh.call(componentInstance, 'editGrid.textfield', {
        instance: {
          path: 'changePath',
          key: 'textfield',
          input: true,
          options: {
            parentPath: 'editGrid',
          },
          parent: {
            key: 'editGrid',
            options: {},
            parent: {
              options: {},
            },
          },
        },
      }, {});

      expect(componentInstance.refresh).toHaveBeenCalled();
    });
  });

  describe('transformTextCase', () => {
    it('should calculate correct lowercase', () => {
      expect(transformTextCase('AbC', 'lowercase')).toEqual('abc');
    });

    it('should calculate correct mixcase', () => {
      expect(transformTextCase('aBc', 'mixed')).toEqual('aBc');
    });

    it('should calculate correct uppercase', () => {
      expect(transformTextCase('AbC', 'uppercase')).toEqual('ABC');
    });
  });

  describe('filterComponents', () => {
    it('should return empty array', () => {
      const components = [
        {
          label: 'Text Field',
          key: 'textField',
          type: 'textfield',
        },
      ] as FormComponent[];

      expect(filterComponents(
        components,
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual([]);
    });

    it('should return empty array', () => {
      const components = [
        {
          label: 'Text Field',
          key: 'textField',
          type: 'textfield',
        },
      ] as FormComponent[];

      expect(filterComponents(
        components,
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual([]);
    });

    it('should return array of buttons', () => {
      const components = [
        {
          type: 'button',
          label: 'Submit',
        },
        {
          type: 'button',
          label: 'Submit2',
        },
      ] as FormComponent[];

      expect(filterComponents(
        components,
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual(components);
    });

    it('should return filtered table component are includes only button component', () => {
      const components = [
        {
          label: 'Table',
          cellAlignment: 'left',
          key: 'table',
          type: 'table',
          input: false,
          tableView: false,
          rows: [
            [
              {
                components: [
                  {
                    label: 'Text Field',
                    tableView: true,
                    key: 'textField',
                    type: 'textfield',
                    input: true,
                  },
                ],
              },
              {
                components: [
                  {
                    label: 'Submit',
                    showValidations: false,
                    tableView: false,
                    key: 'submit1',
                    type: 'button',
                    input: true,
                  },
                ],
              },
              {
                components: [],
              },
            ],
            [
              {
                components: [],
              },
              {
                components: [],
              },
              {
                components: [],
              },
            ],
            [
              {
                components: [],
              },
              {
                components: [],
              },
              {
                components: [],
              },
            ],
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
          disableOnInvalid: true,
          input: true,
          tableView: false,
        },
      ] as FormComponent[];

      expect(filterComponents(
        components,
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual([
          {
            label: 'Table',
            cellAlignment: 'left',
            key: 'table',
            type: 'table',
            input: false,
            tableView: false,
            rows: [
              [
                {
                  components: [],
                },
                {
                  components: [
                    {
                      label: 'Submit',
                      showValidations: false,
                      tableView: false,
                      key: 'submit1',
                      type: 'button',
                      input: true,
                    },
                  ],
                },
                {
                  components: [],
                },
              ],
              [
                {
                  components: [],
                },
                {
                  components: [],
                },
                {
                  components: [],
                },
              ],
              [
                {
                  components: [],
                },
                {
                  components: [],
                },
                {
                  components: [],
                },
              ],
            ],
          },
          {
            type: 'button',
            label: 'Submit',
            key: 'submit',
            disableOnInvalid: true,
            input: true,
            tableView: false,
          },
        ]);
    });

    it('should return filtered editgrid component are includes only button component', () => {
      const components = [
        {
          label: 'Edit Grid',
          tableView: false,
          rowDrafts: false,
          key: 'editGrid',
          type: 'editgrid',
          displayAsTable: false,
          input: true,
          components: [
            {
              label: 'Text Field',
              tableView: true,
              key: 'textField',
              type: 'textfield',
              input: true,
            },
            {
              label: 'Submit',
              showValidations: false,
              tableView: false,
              key: 'submit',
              type: 'button',
              input: true,
            },
          ],
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
          disableOnInvalid: true,
          input: true,
          tableView: false,
        },
      ];

      expect(filterComponents(
        components as unknown as FormComponent[],
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual([
          {
            label: 'Edit Grid',
            tableView: false,
            rowDrafts: false,
            key: 'editGrid',
            type: 'editgrid',
            displayAsTable: false,
            input: true,
            components: [
              {
                label: 'Submit',
                showValidations: false,
                tableView: false,
                key: 'submit',
                type: 'button',
                input: true,
              },
            ],
          },
          {
            type: 'button',
            label: 'Submit',
            key: 'submit',
            disableOnInvalid: true,
            input: true,
            tableView: false,
          },
        ]);
    });

    it('should return filtered column component are includes only button component', () => {
      const components = [
        {
          label: 'Columns',
          columns: [
            {
              components: [
                {
                  label: 'Text Field',
                  tableView: true,
                  key: 'textField',
                  type: 'textfield',
                  input: true,
                },
              ],
              width: 6,
              offset: 0,
              push: 0,
              pull: 0,
              size: 'md',
              currentWidth: 6,
            },
            {
              components: [
                {
                  label: 'Submit',
                  showValidations: false,
                  tableView: false,
                  key: 'submit1',
                  type: 'button',
                  input: true,
                },
              ],
              width: 6,
              offset: 0,
              push: 0,
              pull: 0,
              size: 'md',
              currentWidth: 6,
            },
          ],
          key: 'columns',
          type: 'columns',
          input: false,
          tableView: false,
        },
        {
          type: 'button',
          label: 'Submit',
          key: 'submit',
          disableOnInvalid: true,
          input: true,
          tableView: false,
        },
      ] as FormComponent[];

      expect(filterComponents(
        components,
        (component: FormComponent) => component.type === 'button',
      ))
        .toEqual([
          {
            label: 'Columns',
            columns: [
              {
                components: [],
                width: 6,
                offset: 0,
                push: 0,
                pull: 0,
                size: 'md',
                currentWidth: 6,
              },
              {
                components: [
                  {
                    label: 'Submit',
                    showValidations: false,
                    tableView: false,
                    key: 'submit1',
                    type: 'button',
                    input: true,
                  },
                ],
                width: 6,
                offset: 0,
                push: 0,
                pull: 0,
                size: 'md',
                currentWidth: 6,
              },
            ],
            key: 'columns',
            type: 'columns',
            input: false,
            tableView: false,
          },
          {
            type: 'button',
            label: 'Submit',
            key: 'submit',
            disableOnInvalid: true,
            input: true,
            tableView: false,
          },
        ]);
    });
  });

  describe('transformComponents', () => {
    const transformer = (component: FormComponent) => {
      return {
        ...component,
        newProp: 'newProp',
      };
    };
    const components = [
      {
        type: 'button',
        label: 'Submit',
      },
    ] as FormComponent[];
    const columnsComponents = [
      {
        label: 'Columns',
        columns: [
          {
            components: [{
              label: 'Text Field',
              key: 'textField',
              type: 'textfield',
            }],
          },
          {
            components: [],
          },
        ],
      },
    ] as FormComponent[];
    const tableComponents = [
      {
        label: 'Table',
        key: 'table',
        type: 'table',
        numRows: 1,
        numCols: 2,
        rows: [
          [
            {
              components: [{
                label: 'Text Field',
                key: 'textField',
                type: 'textfield',
              }],
            },
            {
              components: [],
            },
          ],
        ],
      },
    ] as unknown as FormComponent[];

    it('should transform plain components', () => {
      expect(transformComponents(components, transformer)).toEqual([
        {
          type: 'button',
          label: 'Submit',
          newProp: 'newProp',
        },
      ]);
    });

    it('should transform components with columns', () => {
      expect(transformComponents(columnsComponents, transformer)).toEqual([
        {
          label: 'Columns',
          columns: [
            {
              components: [{
                label: 'Text Field',
                key: 'textField',
                type: 'textfield',
                newProp: 'newProp',
              }],
            },
            {
              components: [],
            },
          ],
          newProp: 'newProp',
        },
      ]);
    });

    it('should transform table components', () => {
      expect(transformComponents(tableComponents, transformer)).toEqual([
        {
          label: 'Table',
          key: 'table',
          type: 'table',
          numRows: 1,
          numCols: 2,
          newProp: 'newProp',
          rows: [
            [
              {
                components: [{
                  label: 'Text Field',
                  key: 'textField',
                  type: 'textfield',
                  newProp: 'newProp',
                }],
              },
              {
                components: [],
              },
            ],
          ],
        },
      ]);
    });
  });
  describe('getTypeOfValue', () => {
    it('should return string', () => {
      expect(getTypeOfValue('test')).toEqual('string');
    });
    it('should return number', () => {
      expect(getTypeOfValue(1)).toEqual('number');
    });
    it('should return array', () => {
      expect(getTypeOfValue([])).toEqual('array');
    });
    it('should return object', () => {
      expect(getTypeOfValue({})).toEqual('object');
    });
    it('should return boolean', () => {
      expect(getTypeOfValue(true)).toEqual('boolean');
    });
    it('should return null', () => {
      expect(getTypeOfValue(null)).toEqual('number');
    });
    it('should return undefined', () => {
      expect(getTypeOfValue(undefined)).toEqual('undefined');
    });
  });

  describe('prepareNavigationPath', () => {
    it('should return the same path when no placeholders are present', () => {
      const formData = { data: {} } as FormSubmission<Record<string, unknown>>;
      const path = '/static/path';
      expect(prepareNavigationPath(formData, path)).toBe('/static/path');
    });

    it('should replace simple and nested placeholders from form data', () => {
      const formData = {
        data: {
          name: 'John',
          user: { id: '42' },
        },
      } as FormSubmission<{
        name: string;
        user: { id: string };
      }>;
      const path = '/users/{user.id}/hello/{name}';
      expect(prepareNavigationPath(formData, path)).toBe('/users/42/hello/John');
    });

    it('should replace multiple placeholders using propertyPath (array element data)', () => {
      const formData = {
        data: {
          componentKey: 'items',
          items: [
            { id: 1, slug: 'first' },
            { id: 2, slug: 'second' },
          ],
        },
      } as FormSubmission<{
        componentKey: string;
        items: Array<{ id: number; slug: string }>;
      }>;
      const path = '/go/{slug}/{id}';
      expect(prepareNavigationPath(formData, path, 'items[0]')).toBe('/go/first/1');
      expect(prepareNavigationPath(formData, path, 'items[1]')).toBe('/go/second/2');
    });

    it('should handle unknown placeholders (keeps JS replace behavior)', () => {
      const formData = { data: {} } as FormSubmission<Record<string, unknown>>;
      const path = '/missing/{unknown}';
      // When the value is undefined, String(undefined) === 'undefined' for replacement in current implementation.
      expect(prepareNavigationPath(formData, path)).toBe('/missing/undefined');
    });
  });
});
