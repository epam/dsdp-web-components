declare module '*.svg?url' {
  const url: string;
  export default url;
}
declare module '*.svg?react' {
  const ReactComponent: React.FC<React.SVGProps<SVGSVGElement>>;
  export default ReactComponent;
}
declare module '*.png';
