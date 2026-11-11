import { useState } from "react";
import { Select, Button } from "@rtdui/core";
import { makeFoodData } from "~/src/demoData/makeData";

const fruits = makeFoodData(20, "fruit");
const meats = makeFoodData(20, "meat");

export default function Demo() {
  const [submitData, setSubmitData] = useState<FormData | null>(null);
  const handleFormSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
    e.preventDefault();
    const formData = new FormData(e.target as HTMLFormElement);
    setSubmitData(formData);
  };
  let output = "";
  if (submitData) {
    for (const [key, value] of submitData) {
      output += `${key}: ${value}\n`;
    }
  }
  return (
    <form onSubmit={handleFormSubmit} className="flex flex-col gap-4">
      <Select
        placeholder="单选"
        multiple={false}
        name="mySelect"
        color="primary"
        data={fruits}
        clearable
        searchable
      />
      <Select
        placeholder="多选,最多3项"
        multiple
        multipleLimit={3}
        name="myMutlSelect"
        color="primary"
        data={meats}
        clearable
        searchable
      />
      <Button type="submit">提交</Button>
      <output className="bg-base-100 mt-4 p-4">
        提交的数据:
        <pre>{output}</pre>
      </output>
    </form>
  );
}
Demo.displayName = "SelectInFormDemo";
