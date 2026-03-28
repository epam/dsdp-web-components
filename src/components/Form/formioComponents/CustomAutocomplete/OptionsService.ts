import { BehaviorSubject } from 'rxjs';
import { ajax } from 'rxjs/ajax';
import isArray from 'lodash/isArray';
import { tap } from 'rxjs/operators';
import { Formio } from '#web-components/components/Formio';
import { get } from 'lodash';
import { RequestHeaders } from 'components/Form/types';

const defaultState: Data = {
  list: [],
  isLoading: false,
  isLoaded: false,
};

interface Data {
  list: Array<Record<string, unknown>>;
  isLoading: boolean;
  isLoaded?: boolean;
}

export default class OptionsService {
  public data$: BehaviorSubject<Data> = new BehaviorSubject(defaultState);

  private readonly baseUrl = Formio.getBaseUrl();

  private getOptions(data: Record<string, unknown>, dataPath?: string) {
    const options = get(data, dataPath || '', data);
    return isArray(options) ? options : [];
  }

  private prepareRequestHeaders(headers: RequestHeaders) {
    const requestHeaders: Record<string, string> = {};
    if (!isArray(headers)) {
      return requestHeaders;
    }
    headers.forEach((header) => {
      if (header.key) {
        requestHeaders[header.key] = header.value;
      }
    });
    return requestHeaders;
  }

  loadData = (
    options: {
      url: string,
      query?: Record<string, string | number | boolean | string[] | number[] | boolean[]>,
      withCredentials: boolean,
      headers: RequestHeaders,
      dataPath?: string,
    },
  ) => {
    this.data$.next({ ...defaultState, isLoading: true });
    return ajax({
      method: 'GET',
      url: options.url.startsWith('http') ? options.url : `${this.baseUrl}${options.url}`,
      withCredentials: process.env.NODE_ENV !== 'production' || options.withCredentials,
      queryParams: options.query ? options.query : {},
      crossDomain: true,
      headers: this.prepareRequestHeaders(options.headers),
    }).pipe(
      tap((data) => {
        const list = this.getOptions(data.response as Record<string, unknown>, options.dataPath);
        this.data$.next({ list, isLoading: false, isLoaded: true });
      }),
    );
  };

  setData = (data: Array<Record<string, unknown>>) => {
    this.data$.next({ list: data, isLoading: false });
  };
}
