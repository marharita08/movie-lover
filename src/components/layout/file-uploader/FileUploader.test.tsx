import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { beforeEach, describe, expect, it, vi } from "vitest";

import { FileUploader } from "./FileUploader";

vi.mock("../../ui", () => ({
  FileInput: ({ onChange }: { onChange: (file: File) => void }) => (
    <input
      data-testid="file-input"
      type="file"
      onChange={(e) => e.target.files?.[0] && onChange(e.target.files[0])}
    />
  ),
  FilePreview: ({ file, onDelete }: { file: File; onDelete: () => void }) => (
    <div data-testid="file-preview">
      <span>{file.name}</span>
      <button onClick={onDelete} data-testid="delete-btn">
        Delete
      </button>
    </div>
  ),
}));

const createFile = (name: string) =>
  new File(["content"], name, { type: "text/csv" });

describe("FileUploader", () => {
  const onChange = vi.fn();
  const user = userEvent.setup();

  beforeEach(() => {
    vi.clearAllMocks();
  });

  it("shows FileInput when no file is selected", () => {
    render(
      <FileUploader validTypes={["csv"]} file={null} onChange={onChange} />,
    );

    expect(screen.getByTestId("file-input")).toBeInTheDocument();
    expect(screen.queryByTestId("file-preview")).not.toBeInTheDocument();
  });

  it("passes the selected file to onChange", async () => {
    const file = createFile("ratings.csv");
    render(
      <FileUploader validTypes={["csv"]} file={null} onChange={onChange} />,
    );

    await user.upload(screen.getByTestId("file-input"), file);

    expect(onChange).toHaveBeenCalledWith(file);
  });

  it("shows FilePreview for a selected file", () => {
    render(
      <FileUploader
        validTypes={["csv"]}
        file={createFile("ratings.csv")}
        onChange={onChange}
      />,
    );

    expect(screen.getByTestId("file-preview")).toHaveTextContent("ratings.csv");
  });

  it("clears the file on delete", async () => {
    render(
      <FileUploader
        validTypes={["csv"]}
        file={createFile("ratings.csv")}
        onChange={onChange}
      />,
    );

    await user.click(screen.getByTestId("delete-btn"));

    expect(onChange).toHaveBeenCalledWith(null);
  });
});
