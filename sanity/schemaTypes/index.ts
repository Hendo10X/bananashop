import { type SchemaTypeDefinition } from "sanity";
import { categoryType, postType } from "./PostTypes";

export const schema: { types: SchemaTypeDefinition[] } = {
  types: [categoryType, postType],
};
