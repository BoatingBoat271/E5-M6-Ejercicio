const yargs = require('yargs');

yargs(process.argv.slice(2))
  .command({
    command: 'crear',
    describe: 'Crea una nueva tarea',
    builder: {
      titulo: {
        describe: 'Titulo de la tarea',
        demandOption: true,
        type: 'string'
      }
    },
    handler(argv) {
      try {
        console.log(`Tarea "${argv.titulo}" creada exitosamente.`);
      } catch (error) {
        console.log('Ha ocurrido un error inesperado.');
      }
    }
  })
  .demandCommand(1, 'Debes indicar un comando. Usa --help para ver las opciones disponibles.')
  .strict()
  .help()
  .parse();
