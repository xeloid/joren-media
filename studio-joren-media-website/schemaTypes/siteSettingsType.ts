/*import { defineField, defineType } from "sanity";

export const siteSettingsType = defineType({
  name: "siteSettings",
  title: "Site Settings",
  type: "document",
  fields: [
    defineField({
      name: "heroImage",
      title: "Hero Image",
      type: "image",
      options: { hotspot: true },
      description: "The full-bleed background image on the home page hero.",
    }),
    defineField({
      name: "heroAlt",
      title: "Hero Image Alt Text",
      type: "string",
      initialValue: "Cathedral light through ocean water",
    }),
    defineField({
      name: "heroHeading",
      title: "Hero Heading",
      type: "string",
      initialValue: "JoRen Media",
    }),
    defineField({
      name: "heroTagline",
      title: "Hero Tagline",
      type: "text",
      rows: 2,
      initialValue:
        "Where silence becomes image — capturing the hidden world beneath the surface, one breath at a time.",
    }),
    defineField({
      name: "instagramUrl",
      title: "Instagram URL",
      type: "url",
    }),
    defineField({
      name: "email",
      title: "Contact Email",
      type: "string",
    }),
  ],
  preview: {
    select: { title: "heroHeading" },
    prepare({ title }) {
      return { title: title ?? "Site Settings" };
    },
  },
});
*/