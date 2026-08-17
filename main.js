import chalk from "chalk";
import validator from "validator";

const email = "tsma911@gmail.com";

if(validator.isEmail(email)) {
    console.log(chalk.green("E-mail válido!"));
} else {
    console.log(chalk.red("E-mail ïnválido!"));
}
