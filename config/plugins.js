'use strict';

module.exports = () => ({
  graphql: {
    enabled: true,
    config: {
      endpoint: '/graphql',
      defaultLimit: 25,
      maxLimit: 100,
      apolloServer: { tracing: true },
      v4CompatibilityMode: true,
    },
  },
  documentation: {
    config: { info: { version: '1.0.0' } },
  },
  myplugin: {
    enabled: true,
    resolve: `./src/plugins/local-plugin`,
    config: { testConf: 3 },
  },
  todo: {
    enabled: false,
    resolve: `../plugins/todo-example`,
  },
});
