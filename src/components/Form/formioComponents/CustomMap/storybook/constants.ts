export const components = [
  {
    label: 'Map',
    key: 'map',
    type: 'map',
    overlaySearchProp: 'name',
    layers: [
      {
        url: 'https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png',
        name: 'OpenStreetMap',
        maxZoom: 17,
      },
    ],
    overlays: [
      {
        name: 'Test',
        type: 'public:caf_mines_curated_all_opendata_p_ipis',
        url: 'https://geo.ipisresearch.be/geoserver/public/ows',
        color: '#FF3A44',
      },
      {
        name: 'Test 2',
        type: 'public:caf_mines_curated_all_opendata_p_ipis',
        url: 'https://geo.ipisresearch.be/geoserver/public/ows',
      },
    ],
  },
  {
    type: 'button',
    label: 'Submit',
    key: 'submit',
    disableOnInvalid: false,
    input: true,
    tableView: false,
  },
];
