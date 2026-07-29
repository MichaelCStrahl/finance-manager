module.exports = function (api) {
  api.cache(true)

  return {
    presets: ['babel-preset-expo'],
    plugins: [
      // Permite importar arquivos `.sql` das migrations do Drizzle
      ['inline-import', { extensions: ['.sql'] }],
    ],
  }
}
