import os
import re

files_to_extract = [
    "index.html",
    "package.json",
    "tsconfig.json",
    "tsconfig.node.json",
    "vite.config.ts",
    "tailwind.config.js",
    "postcss.config.js",
    ".env.example",
    "src/main.tsx",
    "src/App.tsx",
    "src/index.css",
    "src/types/index.ts",
    "src/lib/supabase.ts",
    "src/contexts/AuthContext.tsx",
    "src/hooks/useAuth.ts",
    "src/hooks/useChapters.ts",
    "src/hooks/useTodos.ts",
    "src/hooks/useTests.ts",
    "src/hooks/useExams.ts",
    "src/hooks/useRevisions.ts",
    "src/hooks/useDashboard.ts",
    "src/services/authService.ts",
    "src/services/chaptersService.ts",
    "src/services/todosService.ts",
    "src/services/testsService.ts",
    "src/services/examsService.ts",
    "src/services/revisionsService.ts",
    "src/components/layout/Sidebar.tsx",
    "src/components/layout/Header.tsx",
    "src/components/layout/PageContainer.tsx",
    "src/components/ui/Button.tsx",
    "src/components/ui/Modal.tsx",
    "src/components/ui/Badge.tsx",
    "src/components/ui/Input.tsx",
    "src/components/ui/Select.tsx",
    "src/components/ui/Card.tsx",
    "src/components/ui/ProgressBar.tsx",
    "src/components/ui/Checkbox.tsx",
    "src/components/dashboard/ExamCountdown.tsx",
    "src/components/dashboard/SubjectProgress.tsx",
    "src/components/dashboard/ActivityHeatmap.tsx",
    "src/components/dashboard/TodaysFocus.tsx",
    "src/components/dashboard/ActiveTodosWidget.tsx",
    "src/components/auth/LoginForm.tsx",
    "src/components/auth/ProtectedRoute.tsx",
    "src/pages/LoginPage.tsx",
    "src/pages/DashboardPage.tsx",
    "src/pages/ChaptersPage.tsx",
    "src/pages/TestsPage.tsx",
    "src/pages/RevisionsPage.tsx",
    "src/pages/ExamsPage.tsx",
    "src/pages/TodosPage.tsx",
    "src/pages/SettingsPage.tsx"
]

with open("CODEEE.md", "r", encoding="utf-8") as f:
    lines = f.readlines()

current_file = None
file_contents = {f: [] for f in files_to_extract}

for i, line in enumerate(lines):
    stripped = line.strip()
    
    # If we hit a new file
    if stripped.endswith(":") and stripped[:-1] in files_to_extract:
        current_file = stripped[:-1]
        continue
        
    # If we hit a section header like "Types-"
    if re.match(r'^[A-Za-z ]+-$', stripped):
        current_file = None
        continue
    
    if current_file:
        file_contents[current_file].append(line)

for f, content_lines in file_contents.items():
    if not content_lines:
        print(f"Warning: No content found for {f}")
        continue
        
    while content_lines and content_lines[-1].strip() == "":
        content_lines.pop()
    
    content_str = "".join(content_lines)
    
    # Apply fixes
    # 1. max_score: max_score -> max_score: maxScore
    if "max_score: max_score" in content_str:
        content_str = content_str.replace("max_score: max_score", "max_score: maxScore")
        
    # 2. .single() -> .maybeSingle() where it could fail
    content_str = content_str.replace(".single()", ".maybeSingle()")
        
    os.makedirs(os.path.dirname(f) if os.path.dirname(f) else ".", exist_ok=True)
    with open(f, "w", encoding="utf-8") as out:
        out.write(content_str)
    print(f"Written: {f}")
