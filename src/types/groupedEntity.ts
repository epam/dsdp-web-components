export interface EntityItem {
  id: string;
  name: string;
}

export interface EntityGroup {
  name: string;
  entityList: Array<EntityItem>;
}
