import chalisas from "@/data/chalisas/index";

export const getAll = () => chalisas;
export const getBySlug = (slug) => chalisas.find((c) => c.slug === slug);