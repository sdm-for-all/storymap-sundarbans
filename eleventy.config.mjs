export default function (eleventyConfig) {
  eleventyConfig.addPassthroughCopy({ "src/maps": "maps" });
  return {
    dir: {
      input: "src",
      includes: "_includes",
      output: "_site",
    },
    htmlTemplateEngine: "njk",
    markdownTemplateEngine: "njk",
  };
}