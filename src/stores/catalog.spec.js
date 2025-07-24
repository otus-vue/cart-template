import { beforeEach, describe, expect, it } from "vitest";
import { useCatalogStore } from "./catalog";
import { createPinia, setActivePinia } from "pinia";

describe("catalog store", () => {
  beforeEach(() => {
    setActivePinia(createPinia());
  });

  it("should return item", async () => {
    const store = useCatalogStore();

    await store.loadCatalog();

    const item = store.getItemById("vuejs");
    expect(item).toEqual(
      expect.objectContaining({ id: "vuejs", title: "VueJS" })
    );
  });
});
