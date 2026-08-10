// 允许在.ts文件中import xxx from 以下后缀的文件语法不报错, 但构建时需要有合适的加载转换器.
declare module "*.gql";
declare module "*.graphql";
declare module "*.svg";
declare module "*.png";
declare module "*.webp";
declare module "*.jpg";
declare module "*.gif";
declare module "*.woff";
declare module "*.woff2";
declare module "*.md";
declare module "*.css";
declare module "*.css?url";

// 支持在tsx中导入.mdx
declare module "*.mdx" {
  let MDXComponent: (props: any) => JSX.Element;
  export const frontmatter: any;
  export default MDXComponent;
}
