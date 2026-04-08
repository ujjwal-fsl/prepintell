import os

with open("src/components/ui/Checkbox.tsx", "r", encoding="utf-8") as f:
    lines = f.readlines()

checkbox_lines = []
icon_lines = []
target = checkbox_lines

for line in lines:
    if "src/components/ui/Icon.tsx:" in line:
        target = icon_lines
        continue
    target.append(line)

with open("src/components/ui/Checkbox.tsx", "w", encoding="utf-8") as f:
    f.writelines(checkbox_lines)

with open("src/components/ui/Icon.tsx", "w", encoding="utf-8") as f:
    f.writelines(icon_lines)
