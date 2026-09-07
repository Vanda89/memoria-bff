interface Configuration {
  strapi: { url: string | undefined };
  contentful: {
    spaceId: string | undefined;
    accessToken: string | undefined;
    cmaToken: string | undefined;
  };
}

export default (): Configuration => ({
  strapi: {
    url: process.env.STRAPI_URL,
  },
  contentful: {
    spaceId: process.env.CONTENTFUL_SPACE_ID,
    accessToken: process.env.CONTENTFUL_CDA_TOKEN,
    cmaToken: process.env.CONTENTFUL_CMA_TOKEN,
  },
});
