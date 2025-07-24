import { beforeEach, describe, expect, it } from "vitest";
import { createPinia, setActivePinia } from "pinia";
import { useCartStore } from "./cart";

describe("cart store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("should add to cart", async () => {
    const store = useCartStore();
    store.addToCart("vuejs", 3);

    expect(store.inCart("vuejs")).toBe(3);
  });
});
