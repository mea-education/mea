import { render, screen } from "@testing-library/react";
import userEvent from "@testing-library/user-event";
import { useState } from "react";
import { describe, expect, it } from "vitest";
import { Dropdown } from "./Dropdown";

const OPTIONS = [
  { value: "foundation", label: "Foundation" },
  { value: "diploma", label: "Diploma" },
  { value: "master", label: "Master's degree", short: "Master's" },
];

const hidden = (container: HTMLElement) => container.querySelector<HTMLInputElement>("input[name=level]")!.value;

describe("Dropdown", () => {
  it("shows the placeholder, then the chosen option, and sends it with the form", async () => {
    const user = userEvent.setup();
    const { container } = render(<Dropdown name="level" label="Level" placeholder="Choose a level" options={OPTIONS} />);
    const box = screen.getByRole("combobox", { name: "Level" });
    expect(box).toHaveTextContent("Choose a level");
    await user.click(box);
    expect(box).toHaveAttribute("aria-expanded", "true");
    await user.click(screen.getByRole("option", { name: "Diploma" }));
    expect(box).toHaveAttribute("aria-expanded", "false");
    expect(box).toHaveTextContent("Diploma");
    expect(hidden(container)).toBe("diploma");
  });

  it("works from the keyboard", async () => {
    const user = userEvent.setup();
    const { container } = render(<Dropdown name="level" label="Level" options={OPTIONS} />);
    screen.getByRole("combobox").focus();
    await user.keyboard("{ArrowDown}{ArrowDown}{Enter}");
    expect(hidden(container)).toBe("diploma");
    await user.keyboard("{ }{End}{Enter}");
    expect(hidden(container)).toBe("master");
    await user.keyboard("{ }{Escape}");
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
    await user.keyboard("f");
    expect(hidden(container)).toBe("foundation");
  });

  it("shows the short label in the box and marks the chosen option", async () => {
    const user = userEvent.setup();
    render(<Dropdown label="Level" options={OPTIONS} defaultValue="master" />);
    const box = screen.getByRole("combobox");
    expect(box).toHaveTextContent("Master's");
    expect(box).not.toHaveTextContent("Master's degree");
    await user.click(box);
    expect(screen.getByRole("option", { name: "Master's degree" })).toHaveAttribute("aria-selected", "true");
  });

  it("follows the value it is given, so Clear filters resets it", async () => {
    const user = userEvent.setup();
    function Filter() {
      const [value, setValue] = useState("");
      return (
        <>
          <Dropdown label="Level" options={[{ value: "", label: "All levels" }, ...OPTIONS]} value={value} onChange={setValue} />
          <button type="button" onClick={() => setValue("")}>Clear</button>
          <output>{value || "none"}</output>
        </>
      );
    }
    render(<Filter />);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByRole("option", { name: "Diploma" }));
    expect(screen.getByRole("status")).toHaveTextContent("diploma");
    await user.click(screen.getByRole("button", { name: "Clear" }));
    expect(screen.getByRole("combobox")).toHaveTextContent("All levels");
  });

  it("closes when clicking outside", async () => {
    const user = userEvent.setup();
    render(<><Dropdown label="Level" options={OPTIONS} /><p>Outside</p></>);
    await user.click(screen.getByRole("combobox"));
    await user.click(screen.getByText("Outside"));
    expect(screen.getByRole("combobox")).toHaveAttribute("aria-expanded", "false");
  });
});
