# ZX UI 开发脚本

Write-Host "=== ZX UI 组件库 ===" -ForegroundColor Cyan
Write-Host ""

$choice = Read-Host "请选择操作:
1. 开发文档网站 (pnpm dev:docs)
2. 开发示例项目 (pnpm dev:example)
3. 构建组件库 (pnpm build:components)
4. 构建文档 (pnpm build:docs)
5. 预览文档 (pnpm preview:docs)

请输入序号 (1-5)"

switch ($choice) {
    "1" { 
        Write-Host "正在启动文档网站..." -ForegroundColor Green
        pnpm dev:docs 
    }
    "2" { 
        Write-Host "正在启动示例项目..." -ForegroundColor Green
        pnpm dev:example 
    }
    "3" { 
        Write-Host "正在构建组件库..." -ForegroundColor Green
        pnpm build:components 
    }
    "4" { 
        Write-Host "正在构建文档..." -ForegroundColor Green
        pnpm build:docs 
    }
    "5" { 
        Write-Host "正在预览文档..." -ForegroundColor Green
        pnpm preview:docs 
    }
    default { 
        Write-Host "无效的选择!" -ForegroundColor Red 
    }
}
