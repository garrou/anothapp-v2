// @vitest-environment jsdom
import { describe, it, expect, vi, beforeEach } from "vitest";
import { mount, flushPromises } from "@vue/test-utils";
import ButtonDetailsSerie from "./ButtonDetailsSerie.vue";
import { vuetify } from "@/test/vuetify";
import type { Serie } from "@/models/serie";
import { createPinia, setActivePinia } from "pinia";

const getSerieFromCache = vi.hoisted(() => vi.fn());
vi.mock("@/composables/serie", () => ({ useSerie: () => ({ getSerieFromCache }) }));

beforeEach(() => {
    setActivePinia(createPinia());
    getSerieFromCache.mockReset();
});

const mountButton = (serie: Partial<Serie>, props: Record<string, unknown> = {}) => mount(ButtonDetailsSerie, {
    global: { plugins: [vuetify], stubs: { RouterLink: true } },
    props: { serie: serie as Serie, ...props },
});

describe("ButtonDetailsSerie", () => {
    it("renders nothing when the serie has no addedAt", () => {
        const wrapper = mountButton({ id: 1, title: "Breaking Bad" });

        expect(wrapper.find("button").exists()).toBe(false);
        expect(wrapper.findComponent({ name: "VListItem" }).exists()).toBe(false);
    });

    it("renders a tooltip button when addedAt is set", () => {
        const wrapper = mountButton({ id: 1, title: "Breaking Bad", addedAt: "2025-01-01" }, { toDiscover: true });

        expect(wrapper.findComponent({ name: "VTooltip" }).props("text")).toBe("Page des détails");
    });

    it("renders as a menu item when menuItem is set", () => {
        const wrapper = mountButton({ id: 1, title: "Breaking Bad", addedAt: "2025-01-01" }, { menuItem: true, toDiscover: true });

        expect(wrapper.findComponent({ name: "VListItem" }).props("title")).toBe("Page des détails");
    });

    it("shows the 'Ma série' button when the serie is in the user's list", async () => {
        getSerieFromCache.mockResolvedValue({ id: 1 });

        const wrapper = mountButton({ id: 1 }, { toSerie: true });
        await flushPromises();

        expect(wrapper.findComponent({ name: "VTooltip" }).props("text")).toBe("Ma série");
        expect(getSerieFromCache).toHaveBeenCalledWith(1);
    });

    it("hides the 'Ma série' button when the serie is not in the user's list", () => {
        const wrapper = mountButton({ id: 1 }, { toSerie: true });

        expect(wrapper.find("button").exists()).toBe(false);
    });
});
