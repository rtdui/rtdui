import { FilterSelect } from "@rtdui/core";
import { useState } from "react";

const data = [
  { value: "react", label: "React" },
  { value: "vue", label: "Vue" },
  { value: "svelte", label: "Svelte" },
];

export default function Demo() {
  const [value, setValue] = useState(["vue"]);

  const [submitData, setSubmitData] = useState<string>(null!);

  return (
    <form
      className="flex flex-col gap-4"
      onSubmit={(ev) => {
        ev.preventDefault(); // 防止提交
        const formData = new FormData(ev.target);
        const urlData = new URLSearchParams(formData as any).toString();
        setSubmitData(urlData);
      }}
    >
      <FilterSelect
        name="abc"
        data={data}
        multiple
        value={value}
        onChange={(val) => setValue(val)}
      />
      <button type="submit" className="btn">
        提交
      </button>
      <div className="flex flex-col gap-3">
        <output>状态：{value.join(", ")} </output>
        <output>随表单提交的内容: {submitData} </output>
      </div>
    </form>
  );
}
Demo.displayName = "FilterMultipleDemo";
