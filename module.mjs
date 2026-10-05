// @ts-check
import { module } from "@prisma/composer";
import educationalAppService from "./service.mjs";

export default module("educational-app", ({ provision }) => {
  provision(educationalAppService, { id: "educationalapp" });
});
