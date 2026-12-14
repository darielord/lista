export type Todo = {
  readonly id: number;
  readonly title: string;
  readonly done: boolean;
};

export type ApiError =
  | { readonly kind: "network" }
  | { readonly kind: "server"; readonly status: number }
  | { readonly kind: "notFound"; readonly id: number };

export type Result<T, E> =
  | { readonly ok: true; readonly value: T }
  | { readonly ok: false; readonly error: E };
