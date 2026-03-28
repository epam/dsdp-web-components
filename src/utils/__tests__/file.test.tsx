import { describe, it, expect } from 'vitest';
import {
  FileFullResponse,
  FileShortResponse,
  Form,
  FileMetadata,
  TaskData,
} from '#web-components/components/Form/types';
import {
  fillFilesMetadata,
  getFileIdsWithoutMetadata,
  getFormFileKeys,
  findDataByKey,
} from '#web-components/utils/file';

describe('Form file input utils', () => {
  const form: Form = {
    name: 'testForm',
    components: [
      {
        type: 'textfield',
        key: 'someTextKey',
      },
      {
        type: 'file',
        key: 'someFileKey1',
      },
      {
        type: 'file',
        key: 'someFileKey2',
      },
    ],
  } as Form;

  const table = {
    type: 'table',
    key: 'someTableKey1',
    rows: [[
      {
        components: [
          {
            type: 'file',
            key: 'nestedFileKey1',
          },
        ],
      },
    ]],
  };

  const column = {
    type: 'column',
    key: 'someColumnKey1',
    columns: [
      {
        components: [
          {
            type: 'file',
            key: 'nestedFileKey1',
          },
        ],
      },
    ],
  };

  const nestedForm = {
    ...form,
    components: [...form.components, {
      type: 'editgrid',
      components: [
        {
          type: 'file',
          key: 'nestedFileKey1',
        },
      ],
    }],
  } as Form;

  const nestedFormWithTable = {
    ...form,
    components: [...form.components, {
      type: 'editgrid',
      components: [table],
    }],
  } as Form;

  const nestedFormWithColumn = {
    ...form,
    components: [...form.components, {
      type: 'editgrid',
      components: [column],
    }],
  } as Form;

  const dataVariables = {
    someFileKey1: [
      {
        id: 'someId1',
        checksum: 'someHash1',
      },
    ],
    someFileKey2: [
      {
        name: 'someFileName',
        url: 'someFileUrl',
        id: 'someId2',
      },
      {
        name: 'someFileName3',
        url: 'someFileUr3',
        id: 'someId3',
      },
    ],
  } as unknown as TaskData<Record<string, Partial<FileFullResponse & FileShortResponse>[]>>;

  const nestedDataVariables = {
    ...dataVariables,
    editGrid: [
      {
        nestedFileKey1: [
          {
            id: 'someId1',
            checksum: 'someHash1',
          },
          {
            id: 'someId2',
            checksum: 'someHash2',
          },
        ],
      },
    ],
  };

  describe('getFormFileKeys', () => {
    it('should extract file keys from form definition', () => {
      const keys = getFormFileKeys(form);
      expect(keys).toStrictEqual(['someFileKey1', 'someFileKey2']);
    });

    it('should extract file keys with nested editgrid', () => {
      const keys = getFormFileKeys(nestedForm);
      expect(keys).toStrictEqual(['someFileKey1', 'someFileKey2', 'nestedFileKey1']);
    });

    it('should extract file keys with nested table component', () => {
      const keys = getFormFileKeys(nestedFormWithTable);
      expect(keys).toStrictEqual(['someFileKey1', 'someFileKey2', 'nestedFileKey1']);
    });

    it('should extract file keys with nested column component', () => {
      const keys = getFormFileKeys(nestedFormWithColumn);
      expect(keys).toStrictEqual(['someFileKey1', 'someFileKey2', 'nestedFileKey1']);
    });

    it('returns empty array when there are no file components', () => {
      const noFilesForm: Form = {
        name: 'noFiles',
        components: [{ type: 'textfield', key: 'text' }],
      } as unknown as Form;

      expect(getFormFileKeys(noFilesForm)).toEqual([]);
    });
  });

  describe('fillFilesMetadata', () => {
    it('should fill files data with provided metadata', () => {
      const fileMetadata: FileMetadata[] = [
        {
          id: 'someId1',
          checksum: 'someHash1',
          name: 'someFileName',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl',
        },
        {
          id: 'someId2',
          checksum: 'someHash2',
          name: 'someFileName2',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl2',
        },
      ];
      const taskData = fillFilesMetadata(fileMetadata, dataVariables, form);
      expect(taskData).toStrictEqual({
        someFileKey1: [
          {
            data: {
              checksum: 'someHash1',
              id: 'someId1',
              name: 'someFileName',
              size: 424242,
              type: 'someFileType',
              url: 'someFileUrl',
            },
            name: 'someFileName',
            originalName: 'someFileName',
            size: 424242,
            url: 'someFileUrl',
          },
        ],
        someFileKey2: [
          {
            data: {
              checksum: 'someHash2',
              id: 'someId2',
              name: 'someFileName2',
              size: 424242,
              type: 'someFileType',
              url: 'someFileUrl2',
            },
            name: 'someFileName2',
            originalName: 'someFileName2',
            size: 424242,
            url: 'someFileUrl2',
          },
        ],
      });
    });

    it('files data should not contain files without metadata', () => {
      const fileMetadata: FileMetadata[] = [
        {
          id: 'someId1',
          checksum: 'someHash1',
          name: 'someFileName',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl',
        },
        {
          id: 'someId2',
          checksum: 'someHash2',
          name: 'someFileName2',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl2',
        },
      ];
      const taskData = fillFilesMetadata(
        fileMetadata,
        { ...dataVariables, fileKey5: [{ id: 'id5', checksum: '5checksum' }] },
        {
          ...form,
          components: [
            ...form.components,
            {
              type: 'file',
              key: 'fileKey5',
            },
          ],
        } as Form,
      );
      expect(taskData.fileKey5).toEqual([]);
    });

    it('should fill nested files data with provided metadata', () => {
      const fileMetadata: FileMetadata[] = [
        {
          id: 'someId1',
          checksum: 'someHash1',
          name: 'someFileName',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl',
        },
        {
          id: 'someId2',
          checksum: 'someHash2',
          name: 'someFileName2',
          size: 424242,
          type: 'someFileType',
          url: 'someFileUrl2',
        },
      ];
      const taskData = fillFilesMetadata(fileMetadata, nestedDataVariables, nestedForm);
      expect(taskData).toStrictEqual({
        someFileKey1: [
          {
            data: {
              checksum: 'someHash1',
              id: 'someId1',
              name: 'someFileName',
              size: 424242,
              type: 'someFileType',
              url: 'someFileUrl',
            },
            name: 'someFileName',
            originalName: 'someFileName',
            size: 424242,
            url: 'someFileUrl',
          },
        ],
        someFileKey2: [
          {
            data: {
              checksum: 'someHash2',
              id: 'someId2',
              name: 'someFileName2',
              size: 424242,
              type: 'someFileType',
              url: 'someFileUrl2',
            },
            name: 'someFileName2',
            originalName: 'someFileName2',
            size: 424242,
            url: 'someFileUrl2',
          },
        ],
        editGrid: [
          {
            nestedFileKey1: [
              {
                data: {
                  checksum: 'someHash1',
                  id: 'someId1',
                  name: 'someFileName',
                  size: 424242,
                  type: 'someFileType',
                  url: 'someFileUrl',
                },
                name: 'someFileName',
                originalName: 'someFileName',
                size: 424242,
                url: 'someFileUrl',
              },
              {
                data: {
                  checksum: 'someHash2',
                  id: 'someId2',
                  name: 'someFileName2',
                  size: 424242,
                  type: 'someFileType',
                  url: 'someFileUrl2',
                },
                name: 'someFileName2',
                originalName: 'someFileName2',
                size: 424242,
                url: 'someFileUrl2',
              },
            ],
          },
        ],
      });
    });

    it('returns empty arrays when no metadata provided', () => {
      const result = fillFilesMetadata([], dataVariables, form);
      expect(result.someFileKey1).toEqual([]);
      expect(result.someFileKey2).toEqual([]);
    });

    it('ignores ids that do not exist in metadata', () => {
      const fileMetadata: FileMetadata[] = [
        {
          id: 'unknown',
          checksum: 'x',
          name: 'x',
          size: 1,
          type: 'x',
          url: 'x',
        },
      ];
      const result = fillFilesMetadata(fileMetadata, dataVariables, form);
      expect(result.someFileKey1).toEqual([]);
      expect(result.someFileKey2).toEqual([]);
    });
  });

  describe('findDataByKey', () => {
    it('should find correct data', () => {
      expect(findDataByKey(nestedDataVariables, 'nestedFileKey1')).toEqual([
        {
          key: 'nestedFileKey1',
          data: [
            {
              id: 'someId1',
              checksum: 'someHash1',
            },
            {
              checksum: 'someHash2',
              id: 'someId2',
            },
          ],
        },
      ]);
    });

    it('returns empty array when key not found', () => {
      expect(findDataByKey(nestedDataVariables, 'missingKey')).toEqual([]);
    });
  });

  describe('getFileIdsWithoutMetadata', () => {
    it('should extract ids of file type data only without metadata', () => {
      const ids = getFileIdsWithoutMetadata(form, dataVariables);
      expect(ids).toStrictEqual([
        { id: 'someId1', fieldName: 'someFileKey1' },
        { id: 'someId2', fieldName: 'someFileKey2' },
        { id: 'someId3', fieldName: 'someFileKey2' },
      ]);
    });

    it('ignores non-file keys from data variables', () => {
      const ids = getFileIdsWithoutMetadata(form, {
        ...dataVariables,
        someTextKey: 'hello',
      } as unknown as TaskData<Record<string, Partial<FileFullResponse & FileShortResponse>[]>>);
      expect(ids).toStrictEqual([
        { id: 'someId1', fieldName: 'someFileKey1' },
        { id: 'someId2', fieldName: 'someFileKey2' },
        { id: 'someId3', fieldName: 'someFileKey2' },
      ]);
    });
  });
});
