import { Button, ChipsInput } from "@rtdui/core";
import { useState } from "react";

export default function Demo() {
  const [submitData, setSubmitData] = useState<FormData | null>(null);
  const handleSubmit = (e: React.SubmitEvent<HTMLFormElement>) => {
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
    <form className="flex flex-col gap-4" onSubmit={handleSubmit}>
      <ChipsInput
        defaultValue={["abc", "中国", "xyz"]}
        placeholder="键盘的,或Enter键确认分片"
        name="mychipsinput"
      />
      <Button type="submit" color="primary" className="self-center">
        submit
      </Button>
      <output className="bg-base-100 mt-4 p-4">
        提交的数据:
        <pre>{output}</pre>
      </output>
    </form>
  );
}
Demo.displayName = "ChipsInputInFormDemo";
