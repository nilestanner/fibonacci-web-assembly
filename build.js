import("assemblyscript/asc").then(async asc => {
  const { error, stderr } = await asc.main([
    "main.ts",
    "--baseDir", "assembly",
    "--binaryFile", "../out/main.wasm",
    "--importMemory",
    "--sourceMap",
    "--optimize",
    "--measure"
  ]);
  if (error) {
    console.error(error.message);
    console.error(stderr && stderr.toString());
    process.exit(1);
  }
}).catch(err => {
  console.error(err);
  process.exit(1);
});
