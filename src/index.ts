import { Command } from "commander";
import { embedd } from "./embedd.js";

const program = new Command();

program
  .name("embedding-cli-demo")
  .description("Small CLI for testing openai embedding.")
  .version("1.0.0")
  .argument("<text>", "text to be embedded")
  .action(async (text: string) => {
    const embeddings = await embedd(text);
    console.log(JSON.stringify(embeddings, null, 4));
  });

program.parse();
