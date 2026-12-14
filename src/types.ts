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

export type RequestState<T, E> =
  | { readonly status: "idle" }
  | { readonly status: "loading" }
  | { readonly status: "success"; readonly data: T }
  | { readonly status: "error"; readonly error: E };
