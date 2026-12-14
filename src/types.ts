export type Todo = {
  readonly id: number;
  readonly title: string;
  readonly done: boolean;
};

export type ApiError =
  | { readonly kind: "network" }
  | { readonly kind: "server"; readonly status: number }
  | { readonly kind: "notFound"; readonly id: number };
