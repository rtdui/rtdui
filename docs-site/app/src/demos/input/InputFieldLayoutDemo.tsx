import { FieldLayout, InputBase } from "@rtdui/core";

export default function Demo() {
  return (
    <div>
      mode = "horizontal" (水平布局模式)
      <br />
      <br />
      <FieldLayout mode="horizontal">
        <FieldLayout.Field>
          <FieldLayout.Label required helper="description1">
            Label1Label1Label1Label1Label1Label1Label1Label1Label1
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;" // 给它一个空白字符,这是为了让它占据一个高度. 防止一行中其它字段有描述或错误时不对齐.
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required helper="description2">
            Label2
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            descriptionProps={{ className: "col-[auto/-1]" }}
            error="这是错误提示"
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required>Label3</FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required helper="description4">
            Label4
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="这是描述文本"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required helper="description5">
            Label5
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required helper="description6">
            Label6
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>

        <FieldLayout.Field>
          <FieldLayout.Label required helper="description7">
            Label7
          </FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <FieldLayout.Label helper="description8">Label8</FieldLayout.Label>
          <InputBase
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>
        {/* 多行文本区域 */}
        <FieldLayout.Field spanFull>
          <FieldLayout.Label helper="description9">Label9</FieldLayout.Label>
          <InputBase
            as="textarea"
            className="[&&&]:contents"
            description="&nbsp;"
            descriptionProps={{ className: "col-[auto/-1]" }}
            errorProps={{ className: "col-[auto/-1]" }}
          />
        </FieldLayout.Field>
      </FieldLayout>
      <br />
      <hr />
      <br />
      mode = "vertical" (垂直布局模式)
      <br />
      <br />
      <FieldLayout>
        <FieldLayout.Field>
          <InputBase
            required
            label="Label1Label1Label1Label1Label1Label1Label1Label1Label1Label1Label1Label1Label1"
            helper="这是描述"
          />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase
            label="Label2"
            required
            helper="这是描述2"
            error="这是错误提示"
          />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase label="Label3" required />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase
            label="Label4"
            required
            helper="这是描述4"
            description="这是描述文本"
          />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase label="Label5" required helper="这是描述5" />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase label="Label6" required helper="这是描述6" />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase label="Label7" required helper="这是描述7" />
        </FieldLayout.Field>
        <FieldLayout.Field>
          <InputBase label="Label8" helper="这是描述8" />
        </FieldLayout.Field>
        <FieldLayout.Field spanFull>
          <InputBase as="textarea" label="Label9" helper="这是描述9" />
        </FieldLayout.Field>
      </FieldLayout>
    </div>
  );
}

Demo.displayName = "InputFieldLayoutDemo";
