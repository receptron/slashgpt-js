# Declare the imported packages (#43)

`src/llms/engines/hugging_face.ts` imports a type from `@huggingface/tasks`, but `package.json` does not declare it. It arrives only through `@huggingface/inference`.

They are declared in the ranges that the lockfile already resolves, so no installed version changes here. It is for development only: the published files do not name it.
